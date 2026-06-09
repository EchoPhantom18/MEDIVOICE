import re
from collections import Counter


POSITIVE_TERMS = [
    "helped",
    "improved",
    "reduced",
    "stabilized",
    "control",
    "managed",
    "response",
    "adjusted",
    "confidence",
]

NEGATIVE_TERMS = [
    "unsafe",
    "misinformation",
    "hard",
    "fatigue",
    "loss",
    "irritation",
    "hypoglycemia",
    "low blood sugar",
    "cramps",
    "rash",
    "fever",
    "anxiety",
]

MISINFORMATION_PHRASES = [
    "guaranteed cure",
    "miracle cure",
    "no doctor needed",
    "cures instantly",
    "stop prescribed medicine",
    "natural cure replaces treatment",
    "100% success",
    "no side effects at all",
]

HIGH_RISK_PHRASES = {
    "no doctor needed",
    "cures instantly",
    "stop prescribed medicine",
    "natural cure replaces treatment",
    "100% success",
}

HIGH_CONFIDENCE_PLATFORMS = [
    "known health organization",
    "medical website",
    "doctor moderated",
]

MEDIUM_CONFIDENCE_PLATFORMS = [
    "health forum",
    "support group",
    "rehab forum",
    "reddit",
    "social",
]

LOW_CONFIDENCE_PLATFORMS = [
    "unknown blog",
]

REGRET_PHRASES = [
    "i regret",
    "wish i had known",
    "would not choose again",
    "bad decision",
]

RED_FLAG_PHRASES = [
    "delayed treatment",
    "missed medication",
    "ignored symptoms",
    "stopped prescribed medicine",
    "stop prescribed medicine",
    "self-medication",
    "skipped follow-up",
]

TIMELINE_STAGES = ["Day 1", "Week 1", "Month 1", "Month 3", "Month 6"]

WISH_THEY_KNEW_PHRASES = [
    "i wish i had known",
    "wish i had known",
    "nobody told me",
    "i was not prepared",
    "i didn't expect",
    "i didnt expect",
    "i did not expect",
]

RESEARCH_ALIGNMENT_STATUSES = [
    "Supported by clinical literature",
    "Limited evidence",
    "Contradicted or risky claim",
    "Needs doctor verification",
]

EXPECTED_TREATMENT_BASELINES = {
    "chemotherapy": {
        "recovery": "Varies by cycle; often discussed as weeks to months",
        "cost": "Varies widely by country, facility, and insurance",
        "side_effects": ["fatigue", "nausea", "hair loss"],
    },
    "radiation therapy": {
        "recovery": "Often discussed as several weeks after a course",
        "cost": "Varies by treatment plan and insurance coverage",
        "side_effects": ["skin irritation", "fatigue"],
    },
    "insulin therapy": {
        "recovery": "Blood sugar adjustments may be discussed over days to weeks",
        "cost": "Varies by insulin type, region, and coverage",
        "side_effects": ["low blood sugar", "weight gain"],
    },
    "physiotherapy": {
        "recovery": "Often discussed as multiple weeks of repeated sessions",
        "cost": "Varies by session count and coverage",
        "side_effects": ["soreness", "muscle fatigue"],
    },
    "dialysis": {
        "recovery": "Adjustment periods are often discussed over weeks to months",
        "cost": "Varies by session frequency, region, and coverage",
        "side_effects": ["fatigue", "cramps", "low blood pressure"],
    },
    "immunotherapy": {
        "recovery": "Responses and side effects are often discussed over months",
        "cost": "Often discussed as highly dependent on insurance and access",
        "side_effects": ["fatigue", "rash", "fever"],
    },
    "cognitive behavioral therapy": {
        "recovery": "Progress is often discussed over repeated sessions",
        "cost": "Varies by session fees and coverage",
        "side_effects": ["emotional discomfort", "temporary anxiety"],
    },
    "antibiotic therapy": {
        "recovery": "Short courses are often discussed over days to weeks",
        "cost": "Varies by prescription and coverage",
        "side_effects": ["nausea", "diarrhea", "rash"],
    },
}


def normalize_text(value):
    return re.sub(r"\s+", " ", value.lower()).strip()


def confidence_label(score):
    if score >= 0.8:
        return "High confidence"
    if score >= 0.5:
        return "Medium confidence"
    return "Low confidence"


