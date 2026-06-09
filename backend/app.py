import os
import re

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)

CORS(
    app,
    origins=[
        "http://localhost:5173",
        "https://medivoice-tahs.onrender.com"
    ]
)

from database import (
    get_all_discussions,
    get_all_treatments,
    get_discussions_by_treatment,
    initialize_database,
    search_discussions,
)
from nlp_engine import build_comparison, build_report


load_dotenv()



DISEASE_TO_TREATMENT = {
    "breast cancer": "radiation therapy",
    "kidney failure": "dialysis",
    "diabetes": "insulin therapy",
    "depression": "cognitive behavioral therapy",
    "arthritis": "physiotherapy",
    "back pain": "physiotherapy",
    "cancer": "chemotherapy",
}


def title_case_disease(disease):
    return " ".join(word.capitalize() for word in disease.split())


def detect_disease_mapping(query):
    normalized_query = query.lower().strip()

    # Match longer disease names first so "breast cancer" wins before "cancer".
    for disease, treatment in sorted(
        DISEASE_TO_TREATMENT.items(),
        key=lambda item: len(item[0]),
        reverse=True,
    ):
        pattern = rf"\b{re.escape(disease)}\b"
        if re.search(pattern, normalized_query):
            disease_name = title_case_disease(disease)
            return {
                "disease": disease_name,
                "treatment": treatment,
                "message": (
                    f"Showing insights for {treatment} commonly used for {disease_name}."
                ),
            }

    return None


@app.route("/api/health")
def health_check():
    return jsonify({"status": "ok", "service": "MediVoice API"})


@app.route("/api/treatments")
def treatments():
    return jsonify({"treatments": get_all_treatments()})


@app.route("/api/disease-map")
def disease_map():
    mappings = [
        {
            "disease": title_case_disease(disease),
            "treatment": treatment,
        }
        for disease, treatment in sorted(DISEASE_TO_TREATMENT.items())
    ]
    return jsonify({"mappings": mappings})


def resolve_query_to_treatment(query):
    disease_mapping = detect_disease_mapping(query)
    if disease_mapping:
        return disease_mapping["treatment"], disease_mapping
    return query, None


@app.route("/api/search")
def search():
    query = request.args.get("query", "").strip()
    if not query:
        return jsonify({"error": "Missing query parameter"}), 400

    treatment_query, disease_mapping = resolve_query_to_treatment(query)

    if disease_mapping:
        report_discussions = get_discussions_by_treatment(treatment_query)
        matches = report_discussions
    else:
        matches = search_discussions(query)
        exact_treatment_discussions = get_discussions_by_treatment(treatment_query)
        report_discussions = exact_treatment_discussions or matches

    treatment = report_discussions[0]["treatment"] if report_discussions else query
    report = build_report(treatment, report_discussions)

    return jsonify(
        {
            "query": query,
            "disease_mapping": disease_mapping,
            "matches": matches,
            "report": report,
        }
    )


@app.route("/api/report/<treatment>")
def report(treatment):
    discussions = get_discussions_by_treatment(treatment)
    treatment_report = build_report(treatment, discussions)

    if not treatment_report:
        return jsonify({"error": "Treatment not found"}), 404

    return jsonify({"report": treatment_report})


@app.route("/api/features/<treatment>")
def treatment_features(treatment):
    discussions = get_discussions_by_treatment(treatment)
    treatment_report = build_report(treatment, discussions)

    if not treatment_report:
        return jsonify({"error": "Treatment not found"}), 404

    return jsonify(
        {
            "treatment": treatment_report["treatment"],
            "features": treatment_report["advanced_features"],
        }
    )


@app.route("/api/compare")
def compare():
    first_query = request.args.get("t1", "").strip()
    second_query = request.args.get("t2", "").strip()

    if not first_query or not second_query:
        return jsonify({"error": "Missing t1 or t2 query parameter"}), 400

    first_treatment, first_mapping = resolve_query_to_treatment(first_query)
    second_treatment, second_mapping = resolve_query_to_treatment(second_query)
    first_report = build_report(first_treatment, get_discussions_by_treatment(first_treatment))
    second_report = build_report(second_treatment, get_discussions_by_treatment(second_treatment))

    if not first_report or not second_report:
        return jsonify({"error": "One or both treatments were not found"}), 404

    comparison = build_comparison(first_report, second_report)
    comparison["query"] = {
        "t1": first_query,
        "t2": second_query,
        "mappings": [first_mapping, second_mapping],
    }
    return jsonify({"comparison": comparison})


@app.route("/api/navigator", methods=["POST"])
def navigator():
    payload = request.get_json(silent=True) or {}
    message = payload.get("message", "").strip()

    if not message:
        return jsonify({"error": "Missing message"}), 400

    treatment_query, disease_mapping = resolve_query_to_treatment(message)
    discussions = get_discussions_by_treatment(treatment_query)

    if not discussions:
        matches = search_discussions(message)
        treatment_query = matches[0]["treatment"] if matches else message
        discussions = get_discussions_by_treatment(treatment_query)

    treatment_report = build_report(treatment_query, discussions)
    if not treatment_report:
        return jsonify({"error": "No matching treatment discussion data found"}), 404

    return jsonify(
        {
            "input": message,
            "mapped_treatment": treatment_report["treatment"],
            "disease_mapping": disease_mapping,
            "common_side_effects": treatment_report["common_side_effects"][:5],
            "outcomes": treatment_report["outcomes"][:5],
            "recovery_timeline": treatment_report["most_mentioned_recovery_period"],
            "sources": treatment_report["source_references"],
            "disclaimer": (
                "This platform is for awareness only. It is not medical advice. "
                "Always consult a qualified doctor before making treatment decisions."
            ),
        }
    )


@app.route("/api/similar-patients", methods=["POST"])
def similar_patients():
    payload = request.get_json(silent=True) or {}
    age_group = payload.get("age_group", "").strip().lower()
    disease = payload.get("disease", "").strip().lower()
    region = payload.get("region", "").strip().lower()
    treatment = payload.get("treatment", "").strip().lower()

    discussions = get_all_discussions()

    def matches_filter(discussion):
        if age_group and discussion.get("age_group", "").lower() != age_group:
            return False
        if disease and disease not in discussion.get("disease", "").lower():
            return False
        if region and discussion.get("region", "").lower() != region:
            return False
        if treatment and treatment not in discussion.get("treatment", "").lower():
            return False
        return True

    matches = [discussion for discussion in discussions if matches_filter(discussion)]
    summary_report = build_report(matches[0]["treatment"], matches) if matches else None

    return jsonify(
        {
            "label": "Demo/sample-based similar patient finder",
            "matches": matches[:6],
            "summary": {
                "match_count": len(matches),
                "common_side_effects": summary_report["common_side_effects"][:5] if summary_report else [],
                "outcomes": summary_report["outcomes"][:5] if summary_report else [],
                "most_mentioned_recovery_period": (
                    summary_report["most_mentioned_recovery_period"] if summary_report else None
                ),
            },
        }
    )


if __name__ == "__main__":
    initialize_database()
    host = os.getenv("FLASK_HOST", "127.0.0.1")
    port = int(os.getenv("FLASK_PORT", "5000"))
    debug = os.getenv("FLASK_DEBUG", "True").lower() == "true"
    app.run(host=host, port=port, debug=debug)
