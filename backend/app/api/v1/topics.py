import math
import uuid
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.constants.cefr import next_cefr_level
from app.database import get_db
from app.dependencies.auth import get_current_user, get_optional_user
from app.models.attempt import Attempt
from app.models.exercise import Exercise
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import CEFRLevel, User
from app.schemas.topics import LessonListOut, LessonOut, TopicListOut, TopicOut
from app.services.scoring import award_lesson

router = APIRouter(prefix="/api/v1/topics", tags=["topics"])


def _topics_for_level(
    db: Session, level: Optional[CEFRLevel]
) -> list[TopicOut]:
    q = (
        db.query(Topic, func.count(Lesson.id).label("lesson_count"))
        .outerjoin(Lesson, Lesson.topic_id == Topic.id)
        .group_by(Topic.id)
        .order_by(Topic.order_index)
    )
    if level is not None:
        q = q.filter(Topic.level == level)
    rows = q.all()
    return [
        TopicOut(
            id=topic.id,
            title=topic.title,
            slug=topic.slug,
            description=topic.description,
            order_index=topic.order_index,
            lesson_count=lesson_count,
            level=topic.level.value if topic.level else None,
        )
        for topic, lesson_count in rows
    ]


@router.get("", response_model=TopicListOut)
def list_topics(
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> TopicListOut:
    current_level = current_user.level if current_user else None
    upcoming_level = next_cefr_level(current_level) if current_level else None

    topics = _topics_for_level(db, current_level)
    upcoming = _topics_for_level(db, upcoming_level)

    return TopicListOut(topics=topics, upcoming_topics=upcoming)


@router.get("/{topic_slug}/lessons", response_model=LessonListOut)
def list_lessons(
    topic_slug: str,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> LessonListOut:
    topic = db.query(Topic).filter(Topic.slug == topic_slug).first()
    if topic is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found"
        )

    rows = (
        db.query(Lesson, func.count(Exercise.id).label("exercise_count"))
        .outerjoin(Exercise, Lesson.id == Exercise.lesson_id)
        .filter(Lesson.topic_id == topic.id)
        .group_by(Lesson.id)
        .order_by(Lesson.difficulty_level)
        .all()
    )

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
            slug=lesson.slug,
            difficulty_level=lesson.difficulty_level,
            exercise_count=exercise_count,
            completed=(
                exercise_count > 0
                and correct_map.get(lesson.id, 0)
                >= max(1, math.ceil(exercise_count * 0.6))
            ),
        )
        for lesson, exercise_count in rows
    ]
    return LessonListOut(
        topic_id=topic.id,
        topic_slug=topic.slug,
        topic_title=topic.title,
        topic_description=topic.description,
        lessons=lessons,
    )


@router.post("/{topic_slug}/lessons/{lesson_slug}/complete", status_code=204)
def complete_lesson(
    topic_slug: str,
    lesson_slug: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> None:
    lesson = db.query(Lesson).filter(Lesson.slug == lesson_slug).first()
    if lesson is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Lesson not found"
        )
    award_lesson(current_user, db)
    db.commit()
