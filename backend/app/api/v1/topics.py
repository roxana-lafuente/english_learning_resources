import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.exercise import Exercise
from app.models.lesson import Lesson
from app.models.topic import Topic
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
    topic_id: uuid.UUID, db: Session = Depends(get_db)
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
    lessons = [
        LessonOut(
            id=lesson.id,
            title=lesson.title,
            difficulty_level=lesson.difficulty_level,
            exercise_count=exercise_count,
        )
        for lesson, exercise_count in rows
    ]
    return LessonListOut(
        topic_id=topic.id,
        topic_title=topic.title,
        topic_description=topic.description,
        lessons=lessons,
    )
