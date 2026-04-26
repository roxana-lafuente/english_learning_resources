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

MAX_EXERCISES = 20
EXERCISES_PER_LESSON = 2
# A1 free page always uses Spanish translations (target audience)
A1_LANGUAGE = TranslationLanguage.ES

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


def _exercises_for_topic(topic: Topic, db: Session) -> list[Exercise]:
    """Return up to MAX_EXERCISES exercises from a single A1 topic.

    Takes the first lesson per topic (difficulty_level ASC, id ASC) and
    picks up to EXERCISES_PER_LESSON exercises ordered by order_index ASC.
    """
    lesson = (
        db.execute(
            select(Lesson)
            .where(Lesson.topic_id == topic.id)
            .order_by(Lesson.difficulty_level, Lesson.id)
            .limit(1)
        )
        .scalars()
        .first()
    )
    if lesson is None:
        return []

    exercises = (
        db.execute(
            select(Exercise)
            .where(Exercise.lesson_id == lesson.id)
            .order_by(Exercise.order_index)
            .limit(EXERCISES_PER_LESSON)
        )
        .scalars()
        .all()
    )
    return list(exercises)


def _get_a1_exercises(db: Session) -> list[Exercise]:
    """Return a deterministic sample of A1 exercises across all topics (max MAX_EXERCISES)."""
    topics = (
        db.execute(
            select(Topic)
            .where(Topic.level == CEFRLevel.A1, Topic.is_premium.is_(False))
            .order_by(Topic.order_index)
        )
        .scalars()
        .all()
    )

    result: list[Exercise] = []
    for topic in topics:
        if len(result) >= MAX_EXERCISES:
            break
        exercises = _exercises_for_topic(topic, db)
        remaining = MAX_EXERCISES - len(result)
        result.extend(exercises[:remaining])

    return result


@router.get("/topics", response_model=A1TopicListOut)
def list_a1_topics(db: Session = Depends(get_db)) -> A1TopicListOut:
    topics = (
        db.execute(
            select(Topic)
            .where(Topic.level == CEFRLevel.A1, Topic.is_premium.is_(False))
            .order_by(Topic.order_index)
        )
        .scalars()
        .all()
    )
    return A1TopicListOut(
        topics=[
            A1TopicOut(
                slug=t.slug,
                title=t.title,
                description=t.description,
                description_es=t.description_es,
            )
            for t in topics
        ]
    )


@router.get("/topics/{topic_slug}/exercises", response_model=ExerciseListOut)
def list_a1_topic_exercises(
    topic_slug: str, db: Session = Depends(get_db)
) -> ExerciseListOut:
    topic = (
        db.execute(
            select(Topic).where(
                Topic.slug == topic_slug,
                Topic.level == CEFRLevel.A1,
                Topic.is_premium.is_(False),
            )
        )
        .scalars()
        .first()
    )
    if topic is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found"
        )

    exercises = _exercises_for_topic(topic, db)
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
