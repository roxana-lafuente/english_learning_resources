"""
Seed script: creates topics, lessons, and exercises.

Structure: EXERCISES_BY_LEVEL is organized as level → topic → lesson → exercises.
The level is the CEFR level of the Topic (not of individual exercises).
Each (level, topic) entry becomes one Topic row; its lessons and exercises contain
no level information — the level lives on the Topic.

Exercise data lives in scripts/exercises/<level>.py, one file per CEFR band.

Usage (from the backend/ directory):
    python scripts/seed_exercises.py
"""

import json
import os
import sys

sys.path.append(os.path.join(os.getcwd()))

from app.database import SessionLocal
from app.models.attempt import Attempt
from app.models.exercise import Exercise
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.translation import Translation, TranslationField, TranslationLanguage
from app.models.site_stat import SiteStat
from app.models.user import CEFRLevel

from scripts.exercises import a1 as _a1
from scripts.exercises import a2 as _a2
from scripts.exercises import b1 as _b1
from scripts.exercises import b2 as _b2
from scripts.exercises import c1 as _c1
from scripts.exercises import c2 as _c2

LEVEL_TO_CEFR: dict[str, CEFRLevel] = {
    "a1": CEFRLevel.A1,
    "a2": CEFRLevel.A2,
    "b1": CEFRLevel.B1,
    "b2": CEFRLevel.B2,
    "c1": CEFRLevel.C1,
    "c2": CEFRLevel.C2,
}

# Short base description per topic; the seed appends the level label at runtime.
TOPIC_BASE_DESCRIPTIONS: dict[str, str] = {
    "Greetings and Introductions": "Introduce yourself and greet colleagues.",
    "Talking about your work": "Describe your role, responsibilities, and current projects clearly.",
    "Asking basic information": "Ask and answer common workplace questions naturally.",
    "Daily standup": "Report your progress, plans, and blockers clearly.",
    "Making suggestions": "Propose ideas and offer suggestions politely and effectively.",
    "Sprint review": "Present sprint results and gather feedback from stakeholders.",
    "Sprint Review": "Present completed work, explain decisions, and respond to stakeholder feedback confidently.",
    "Sprint planning": "Discuss goals, estimates, and priorities to kick off a sprint.",
    "Sprint Planning": "Estimate stories, commit to scope, and clarify requirements before the sprint starts.",
    "Retrospective": "Reflect on what went well, what didn't, and what to improve next sprint.",
    "Sprint Retrospective": "Reflect on what went well, what did not go well, and what the team will change next sprint.",
    "1:1 with manager": "Have productive one-on-ones: share updates, ask for feedback, and grow.",
    "Code review discussion": "Give and receive code review feedback professionally and constructively.",
    "Pair programming": "Collaborate effectively while writing code together with a colleague.",
    "Backlog grooming": "Clarify requirements, estimate effort, and align on scope before a sprint.",
    "Backlog Refinement": "Clarify tickets, ask about acceptance criteria, split large stories, and estimate complexity.",
    "Technical writing": "Write clear commit messages, PR descriptions, and technical documentation.",
    "Talking about code": "Explain your code in English.",
    "Feedback": "Give and receive feedback professionally in PRs, 1-1s, and with colleagues.",
}

