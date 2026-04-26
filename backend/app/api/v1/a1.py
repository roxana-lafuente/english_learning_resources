"""Free /a1 page endpoints.

Provides a curated sample of A1 exercises for unauthenticated users,
and accepts answer submissions tracked by a client-generated session ID.
No auth required on either endpoint.
"""

import uuid
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.anonymous_attempt import AnonymousAttempt
from app.models.exercise import Exercise
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import CEFRLevel
from app.schemas.exercise import (
    ExerciseListOut,
    SubmitAnswerOut,
    exercise_to_out,
)
from app.services.exercise import multiple_choice_correct_text, validate_answer

# _bulk_translation_maps is a private helper in exercises.py — imported directly
# here for reuse. Candidate for promotion to app/services/exercise.py.
from app.api.v1.exercises import _bulk_translation_maps
from app.models.translation import TranslationLanguage

# A1 free page always uses Spanish translations (target audience)
A1_LANGUAGE = TranslationLanguage.ES

# Curated list of free A1 topics: (slug, max_exercises).
# None means all exercises across all lessons.
# Topics are served regardless of their is_premium flag.
FREE_A1_TOPICS: list[tuple[str, Optional[int]]] = [
    ("talking-about-code-a1", None),
    ("daily-standup-a1", 10),
    ("sprint-review-a1", 10),
]

FREE_A1_SLUGS: set[str] = {slug for slug, _ in FREE_A1_TOPICS}

router = APIRouter(prefix="/api/v1/a1", tags=["a1"])


class A1SubmitIn(BaseModel):
    exercise_id: uuid.UUID
    user_answer: str
    session_id: str


class A1TopicOut(BaseModel):
    slug: str
    title: str
    description: Optional[str]
    description_es: Optional[str]


class A1TopicListOut(BaseModel):
    topics: list[A1TopicOut]


def _exercises_for_topic(
    topic: Topic, db: Session, max_exercises: Optional[int] = None
) -> list[Exercise]:
    """Return exercises from a topic across all lessons (difficulty_level ASC).

    If max_exercises is given, stops once that many are collected.
    """
    lessons = (
        db.execute(
            select(Lesson)
            .where(Lesson.topic_id == topic.id)
            .order_by(Lesson.difficulty_level, Lesson.id)
        )
        .scalars()
        .all()
    )

    result: list[Exercise] = []
    for lesson in lessons:
        if max_exercises is not None and len(result) >= max_exercises:
            break
        exercises = (
            db.execute(
                select(Exercise)
                .where(Exercise.lesson_id == lesson.id)
                .order_by(Exercise.order_index)
            )
            .scalars()
            .all()
        )
        if max_exercises is not None:
            remaining = max_exercises - len(result)
            result.extend(exercises[:remaining])
        else:
            result.extend(exercises)

    return result


def _get_free_topics(db: Session) -> list[tuple[Topic, Optional[int]]]:
    """Return (topic, max_exercises) pairs for FREE_A1_TOPICS in config order."""
    topics_by_slug: dict[str, Topic] = {
        t.slug: t
        for t in db.execute(
            select(Topic).where(
                Topic.slug.in_(FREE_A1_SLUGS),
                Topic.level == CEFRLevel.A1,
            )
        )
        .scalars()
        .all()
    }
    return [
        (topics_by_slug[slug], max_ex)
        for slug, max_ex in FREE_A1_TOPICS
        if slug in topics_by_slug
    ]


def _get_a1_exercises(db: Session) -> list[Exercise]:
    """Return all free A1 exercises across curated topics in config order."""
    result: list[Exercise] = []
    for topic, max_ex in _get_free_topics(db):
        result.extend(_exercises_for_topic(topic, db, max_ex))
    return result


@router.get("/topics", response_model=A1TopicListOut)
def list_a1_topics(db: Session = Depends(get_db)) -> A1TopicListOut:
    pairs = _get_free_topics(db)
    return A1TopicListOut(
        topics=[
            A1TopicOut(
                slug=t.slug,
                title=t.title,
                description=t.description,
                description_es=t.description_es,
            )
            for t, _ in pairs
        ]
    )


@router.get("/topics/{topic_slug}/exercises", response_model=ExerciseListOut)
def list_a1_topic_exercises(
    topic_slug: str, db: Session = Depends(get_db)
) -> ExerciseListOut:
    if topic_slug not in FREE_A1_SLUGS:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found"
        )
    topic = (
        db.execute(
            select(Topic).where(
                Topic.slug == topic_slug,
                Topic.level == CEFRLevel.A1,
            )
        )
        .scalars()
        .first()
    )
    if topic is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found"
        )

    max_ex = dict(FREE_A1_TOPICS).get(topic_slug)
    exercises = _exercises_for_topic(topic, db, max_ex)
    trans_maps = _bulk_translation_maps([e.id for e in exercises], A1_LANGUAGE, db)

    return ExerciseListOut(
        exercises=[exercise_to_out(e, trans_maps.get(e.id)) for e in exercises],
        total=len(exercises),
        exercises_attempted=0,
        lesson_complete=False,
        language=A1_LANGUAGE.value,
        level=CEFRLevel.A1.value,
    )


@router.get("/exercises", response_model=ExerciseListOut)
def list_a1_exercises(db: Session = Depends(get_db)) -> ExerciseListOut:
    exercises = _get_a1_exercises(db)

    trans_maps = _bulk_translation_maps([e.id for e in exercises], A1_LANGUAGE, db)

    return ExerciseListOut(
        exercises=[exercise_to_out(e, trans_maps.get(e.id)) for e in exercises],
        total=len(exercises),
        exercises_attempted=0,
        lesson_complete=False,
        language=A1_LANGUAGE.value,
        level=CEFRLevel.A1.value,
    )


@router.post("/submit", response_model=SubmitAnswerOut)
def submit_a1_answer(
    body: A1SubmitIn,
    db: Session = Depends(get_db),
) -> SubmitAnswerOut:
    # Validate session_id is a well-formed UUID
    try:
        uuid.UUID(body.session_id)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="session_id must be a valid UUID string",
        )

    exercise = db.get(Exercise, body.exercise_id)
    if exercise is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Exercise not found"
        )

    # Ensure the exercise belongs to an A1 topic
    lesson = db.get(Lesson, exercise.lesson_id)
    topic: Optional[Topic] = db.get(Topic, lesson.topic_id) if lesson else None
    if topic is None or topic.level != CEFRLevel.A1:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This endpoint only accepts A1-level exercises",
        )

    is_correct = validate_answer(body.user_answer, exercise)

    attempt = AnonymousAttempt(
        session_id=body.session_id,
        exercise_id=exercise.id,
        user_answer=body.user_answer,
        is_correct=is_correct,
    )
    db.add(attempt)
    db.commit()

    from app.models.exercise import ExerciseType

    correct_answer: Optional[str] = (
        multiple_choice_correct_text(exercise)
        if exercise.type == ExerciseType.MULTIPLE_CHOICE
        else exercise.correct_answer
    )

    explanation: Optional[str] = exercise.explanation
    hint: Optional[str] = exercise.hint if not is_correct else None

    return SubmitAnswerOut(
        is_correct=is_correct,
        correct_answer=correct_answer if not is_correct else None,
        explanation=explanation,
        hint=hint,
    )