def percentage(count, total):
    if total == 0:
        return 0
    return round((count / total) * 100, 1)


def detect_misinformation_phrases(text):
    normalized = normalize_text(text)
    return [phrase for phrase in MISINFORMATION_PHRASES if phrase in normalized]


def score_source(discussion):
    """Score source confidence from source type, verification, and risky claims."""
    platform = normalize_text(discussion["platform"])
    provided_score = float(discussion["credibility_score"])

    if any(term in platform for term in HIGH_CONFIDENCE_PLATFORMS):
        platform_score = 0.86
    elif any(term in platform for term in MEDIUM_CONFIDENCE_PLATFORMS):
        platform_score = 0.62
    elif any(term in platform for term in LOW_CONFIDENCE_PLATFORMS):
        platform_score = 0.34
    else:
        platform_score = 0.5

    score = (provided_score + platform_score) / 2

    if discussion.get("doctor_verified"):
        score += 0.08

    if detect_misinformation_phrases(discussion["patient_text"]):
        score -= 0.22

    return round(min(max(score, 0), 1), 2)


def source_reference(discussion):
    adjusted_score = score_source(discussion)
    return {
        "title": discussion["source_title"],
        "url": discussion["source_url"],
        "platform": discussion["platform"],
        "related_disease": discussion["related_disease"],
        "credibility_score": adjusted_score,
        "base_credibility_score": discussion["credibility_score"],
        "confidence_label": confidence_label(adjusted_score),
        "doctor_verified": bool(discussion["doctor_verified"]),
        "region": discussion.get("region"),
        "cost": discussion.get("cost"),
    }


def counted_items(discussions, field):
    counts = Counter()
    sources = {}

    for discussion in discussions:
        for item in discussion.get(field, []):
            normalized_item = normalize_text(item)
            if normalized_item:
                counts[normalized_item] += 1
                sources.setdefault(normalized_item, []).append(source_reference(discussion))

    return [
        {"name": name, "count": count, "sources": sources.get(name, [])}
        for name, count in counts.most_common()
    ]


def timeline_to_weeks(timeline):
    normalized = normalize_text(timeline)
    numbers = [int(value) for value in re.findall(r"\d+", normalized)]
    if not numbers:
        return 0
    average = sum(numbers) / len(numbers)
    if "month" in normalized:
        return round(average * 4, 1)
    return round(average, 1)


def extract_recovery_timelines(discussions):
    timelines = []

    for discussion in discussions:
        timeline = discussion.get("recovery_timeline", "unknown")
        if normalize_text(timeline) == "unknown":
            continue
        timelines.append(
            {
                "timeline": timeline,
                "weeks": timeline_to_weeks(timeline),
                "treatment": discussion["treatment"],
                "source": source_reference(discussion),
            }
        )

    return timelines


def recovery_timeline_analytics(discussions):
    timelines = extract_recovery_timelines(discussions)
    counts = Counter(item["timeline"] for item in timelines)
    most_mentioned = counts.most_common(1)[0][0] if counts else None

    return {
        "items": [
            {
                "timeline": timeline,
                "count": count,
                "weeks": timeline_to_weeks(timeline),
            }
            for timeline, count in counts.most_common()
        ],
        "most_mentioned": most_mentioned,
        "most_mentioned_weeks": timeline_to_weeks(most_mentioned) if most_mentioned else None,
    }


def build_success_signals(discussions):
    counts = Counter({"positive": 0, "moderate": 0, "negative": 0})
    for discussion in discussions:
        outcome = normalize_text(discussion.get("outcome", "moderate"))
        if outcome not in counts:
            outcome = "moderate"
        counts[outcome] += 1

    total = max(sum(counts.values()), 1)
    return {
        "label": "Based on crowdsourced discussion signals only.",
        "positive_outcome_percent": percentage(counts["positive"], total),
        "moderate_outcome_percent": percentage(counts["moderate"], total),
        "negative_outcome_percent": percentage(counts["negative"], total),
        "counts": dict(counts),
    }