TOPIC_DESCRIPTIONS_ES: dict[str, str] = {
    "Greetings and Introductions": "Preséntate y saluda a tus compañeros de trabajo.",
    "Talking about your work": "Describe tu rol, responsabilidades y proyectos actuales con claridad.",
    "Asking basic information": "Haz y responde preguntas comunes en el entorno laboral de forma natural.",
    "Daily standup": "Comunica tu progreso, planes y bloqueos de forma clara.",
    "Making suggestions": "Propón ideas y haz sugerencias de manera educada y efectiva.",
    "Sprint review": "Presenta los resultados del sprint y recoge feedback de los stakeholders.",
    "Sprint Review": "Presenta el trabajo completado, explica decisiones y responde al feedback de los stakeholders con confianza.",
    "Sprint planning": "Habla sobre objetivos, estimaciones y prioridades para iniciar un sprint.",
    "Sprint Planning": "Estima historias, comprométete con el alcance y aclara los requisitos antes de que empiece el sprint.",
    "Retrospective": "Reflexiona sobre qué fue bien, qué no, y qué mejorar en el próximo sprint.",
    "Sprint Retrospective": "Reflexiona sobre lo que salió bien, lo que no salió bien, y qué va a cambiar el equipo el próximo sprint.",
    "1:1 with manager": "Ten reuniones individuales productivas: comparte avances, pide feedback y crece.",
    "Code review discussion": "Da y recibe feedback de revisión de código de forma profesional y constructiva.",
    "Pair programming": "Colabora eficazmente mientras escribes código junto a un compañero.",
    "Backlog grooming": "Aclara requisitos, estima esfuerzo y alinea el alcance antes de un sprint.",
    "Backlog Refinement": "Aclara tickets, pregunta sobre criterios de aceptación, divide historias grandes y estima la complejidad.",
    "Technical writing": "Escribe mensajes de commit, descripciones de PR y documentación técnica clara.",
    "Talking about code": "Explica tu código en inglés.",
    "Feedback": "Da y recibe feedback de forma profesional en PRs, reuniones 1-1 y con tus compañeros.",
}

# Topics accessible on the free plan. Everything else requires Premium.
FREE_TOPICS: set[str] = {
    "Greetings and Introductions",
    "Asking basic information",
}

EXERCISES_BY_LEVEL: dict[str, dict[str, dict[str, list[dict]]]] = {
    "a1": _a1.DATA,
    "a2": _a2.DATA,
    "b1": _b1.DATA,
    "b2": _b2.DATA,
    "c1": _c1.DATA,
    "c2": _c2.DATA,
}


# ---------------------------------------------------------------------------
# Seed function
# ---------------------------------------------------------------------------


def _make_slug(text: str) -> str:
    return (
        text.lower()
        .replace(" ", "-")
        .replace(":", "")
        .replace("'", "")
        .replace("?", "")
    )


