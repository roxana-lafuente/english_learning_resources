import uuid
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_optional_user
from app.models.attempt import Attempt
from app.models.exercise import Exercise
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import User
from app.schemas.topics import LessonListOut, LessonOut, TopicListOut, TopicOut

router = APIRouter(prefix="/api/v1/topics", tags=["topics"])


@router.get("", response_model=TopicListOut)
def list_topics(db: Session = Depends(get_db)) -> TopicListOut:
    rows = (
        db.query(Topic, func.count(Lesson.id).label("lesson_count"))
        .outerjoin(Lesson, Lesson.topic_id == Topic.id)
        .group_by(Topic.id)
        .order_by(Topic.order_index)
        .all()
    )
    topics = [
        TopicOut(
            id=topic.id,
            title=topic.title,
            description=topic.description,
            order_index=topic.order_index,
            lesson_count=lesson_count,
        )
        for topic, lesson_count in rows
    ]
    return TopicListOut(topics=topics)


@router.get("/{topic_id}/lessons", response_model=LessonListOut)
def list_lessons(
    topic_id: uuid.UUID,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> LessonListOut:
    topic = db.query(Topic).filter(Topic.id == topic_id).first()
    if topic is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found"
        )

    rows = (
        db.query(Lesson, func.count(Exercise.id).label("exercise_count"))
        .outerjoin(Exercise, Exercise.lesson_id == Lesson.id)
        .filter(Lesson.topic_id == topic_id)
        .group_by(Lesson.id)
        .order_by(Lesson.difficulty_level)
        .all()
    )

    # For each lesson, count distinct exercises the user answered correctly
    # (at least one correct attempt per exercise). A lesson is completed when
    # the user got at least 60% correct (≥3 out of 5).
    if current_user and rows:
        lesson_ids = [lesson.id for lesson, _ in rows]
        correct_rows = (
            db.query(
                Exercise.lesson_id,
                func.count(func.distinct(Attempt.exercise_id)).label("correct"),
            )
            .join(Attempt, Attempt.exercise_id == Exercise.id)
            .filter(
                Attempt.user_id == current_user.id,
                Attempt.is_correct.is_(True),
                Exercise.lesson_id.in_(lesson_ids),
            )
            .group_by(Exercise.lesson_id)
            .all()
        )
        correct_map = {row.lesson_id: row.correct for row in correct_rows}
    else:
        correct_map = {}

    lessons = [
        LessonOut(
            id=lesson.id,
            title=lesson.title,
            difficulty_level=lesson.difficulty_level,
            exercise_count=exercise_count,
            completed=(
                exercise_count > 0
                and correct_map.get(lesson.id, 0) >= max(3, round(exercise_count * 0.6))
            ),
        )
        for lesson, exercise_count in rows
    ]
    return LessonListOut(
        topic_id=topic.id,
        topic_title=topic.title,
        topic_description=topic.description,
        lessons=lessons,
    )