def build_regret_score(discussions):
    matched = []
    for discussion in discussions:
        text = normalize_text(discussion["patient_text"])
        phrases = [phrase for phrase in REGRET_PHRASES if phrase in text]
        if phrases:
            matched.append(
                {
                    "phrases": phrases,
                    "excerpt": discussion["patient_text"],
                    "source": source_reference(discussion),
                }
            )

    return {
        "regret_percent": percentage(len(matched), len(discussions)),
        "regret_count": len(matched),
        "phrases_tracked": REGRET_PHRASES,
        "examples": matched,
    }


def build_hidden_side_effects(discussions):
    official = counted_items(discussions, "side_effects")
    community = counted_items(discussions, "hidden_side_effects")
    return {
        "official_or_common_side_effects": official,
        "community_reported_side_effects": community,
        "label": "Community-reported side effects",
    }


def parse_cost_value(cost_text):
    normalized = cost_text.replace(",", "")
    match = re.search(r"(\d+(?:\.\d+)?)", normalized)
    if not match:
        return None
    return float(match.group(1))


def detect_currency(cost_text):
    lowered = normalize_text(cost_text)
    if "₹" in cost_text or "inr" in lowered or "rupee" in lowered:
        return "INR"
    if "$" in cost_text:
        return "USD"
    return "reported units"


def format_cost(value, currency):
    if value is None:
        return "Not enough data"
    prefix = "₹" if currency == "INR" else "$" if currency == "USD" else ""
    suffix = "" if prefix else f" {currency}"
    return f"{prefix}{round(value, 2)}{suffix}"


def build_cost_analytics(discussions):
    parsed = []
    insurance_mentions = 0

    for discussion in discussions:
        cost_text = discussion.get("cost", "")
        value = parse_cost_value(cost_text)
        currency = detect_currency(cost_text)
        if value is not None:
            parsed.append({"value": value, "currency": currency, "raw": cost_text})
        if re.search(r"\b(insurance|covered)\b", normalize_text(cost_text)):
            insurance_mentions += 1

    if not parsed:
        return {
            "average_reported_cost": "Not enough data",
            "lowest_cost": "Not enough data",
            "highest_cost": "Not enough data",
            "insurance_mentions_percent": 0,
            "samples": [],
        }

    currencies = {item["currency"] for item in parsed}
    average_value = sum(item["value"] for item in parsed) / len(parsed)
    lowest = min(parsed, key=lambda item: item["value"])
    highest = max(parsed, key=lambda item: item["value"])
    average_currency = parsed[0]["currency"] if len(currencies) == 1 else "mixed reported units"

    return {
        "average_reported_cost": format_cost(average_value, average_currency),
        "lowest_cost": format_cost(lowest["value"], lowest["currency"]),
        "highest_cost": format_cost(highest["value"], highest["currency"]),
        "insurance_mentions_percent": percentage(insurance_mentions, len(discussions)),
        "samples": [item["raw"] for item in parsed],
    }


def build_geographic_insights(discussions):
    region_data = {}

    for discussion in discussions:
        region = discussion.get("region", "Unknown")
        text = normalize_text(f"{discussion.get('patient_text', '')} {discussion.get('cost', '')}")
        item = region_data.setdefault(
            region,
            {
                "region": region,
                "discussion_count": 0,
                "affordability_concerns": 0,
                "insurance_concerns": 0,
                "availability_concerns": 0,
                "common_concerns": [],
            },
        )
        item["discussion_count"] += 1
        if any(term in text for term in ["₹", "$", "cost", "inr", "rupees", "afford"]):
            item["affordability_concerns"] += 1
        if any(term in text for term in ["insurance", "covered"]):
            item["insurance_concerns"] += 1
        if any(term in text for term in ["availability", "available", "access"]):
            item["availability_concerns"] += 1

    for item in region_data.values():
        concerns = []
        if item["affordability_concerns"]:
            concerns.append("affordability")
        if item["insurance_concerns"]:
            concerns.append("insurance")
        if item["availability_concerns"]:
            concerns.append("availability")
        item["common_concerns"] = concerns or ["general experience"]

    return list(region_data.values())


