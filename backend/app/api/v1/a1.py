"""Free /a1 page endpoints.

All A1-level exercises are available to unauthenticated users.
Answer submissions are tracked by a client-generated session ID.
No auth required on any endpoint.
"""

import uuid
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_optional_user
from app.models.anonymous_attempt import AnonymousAttempt
from app.models.exercise import Exercise
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import CEFRLevel, User
from app.schemas.exercise import (
    ExerciseListOut,
    SubmitAnswerOut,
    exercise_to_out,
)
from app.services.exercise import multiple_choice_correct_text, validate_answer

# _bulk_translation_maps is a private helper in exercises.py — imported directly
# here for reuse. Candidate for promotion to app/services/exercise.py.
from app.api.v1.exercises import _bulk_translation_maps
from app.api.v1._slug import (
    find_topic_by_slug,
    find_lesson_by_slug,
    topic_display_slug,
    lesson_display_slug,
)
from app.models.translation import TranslationLanguage

# A1 free page always uses Spanish translations (target audience)
A1_LANGUAGE = TranslationLanguage.ES

router = APIRouter(prefix="/api/v1/a1", tags=["a1"])

ANON_EXERCISE_LIMIT = 10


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


class A1LessonOut(BaseModel):
    slug: str
    title: Optional[str]
    difficulty_level: int
    exercise_count: int


class A1LessonListOut(BaseModel):
    topic_title: str
    lessons: list[A1LessonOut]


def _get_all_a1_topics(db: Session) -> list[Topic]:
    """Return all A1 topics ordered by order_index."""
    return list(
        db.execute(
            select(Topic).where(Topic.level == CEFRLevel.A1).order_by(Topic.order_index)
        )
        .scalars()
        .all()
    )


def _exercises_for_topic(topic: Topic, db: Session) -> list[Exercise]:
    """Return all exercises from a topic across all lessons (difficulty_level ASC)."""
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
        exercises = (
            db.execute(
                select(Exercise)
                .where(Exercise.lesson_id == lesson.id)
                .order_by(Exercise.order_index)
            )
            .scalars()
            .all()
        )
        result.extend(exercises)

    return result


def _get_all_a1_exercises(db: Session) -> list[Exercise]:
    """Return all A1 exercises across all topics in order_index order."""
    result: list[Exercise] = []
    for topic in _get_all_a1_topics(db):
        result.extend(_exercises_for_topic(topic, db))
    return result


@router.get("/topics", response_model=A1TopicListOut)
def list_a1_topics(db: Session = Depends(get_db)) -> A1TopicListOut:
    topics = _get_all_a1_topics(db)
    return A1TopicListOut(
        topics=[
            A1TopicOut(
                slug=topic_display_slug(t.slug),
                title=t.title,
                description=t.description,
                description_es=t.description_es,
            )
            for t in topics
        ]
    )


@router.get("/topics/{topic_slug}/lessons", response_model=A1LessonListOut)
def list_a1_topic_lessons(
    topic_slug: str, db: Session = Depends(get_db)
) -> A1LessonListOut:
    topic = find_topic_by_slug(topic_slug, db)
    if topic is None or topic.level != CEFRLevel.A1:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found"
        )

    lessons = (
        db.execute(
            select(Lesson)
            .where(Lesson.topic_id == topic.id)
            .order_by(Lesson.difficulty_level, Lesson.id)
        )
        .scalars()
        .all()
    )

    lesson_out: list[A1LessonOut] = []
    for lesson in lessons:
        count = (
            db.execute(
                select(func.count())
                .select_from(Exercise)
                .where(Exercise.lesson_id == lesson.id)
            ).scalar()
            or 0
        )
        lesson_out.append(
            A1LessonOut(
                slug=lesson_display_slug(lesson.slug, topic.slug),
                title=lesson.title,
                difficulty_level=lesson.difficulty_level,
                exercise_count=count,
            )
        )

    return A1LessonListOut(topic_title=topic.title, lessons=lesson_out)


@router.get(
    "/topics/{topic_slug}/lessons/{lesson_slug}/exercises",
    response_model=ExerciseListOut,
)
def list_a1_lesson_exercises(
    topic_slug: str,
    lesson_slug: str,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> ExerciseListOut:
    topic = find_topic_by_slug(topic_slug, db)
    if topic is None or topic.level != CEFRLevel.A1:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found"
        )

    lesson = find_lesson_by_slug(lesson_slug, topic, db)
    if lesson is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Lesson not found"
        )

    exercises = (
        db.execute(
            select(Exercise)
            .where(Exercise.lesson_id == lesson.id)
            .order_by(Exercise.order_index)
        )
        .scalars()
        .all()
    )
    if current_user is None:
        exercises = exercises[:ANON_EXERCISE_LIMIT]
    trans_maps = _bulk_translation_maps([e.id for e in exercises], A1_LANGUAGE, db)

    return ExerciseListOut(
        exercises=[exercise_to_out(e, trans_maps.get(e.id)) for e in exercises],
        total=len(exercises),
        exercises_attempted=0,
        lesson_complete=False,
        language=A1_LANGUAGE.value,
        level=CEFRLevel.A1.value,
    )


@router.get("/topics/{topic_slug}/exercises", response_model=ExerciseListOut)
def list_a1_topic_exercises(
    topic_slug: str, db: Session = Depends(get_db)
) -> ExerciseListOut:
    topic = find_topic_by_slug(topic_slug, db)
    if topic is None or topic.level != CEFRLevel.A1:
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
    exercises = _get_all_a1_exercises(db)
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
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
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
