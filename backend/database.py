import json
import os
import sqlite3
from pathlib import Path

from sample_data import SAMPLE_DISCUSSIONS


BASE_DIR = Path(__file__).resolve().parent
DEFAULT_DATABASE_PATH = BASE_DIR / "medivoice.db"
LIST_FIELDS = {"side_effects", "hidden_side_effects", "outcome_keywords", "combination_therapies"}
EXPECTED_COLUMNS = {
    "id",
    "treatment",
    "disease",
    "related_disease",
    "patient_text",
    "age_group",
    "region",
    "cost",
    "recovery_stage",
    "side_effects",
    "hidden_side_effects",
    "outcome_keywords",
    "outcome",
    "sentiment",
    "recovery_timeline",
    "combination_therapy",
    "combination_therapies",
    "platform",
    "source_title",
    "source_url",
    "credibility_score",
    "doctor_verified",
}


def get_database_path():
    configured_path = os.getenv("DATABASE_PATH")
    if configured_path:
        return Path(configured_path)
    return DEFAULT_DATABASE_PATH


def get_connection():
    connection = sqlite3.connect(get_database_path())
    connection.row_factory = sqlite3.Row
    return connection


def create_discussions_table(connection):
    connection.execute(
        """
        CREATE TABLE IF NOT EXISTS discussions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            treatment TEXT NOT NULL,
            disease TEXT NOT NULL,
            related_disease TEXT NOT NULL,
            patient_text TEXT NOT NULL,
            age_group TEXT NOT NULL,
            region TEXT NOT NULL,
            cost TEXT NOT NULL,
            recovery_stage TEXT NOT NULL,
            side_effects TEXT NOT NULL,
            hidden_side_effects TEXT NOT NULL,
            outcome_keywords TEXT NOT NULL,
            outcome TEXT NOT NULL,
            sentiment TEXT NOT NULL,
            recovery_timeline TEXT NOT NULL,
            combination_therapy TEXT NOT NULL,
            combination_therapies TEXT NOT NULL,
            platform TEXT NOT NULL,
            source_title TEXT NOT NULL,
            source_url TEXT NOT NULL,
            credibility_score REAL NOT NULL,
            doctor_verified INTEGER NOT NULL DEFAULT 0
        )
        """
    )


def existing_columns(connection):
    rows = connection.execute("PRAGMA table_info(discussions)").fetchall()
    return {row["name"] for row in rows}


def prepare_discussion(discussion):
    prepared = dict(discussion)
    for field in LIST_FIELDS:
        prepared[field] = json.dumps(prepared.get(field, []))
    prepared["doctor_verified"] = 1 if prepared.get("doctor_verified") else 0
    return prepared


def seed_discussions(connection):
    connection.executemany(
        """
        INSERT INTO discussions (
            treatment,
            disease,
            related_disease,
            patient_text,
            age_group,
            region,
            cost,
            recovery_stage,
            side_effects,
            hidden_side_effects,
            outcome_keywords,
            outcome,
            sentiment,
            recovery_timeline,
            combination_therapy,
            combination_therapies,
            platform,
            source_title,
            source_url,
            credibility_score,
            doctor_verified
        )
        VALUES (
            :treatment,
            :disease,
            :related_disease,
            :patient_text,
            :age_group,
            :region,
            :cost,
            :recovery_stage,
            :side_effects,
            :hidden_side_effects,
            :outcome_keywords,
            :outcome,
            :sentiment,
            :recovery_timeline,
            :combination_therapy,
            :combination_therapies,
            :platform,
            :source_title,
            :source_url,
            :credibility_score,
            :doctor_verified
        )
        """,
        [prepare_discussion(item) for item in SAMPLE_DISCUSSIONS],
    )


def seed_data_matches(connection):
    rows = connection.execute(
        """
        SELECT source_title, patient_text, cost
        FROM discussions
        ORDER BY source_title
        """
    ).fetchall()
    current_signature = [
        (row["source_title"], row["patient_text"], row["cost"])
        for row in rows
    ]
    expected_signature = sorted(
        (
            item["source_title"],
            item["patient_text"],
            item.get("cost", ""),
        )
        for item in SAMPLE_DISCUSSIONS
    )
    return current_signature == expected_signature


def initialize_database():
    """Create and seed the local SQLite database.

    The project is a local demo, so an older seed schema is rebuilt rather than
    migrated row by row. This keeps startup predictable while preserving SQLite.
    """
    with get_connection() as connection:
        create_discussions_table(connection)
        columns = existing_columns(connection)
        if columns != EXPECTED_COLUMNS:
            connection.execute("DROP TABLE discussions")
            create_discussions_table(connection)

        count = connection.execute("SELECT COUNT(*) FROM discussions").fetchone()[0]
        if count != len(SAMPLE_DISCUSSIONS) or not seed_data_matches(connection):
            connection.execute("DELETE FROM discussions")
            seed_discussions(connection)


def parse_discussion(row):
    item = dict(row)
    for field in LIST_FIELDS:
        value = item.get(field) or "[]"
        item[field] = json.loads(value)
    item["doctor_verified"] = bool(item.get("doctor_verified"))
    item["text"] = item["patient_text"]
    return item


def rows_to_dicts(rows):
    return [parse_discussion(row) for row in rows]


def get_all_treatments():
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT
                treatment,
                GROUP_CONCAT(DISTINCT related_disease) AS related_diseases,
                COUNT(*) AS discussion_count,
                ROUND(AVG(credibility_score), 2) AS average_credibility_score,
                SUM(CASE WHEN doctor_verified = 1 THEN 1 ELSE 0 END) AS doctor_verified_count
            FROM discussions
            GROUP BY treatment
            ORDER BY treatment
            """
        ).fetchall()
        return [dict(row) for row in rows]


def search_discussions(query):
    like_query = f"%{query.lower()}%"
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT * FROM discussions
            WHERE LOWER(treatment) LIKE ?
               OR LOWER(related_disease) LIKE ?
               OR LOWER(disease) LIKE ?
               OR LOWER(patient_text) LIKE ?
               OR LOWER(source_title) LIKE ?
            ORDER BY credibility_score DESC
            """,
            (like_query, like_query, like_query, like_query, like_query),
        ).fetchall()
        return rows_to_dicts(rows)


def get_discussions_by_treatment(treatment):
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT * FROM discussions
            WHERE LOWER(treatment) = LOWER(?)
            ORDER BY credibility_score DESC
            """,
            (treatment,),
        ).fetchall()
        return rows_to_dicts(rows)


def get_all_discussions():
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT * FROM discussions
            ORDER BY credibility_score DESC
            """
        ).fetchall()
        return rows_to_dicts(rows)