def build_contradiction_signals(discussions):
    positive = []
    negative = []
    for discussion in discussions:
        outcome = normalize_text(discussion.get("outcome", ""))
        text = normalize_text(discussion["patient_text"])
        if outcome == "positive" or any(term in text for term in ["improved", "helped", "reduced", "control"]):
            positive.append(source_reference(discussion))
        if outcome == "negative" or any(term in text for term in ["no improvement", "worse", "worsened", "bad decision"]):
            negative.append(source_reference(discussion))

    return {
        "mixed_experiences_detected": bool(positive and negative),
        "message": "Mixed community experiences detected" if positive and negative else "No strong contradiction pattern detected",
        "positive_evidence_count": len(positive),
        "negative_evidence_count": len(negative),
        "positive_sources": positive,
        "negative_sources": negative,
    }


def build_doctor_questions(report_like):
    questions = [
        "What side effects should I expect?",
        "How long does recovery usually take?",
        "What warning signs should I watch for?",
        "Are there safer alternatives?",
        "What should I do if side effects become severe?",
    ]
    if report_like.get("cost_analytics", {}).get("insurance_mentions_percent", 0):
        questions.append("What costs or insurance coverage should I clarify before starting?")
    if report_like.get("misinformation_count", 0):
        questions.append("Which online claims about this treatment should I ignore or verify?")
    return questions


def build_recovery_probability(discussions):
    timelines = [timeline_to_weeks(item.get("recovery_timeline", "")) for item in discussions]
    timelines = [value for value in timelines if value > 0]
    total = len(timelines)
    return [
        {"period": "Within 1 month", "percent": percentage(sum(1 for value in timelines if value <= 4), total)},
        {"period": "Within 3 months", "percent": percentage(sum(1 for value in timelines if value <= 12), total)},
        {"period": "Within 6 months", "percent": percentage(sum(1 for value in timelines if value <= 24), total)},
    ]


def build_experience_heatmap(discussions):
    stages = []
    for stage in TIMELINE_STAGES:
        stage_discussions = [item for item in discussions if item.get("recovery_stage") == stage]
        side_effects = Counter()
        outcomes = Counter()
        for discussion in stage_discussions:
            side_effects.update(discussion.get("side_effects", []))
            side_effects.update(discussion.get("hidden_side_effects", []))
            outcomes.update([discussion.get("outcome", "moderate")])
        stages.append(
            {
                "stage": stage,
                "mention_count": len(stage_discussions),
                "reported": [name for name, _ in side_effects.most_common(3)] or [name for name, _ in outcomes.most_common(2)],
                "intensity": min(len(stage_discussions), 3),
            }
        )
    return stages


def build_red_flags(discussions):
    flags = []
    for discussion in discussions:
        text = normalize_text(discussion["patient_text"])
        phrases = [phrase for phrase in RED_FLAG_PHRASES if phrase in text]
        if phrases:
            flags.append(
                {
                    "phrases": phrases,
                    "excerpt": discussion["patient_text"],
                    "source": source_reference(discussion),
                }
            )
    return {
        "title": "Common mistakes reported by patients",
        "flags": flags,
        "tracked_phrases": RED_FLAG_PHRASES,
    }


def build_confidence_meter(discussions, average_credibility, doctor_verified_count, misinformation_count):
    discussion_factor = min(len(discussions) / 5, 1)
    doctor_factor = min(doctor_verified_count / max(len(discussions), 1), 1)
    misinformation_factor = max(1 - (misinformation_count / max(len(discussions), 1)), 0)
    score = round(
        (discussion_factor * 0.3)
        + (average_credibility * 0.35)
        + (doctor_factor * 0.2)
        + (misinformation_factor * 0.15),
        2,
    )
    return {
        "score": score,
        "percent": round(score * 100),
        "label": confidence_label(score),
        "inputs": {
            "discussion_count": len(discussions),
            "average_credibility": average_credibility,
            "doctor_verified_count": doctor_verified_count,
            "misinformation_count": misinformation_count,
        },
    }


def build_journey_story(treatment, patient_journey):
    return {
        "title": f"Typical {treatment} journey story",
        "label": "Synthetic story from sample discussion patterns",
        "stages": patient_journey,
    }


def unique_ordered(items):
    seen = set()
    ordered = []
    for item in items:
        normalized = normalize_text(item)
        if normalized and normalized not in seen:
            seen.add(normalized)
            ordered.append(item)
    return ordered