def seed_exercises() -> None:
    db = SessionLocal()
    try:
        order_index = 0.0
        new_topics = new_lessons = new_exercises = 0

        for band, by_topic in EXERCISES_BY_LEVEL.items():
            for topic_title, by_lesson in by_topic.items():
                # --- Upsert topic by slug ---
                base_desc = TOPIC_BASE_DESCRIPTIONS.get(topic_title, "")
                description = base_desc if base_desc else None
                desc_es = TOPIC_DESCRIPTIONS_ES.get(topic_title) or None
                topic_slug = f"{_make_slug(topic_title)}-{band}"
                topic = db.query(Topic).filter(Topic.slug == topic_slug).first()
                is_premium = (
                    False if band in ("a1", "a2") else topic_title not in FREE_TOPICS
                )
                if topic is None:
                    topic = Topic(
                        title=topic_title,
                        slug=topic_slug,
                        description=description,
                        description_es=desc_es,
                        level=LEVEL_TO_CEFR[band],
                        order_index=order_index,
                        is_premium=is_premium,
                    )
                    db.add(topic)
                    new_topics += 1
                else:
                    topic.title = topic_title
                    topic.description = description
                    topic.description_es = desc_es
                    topic.order_index = order_index
                    topic.level = LEVEL_TO_CEFR[band]
                    topic.is_premium = is_premium
                db.flush()
                order_index += 1

                for lesson_order, (lesson_title, exercises) in enumerate(
                    by_lesson.items(), start=1
                ):
                    # --- Upsert lesson by slug ---
                    lesson_slug = f"{topic_slug}-{_make_slug(lesson_title)}"
                    lesson = db.query(Lesson).filter(Lesson.slug == lesson_slug).first()
                    if lesson is None:
                        lesson = Lesson(
                            topic_id=topic.id,
                            title=lesson_title,
                            slug=lesson_slug,
                            difficulty_level=lesson_order,
                        )
                        db.add(lesson)
                        new_lessons += 1
                    else:
                        lesson.title = lesson_title
                        lesson.difficulty_level = lesson_order
                        lesson.topic_id = topic.id
                    db.flush()

                    seen_ids: list = []
                    for position, ex_data in enumerate(exercises, start=1):
                        ex_order = ex_data.get("order_index", position)
                        question = ex_data.get("question") or ex_data.get(
                            "correct_answer", ""
                        )
                        # --- Upsert exercise by (lesson_id, type, question) ---
                        ex = (
                            db.query(Exercise)
                            .filter(
                                Exercise.lesson_id == lesson.id,
                                Exercise.type == ex_data["type"],
                                Exercise.question == question,
                            )
                            .first()
                        )
                        if ex is None:
                            ex = Exercise(
                                lesson_id=lesson.id,
                                type=ex_data["type"],
                                question=question,
                                correct_answer=ex_data.get("correct_answer"),
                                explanation=ex_data.get("explanation"),
                                hint=ex_data.get("hint"),
                                content=ex_data.get("content"),
                                audio_url=ex_data.get("audio_url"),
                                options=ex_data.get("options"),
                                order_index=ex_order,
                            )
                            db.add(ex)
                            new_exercises += 1
                        else:
                            ex.correct_answer = ex_data.get("correct_answer")
                            ex.explanation = ex_data.get("explanation")
                            ex.hint = ex_data.get("hint")
                            ex.content = ex_data.get("content")
                            ex.audio_url = ex_data.get("audio_url")
                            ex.options = ex_data.get("options")
                            ex.order_index = ex_order
                        db.flush()
                        seen_ids.append(ex.id)

                        # Re-sync translations (no user data here, safe to replace)
                        db.query(Translation).filter(
                            Translation.exercise_id == ex.id
                        ).delete()
                        for lang_code, fields in (
                            ex_data.get("translations") or {}
                        ).items():
                            if lang_code == "it":
                                continue
                            lang = TranslationLanguage(lang_code)
                            for field_name, text in fields.items():
                                field = TranslationField(field_name)
                                if field == TranslationField.OPTIONS:
                                    text = json.dumps(text, ensure_ascii=False)
                                db.add(
                                    Translation(
                                        exercise_id=ex.id,
                                        language=lang,
                                        field=field,
                                        translated_text=text,
                                    )
                                )

                    # Remove exercises dropped from the seed, but only if they
                    # have no attempts (don't destroy recorded user progress).
                    stale = (
                        db.query(Exercise)
                        .filter(
                            Exercise.lesson_id == lesson.id,
                            Exercise.id.notin_(seen_ids),
                        )
                        .all()
                    )
                    for ex in stale:
                        has_attempts = (
                            db.query(Attempt)
                            .filter(Attempt.exercise_id == ex.id)
                            .first()
                        ) is not None
                        if not has_attempts:
                            db.delete(ex)

        # Update cached counts used on the landing page.
        total_exercises = db.query(Exercise).count()
        total_topics = db.query(Topic).count()
        for key, value in [
            ("exercise_count", total_exercises),
            ("topic_count", total_topics),
        ]:
            stat = db.query(SiteStat).filter(SiteStat.key == key).first()
            if stat:
                stat.value = value
            else:
                db.add(SiteStat(key=key, value=value))

        db.commit()
        print(
            f"Seeded: {new_topics} new topics, {new_lessons} new lessons, "
            f"{new_exercises} new exercises (existing rows updated in place). "
            f"Total in DB: {total_exercises} exercises, {total_topics} topics."
        )

    except Exception as e:
        print(f"Error: {e}")
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed_exercises()