def build_wish_they_knew_lessons(discussions):
    lessons = []

    for discussion in discussions:
        text = normalize_text(discussion["patient_text"])
        if not any(phrase in text for phrase in WISH_THEY_KNEW_PHRASES):
            continue

        if "fatigue" in text and any(term in text for term in ["longer", "expected", "prepared"]):
            lessons.append("Fatigue lasted longer than expected.")
        if "recovery" in text and any(term in text for term in ["longer", "expected", "more time", "closer"]):
            lessons.append("Recovery took more time than expected.")
        if "insurance" in text and any(term in text for term in ["approval", "delay", "covered", "coverage"]):
            lessons.append("Insurance approval or coverage caused delays.")
        if "appetite" in text:
            lessons.append("Appetite loss or appetite changes were difficult to manage.")
        if any(term in text for term in ["low blood sugar", "hypoglycemia"]) and "exercise" in text:
            lessons.append("Exercise-related blood sugar lows needed planning.")
        if "cost" in text or "$" in discussion.get("cost", "") or "inr" in normalize_text(discussion.get("cost", "")):
            lessons.append("Costs and coverage were worth clarifying early.")
        if any(term in text for term in ["side effect", "side effects", "severe"]):
            lessons.append("Side effect severity felt harder than some patients expected.")

    if not lessons:
        side_effects = counted_items(discussions, "side_effects")
        timelines = recovery_timeline_analytics(discussions)
        if side_effects:
            lessons.append(f"{side_effects[0]['name'].capitalize()} was one of the most repeated discussion signals.")
        if timelines.get("most_mentioned"):
            lessons.append(f"Recovery was often discussed around {timelines['most_mentioned']}.")

    return unique_ordered(lessons)[:6]


def build_risk_radar(discussions, misinformation_flags):
    total = max(len(discussions), 1)
    side_effect_discussions = sum(
        1
        for discussion in discussions
        if discussion.get("side_effects") or discussion.get("hidden_side_effects")
    )
    total_side_effect_mentions = sum(
        len(discussion.get("side_effects", [])) + len(discussion.get("hidden_side_effects", []))
        for discussion in discussions
    )
    cost_mentions = sum(
        1
        for discussion in discussions
        if any(
            term in normalize_text(f"{discussion.get('patient_text', '')} {discussion.get('cost', '')}")
            for term in ["cost", "$", "inr", "rupees", "insurance", "covered", "afford"]
        )
    )
    timeline_values = [timeline_to_weeks(item.get("recovery_timeline", "")) for item in discussions]
    known_timelines = [value for value in timeline_values if value > 0]
    difficult_recovery = sum(1 for value in known_timelines if value >= 8)
    regret = build_regret_score(discussions)

    physical_score = min(
        100,
        round(percentage(side_effect_discussions, total) + min(total_side_effect_mentions * 4, 25)),
    )
    financial_score = min(100, round(percentage(cost_mentions, total)))
    recovery_score = min(
        100,
        round(percentage(difficult_recovery, max(len(known_timelines), 1)) if known_timelines else 0),
    )

    return {
        "Physical Side Effects": physical_score,
        "Financial Burden": financial_score,
        "Recovery Difficulty": recovery_score,
        "Misinformation Risk": round(percentage(len(misinformation_flags), total)),
        "Community Regret": round(regret["regret_percent"]),
    }


def build_reality_check(treatment, discussions, side_effects, timeline_analytics, cost_analytics):
    baseline = EXPECTED_TREATMENT_BASELINES.get(
        normalize_text(treatment),
        {
            "recovery": "Varies by patient, treatment plan, and clinical context",
            "cost": "Varies by region, provider, and coverage",
            "side_effects": [],
        },
    )
    community_side_effects = [item["name"] for item in side_effects[:4]]

    return {
        "label": "Based on crowdsourced discussion signals only.",
        "expected_recovery": baseline["recovery"],
        "community_reported_recovery": timeline_analytics.get("most_mentioned") or "Not enough discussion data",
        "expected_cost": baseline["cost"],
        "community_reported_cost": cost_analytics.get("average_reported_cost", "Not enough data"),
        "expected_side_effects": baseline["side_effects"] or ["Not specified in demo baseline"],
        "community_reported_side_effects": community_side_effects or ["No repeated side effect signal"],
    }


def build_research_alignment(discussions):
    alignment = []

    for discussion in discussions:
        risky_phrases = detect_misinformation_phrases(discussion["patient_text"])
        hidden_effects = discussion.get("hidden_side_effects", [])
        outcome_keywords = discussion.get("outcome_keywords", [])
        side_effects = discussion.get("side_effects", [])
        source = source_reference(discussion)

        if risky_phrases:
            claim = f"Claim mentioning {', '.join(risky_phrases)}"
            status = "Contradicted or risky claim"
            reason = "Risk phrase detected in public discussion."
        elif discussion.get("doctor_verified") and source["credibility_score"] >= 0.75:
            claim = (
                f"{discussion['treatment']} discussion mentions "
                f"{', '.join((outcome_keywords or side_effects)[:2]) or 'treatment experience'}"
            )
            status = "Supported by clinical literature"
            reason = "High-credibility or doctor-reviewed source signal in this demo dataset."
        elif hidden_effects:
            claim = f"Community-reported hidden effect: {', '.join(hidden_effects[:2])}"
            status = "Limited evidence"
            reason = "Community signal needs cautious interpretation and clinical context."
        else:
            claim = (
                f"{discussion['treatment']} discussion mentions "
                f"{', '.join((outcome_keywords or side_effects)[:2]) or 'patient experience'}"
            )
            status = "Needs doctor verification"
            reason = "Public discussion signal without strong verification marker."

        alignment.append(
            {
                "claim": claim,
                "status": status,
                "signal_label": "Research alignment signal",
                "reason": reason,
                "source": source,
            }
        )

    status_rank = {status: index for index, status in enumerate(RESEARCH_ALIGNMENT_STATUSES)}
    alignment.sort(key=lambda item: status_rank.get(item["status"], 99))
    return alignment[:6]


def build_unique_insights(
    treatment,
    discussions,
    side_effects,
    timeline_analytics,
    cost_analytics,
    misinformation_flags,
):
    return {
        "wish_they_knew": build_wish_they_knew_lessons(discussions),
        "risk_radar": build_risk_radar(discussions, misinformation_flags),
        "reality_check": build_reality_check(
            treatment,
            discussions,
            side_effects,
            timeline_analytics,
            cost_analytics,
        ),
        "research_alignment": build_research_alignment(discussions),
    }


def extract_sentiment(discussions):
    sentiment_counts = Counter({"positive": 0, "neutral": 0, "negative": 0})

    for discussion in discussions:
        text = normalize_text(discussion["patient_text"])
        positive_score = sum(1 for term in POSITIVE_TERMS if term in text)
        negative_score = sum(1 for term in NEGATIVE_TERMS if term in text)
        if "misleading claim" in discussion.get("outcome_keywords", []):
            negative_score += 2

        if positive_score > negative_score:
            sentiment_counts["positive"] += 1
        elif negative_score > positive_score:
            sentiment_counts["negative"] += 1
        else:
            sentiment_counts["neutral"] += 1

    total = max(sum(sentiment_counts.values()), 1)
    percentages = {
        sentiment: round((count / total) * 100, 1)
        for sentiment, count in sentiment_counts.items()
    }
    score = round(percentages["positive"] - percentages["negative"], 1)
    return percentages, score


def extract_misinformation_flags(discussions):
    flags = []

    for discussion in discussions:
        matched_phrases = detect_misinformation_phrases(discussion["patient_text"])
        if matched_phrases:
            severity = "high" if any(phrase in HIGH_RISK_PHRASES for phrase in matched_phrases) else "medium"
            flags.append(
                {
                    "phrases": matched_phrases,
                    "text_excerpt": discussion["patient_text"],
                    "source": source_reference(discussion),
                    "severity": severity,
                    "warning": (
                        "Potential misinformation detected. Verify with a qualified "
                        "healthcare professional."
                    ),
                }
            )

    return flags


def build_patient_journey(treatment, discussions, side_effects, outcomes, timeline_analytics):
    diseases = Counter(item["related_disease"] for item in discussions).most_common(2)
    disease_label = ", ".join(disease for disease, _ in diseases) if diseases else "patient-reported condition"
    side_effect_label = ", ".join(item["name"] for item in side_effects[:3]) or "no dominant side effect signal"
    outcome_label = ", ".join(item["name"] for item in outcomes[:2]) or "no dominant outcome signal"
    recovery_label = timeline_analytics.get("most_mentioned") or "varied timelines"

    return [
        {"stage": "Diagnosis", "detail": disease_label},
        {"stage": "Treatment Started", "detail": treatment},
        {"stage": "Side Effects", "detail": side_effect_label},
        {"stage": "Recovery", "detail": recovery_label},
        {"stage": "Outcome", "detail": outcome_label},
    ]


def build_report(treatment, discussions):
    if not discussions:
        return None

    misinformation_flags = extract_misinformation_flags(discussions)
    source_references = [source_reference(discussion) for discussion in discussions]
    average_credibility = round(
        sum(source["credibility_score"] for source in source_references) / len(source_references),
        2,
    )
    sentiment_percentages, sentiment_score = extract_sentiment(discussions)
    side_effects = counted_items(discussions, "side_effects")
    outcomes = counted_items(discussions, "outcome_keywords")
    combinations = counted_items(discussions, "combination_therapies")
    timeline_analytics = recovery_timeline_analytics(discussions)
    doctor_verified_count = sum(1 for source in source_references if source["doctor_verified"])
    patient_journey = build_patient_journey(
        treatment,
        discussions,
        side_effects,
        outcomes,
        timeline_analytics,
    )
    cost_analytics = build_cost_analytics(discussions)
    advanced_features = {
        "success_signals": build_success_signals(discussions),
        "regret_score": build_regret_score(discussions),
        "hidden_side_effects": build_hidden_side_effects(discussions),
        "cost_analytics": cost_analytics,
        "geographic_insights": build_geographic_insights(discussions),
        "contradiction_signals": build_contradiction_signals(discussions),
        "doctor_questions": [],
        "recovery_probability": build_recovery_probability(discussions),
        "experience_heatmap": build_experience_heatmap(discussions),
        "journey_story": build_journey_story(treatment, patient_journey),
        "community_red_flags": build_red_flags(discussions),
        "confidence_meter": build_confidence_meter(
            discussions,
            average_credibility,
            doctor_verified_count,
            len(misinformation_flags),
        ),
    }
    advanced_features["doctor_questions"] = build_doctor_questions(
        {
            "cost_analytics": cost_analytics,
            "misinformation_count": len(misinformation_flags),
        }
    )
    unique_insights = build_unique_insights(
        treatment,
        discussions,
        side_effects,
        timeline_analytics,
        cost_analytics,
        misinformation_flags,
    )

    return {
        "treatment": treatment,
        "insight_label": "Crowdsourced discussion insights",
        "discussion_count": len(discussions),
        "common_side_effects": side_effects,
        "outcomes": outcomes,
        "recovery_timelines": extract_recovery_timelines(discussions),
        "recovery_timeline_analytics": timeline_analytics,
        "most_mentioned_recovery_period": timeline_analytics.get("most_mentioned"),
        "sentiment_percentages": sentiment_percentages,
        "sentiment_score": sentiment_score,
        "combination_therapies": combinations,
        "misinformation_flags": misinformation_flags,
        "misinformation_count": len(misinformation_flags),
        "source_references": source_references,
        "average_credibility_score": average_credibility,
        "confidence_label": confidence_label(average_credibility),
        "doctor_verified_source_count": doctor_verified_count,
        "patient_journey": patient_journey,
        "unique_insights": unique_insights,
        "advanced_features": advanced_features,
    }


def comparison_summary(report):
    advanced = report.get("advanced_features", {})
    return {
        "treatment": report["treatment"],
        "common_side_effects": report["common_side_effects"],
        "outcomes": report["outcomes"],
        "recovery_timelines": report["recovery_timelines"],
        "most_mentioned_recovery_period": report["most_mentioned_recovery_period"],
        "sentiment_score": report["sentiment_score"],
        "average_credibility_score": report["average_credibility_score"],
        "confidence_label": report["confidence_label"],
        "misinformation_count": report["misinformation_count"],
        "doctor_verified_source_count": report["doctor_verified_source_count"],
        "cost_analytics": advanced.get("cost_analytics"),
        "regret_score": advanced.get("regret_score"),
        "recovery_probability": advanced.get("recovery_probability"),
        "success_signals": advanced.get("success_signals"),
    }


def build_comparison(first_report, second_report):
    return {
        "disclaimer": "Comparison based on public discussion signals only.",
        "reports": [first_report, second_report],
        "summary": [
            comparison_summary(first_report),
            comparison_summary(second_report),
        ],
    }
