import math
import random
import uuid
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import case, func
from sqlalchemy.orm import Session

from app.constants.cefr import next_cefr_level
from app.database import get_db
from app.dependencies.auth import get_current_user, get_optional_user
from app.models.attempt import Attempt
from app.models.exercise import Exercise
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import CEFRLevel, NativeLanguage, User
from app.schemas.topics import (
    LessonCompleteOut,
    LessonListOut,
    LessonOut,
    TopicListOut,
    TopicOut,
)
from app.services.scoring import award_lesson, award_level_up
from app.api.v1._slug import (
    find_topic_by_slug,
    find_lesson_by_slug,
    lesson_display_slug,
)
from app.schemas.exercise import ExerciseListOut, exercise_to_out
from app.api.v1.exercises import _bulk_translation_maps

_LESSON_BATCH_SIZE = 10

_TRANSLATION_LEVELS = {CEFRLevel.A1, CEFRLevel.A2}


def _topic_description(topic: Topic, user: Optional[User]) -> Optional[str]:
    """Return the description in the user's native language for A1/A2 users."""
    effective_lang = user.native_language or NativeLanguage.ES if user else None
    if user and user.level in _TRANSLATION_LEVELS and effective_lang is not None:
        if effective_lang == NativeLanguage.ES and topic.description_es:
            return topic.description_es
    return topic.description


router = APIRouter(prefix="/api/v1/topics", tags=["topics"])


def _topics_for_level(
    db: Session, level: Optional[CEFRLevel], user: Optional[User] = None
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

    # Build a completion map per topic for the current user.
    completed_topic_ids: set[uuid.UUID] = set()
    total_map: dict[uuid.UUID, int] = {}
    correct_map: dict[uuid.UUID, int] = {}
    if user and rows:
        topic_ids = [topic.id for topic, _ in rows]
        # Per-topic totals (for progress bar).
        total_rows = (
            db.query(
                Lesson.topic_id,
                func.count(Exercise.id).label("total"),
            )
            .join(Exercise, Exercise.lesson_id == Lesson.id)
            .filter(Lesson.topic_id.in_(topic_ids))
            .group_by(Lesson.topic_id)
            .all()
        )
        correct_rows = (
            db.query(
                Lesson.topic_id,
                func.count(func.distinct(Attempt.exercise_id)).label("correct"),
            )
            .join(Exercise, Exercise.lesson_id == Lesson.id)
            .join(Attempt, Attempt.exercise_id == Exercise.id)
            .filter(
                Attempt.user_id == user.id,
                Attempt.is_correct.is_(True),
                Lesson.topic_id.in_(topic_ids),
            )
            .group_by(Lesson.topic_id)
            .all()
        )
        total_map = {r.topic_id: r.total for r in total_rows}
        correct_map = {r.topic_id: r.correct for r in correct_rows}

        # Per-lesson totals and correct counts (for topic completion check).
        lesson_total_rows = (
            db.query(
                Lesson.id,
                Lesson.topic_id,
                func.count(Exercise.id).label("total"),
            )
            .join(Exercise, Exercise.lesson_id == Lesson.id)
            .filter(Lesson.topic_id.in_(topic_ids))
            .group_by(Lesson.id, Lesson.topic_id)
            .all()
        )
        lesson_correct_rows = (
            db.query(
                Lesson.id,
                Lesson.topic_id,
                func.count(func.distinct(Attempt.exercise_id)).label("correct"),
            )
            .join(Exercise, Exercise.lesson_id == Lesson.id)
            .join(Attempt, Attempt.exercise_id == Exercise.id)
            .filter(
                Attempt.user_id == user.id,
                Attempt.is_correct.is_(True),
                Lesson.topic_id.in_(topic_ids),
            )
            .group_by(Lesson.id, Lesson.topic_id)
            .all()
        )
        lesson_total_map: dict[uuid.UUID, int] = {
            r.id: r.total for r in lesson_total_rows
        }
        lesson_correct_map: dict[uuid.UUID, int] = {
            r.id: r.correct for r in lesson_correct_rows
        }
        # Group lesson IDs by topic.
        topic_lesson_ids: dict[uuid.UUID, list[uuid.UUID]] = {}
        for r in lesson_total_rows:
            topic_lesson_ids.setdefault(r.topic_id, []).append(r.id)

        for topic, _ in rows:
            lesson_ids = topic_lesson_ids.get(topic.id, [])
            non_empty = [lid for lid in lesson_ids if lesson_total_map.get(lid, 0) > 0]
            if non_empty and all(
                lesson_correct_map.get(lid, 0)
                >= max(1, math.ceil(lesson_total_map[lid] * 0.6))
                for lid in non_empty
            ):
                completed_topic_ids.add(topic.id)

    return [
        TopicOut(
            id=topic.id,
            title=topic.title,
            slug=topic.slug,
            description=topic.description,
            description_es=topic.description_es,
            order_index=topic.order_index,
            lesson_count=lesson_count,
            level=topic.level.value if topic.level else None,
            completed=topic.id in completed_topic_ids,
            total_exercises=total_map.get(topic.id, 0),
            completed_exercises=correct_map.get(topic.id, 0),
            is_premium=topic.is_premium,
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

    topics = _topics_for_level(db, current_level, current_user)
    upcoming = _topics_for_level(db, upcoming_level, current_user)

    subscription_status = (
        current_user.subscription_status.value if current_user else "free"
    )
    user_level = (
        current_user.level.value if current_user and current_user.level else None
    )
    return TopicListOut(
        topics=topics,
        upcoming_topics=upcoming,
        user_subscription_status=subscription_status,
        user_level=user_level,
    )


@router.get("/{topic_slug}/lessons", response_model=LessonListOut)
def list_lessons(
    topic_slug: str,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> LessonListOut:
    topic = find_topic_by_slug(topic_slug, db)
    if topic is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found"
        )

    if topic.is_premium:
        from app.models.user import SubscriptionStatus

        is_paid = current_user is not None and current_user.subscription_status in (
            SubscriptionStatus.PAID,
            SubscriptionStatus.TRIAL,
        )
        if not is_paid:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Premium subscription required",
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
        attempt_rows = (
            db.query(
                Exercise.lesson_id,
                func.count(func.distinct(Attempt.exercise_id)).label("attempted"),
                func.count(
                    func.distinct(
                        case((Attempt.is_correct.is_(True), Attempt.exercise_id))
                    )
                ).label("correct"),
            )
            .join(Attempt, Attempt.exercise_id == Exercise.id)
            .filter(
                Attempt.user_id == current_user.id,
                Exercise.lesson_id.in_(lesson_ids),
            )
            .group_by(Exercise.lesson_id)
            .all()
        )
        correct_map = {row.lesson_id: row.correct for row in attempt_rows}
        attempted_map = {row.lesson_id: row.attempted for row in attempt_rows}
    else:
        correct_map = {}
        attempted_map = {}

    lessons = [
        LessonOut(
            id=lesson.id,
            title=lesson.title,
            slug=lesson_display_slug(lesson.slug, topic.slug),
            difficulty_level=lesson.difficulty_level,
            exercise_count=exercise_count,
            exercises_attempted=attempted_map.get(lesson.id, 0),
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


def _is_level_complete(user: User, db: Session) -> bool:
    """Return True when the user has completed all non-empty topics at their level."""
    if user.level is None:
        return False
    topics = db.query(Topic).filter(Topic.level == user.level).all()
    if not topics:
        return False
    topic_ids = [t.id for t in topics]

    total_rows = (
        db.query(Lesson.topic_id, func.count(Exercise.id).label("total"))
        .join(Exercise, Exercise.lesson_id == Lesson.id)
        .filter(Lesson.topic_id.in_(topic_ids))
        .group_by(Lesson.topic_id)
        .all()
    )
    total_map = {r.topic_id: r.total for r in total_rows}

    correct_rows = (
        db.query(
            Lesson.topic_id,
            func.count(func.distinct(Attempt.exercise_id)).label("correct"),
        )
        .join(Exercise, Exercise.lesson_id == Lesson.id)
        .join(Attempt, Attempt.exercise_id == Exercise.id)
        .filter(
            Attempt.user_id == user.id,
            Attempt.is_correct.is_(True),
            Lesson.topic_id.in_(topic_ids),
        )
        .group_by(Lesson.topic_id)
        .all()
    )
    correct_map = {r.topic_id: r.correct for r in correct_rows}

    for topic in topics:
        total = total_map.get(topic.id, 0)
        if total == 0:
            continue  # skip topics with no exercises yet
        correct = correct_map.get(topic.id, 0)
        if correct < math.ceil(total * 0.6):
            return False
    return True


@router.get(
    "/{topic_slug}/lessons/{lesson_slug}/exercises",
    response_model=ExerciseListOut,
)
def list_lesson_exercises(
    topic_slug: str,
    lesson_slug: str,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> ExerciseListOut:
    """Return exercises for a specific lesson (accepts display slugs)."""
    topic = find_topic_by_slug(topic_slug, db)
    if topic is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found"
        )
    lesson = find_lesson_by_slug(lesson_slug, topic, db)
    if lesson is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Lesson not found"
        )

    from app.models.attempt import Attempt as AttemptModel

    stmt = (
        db.query(Exercise)
        .filter(Exercise.lesson_id == lesson.id)
        .order_by(Exercise.order_index)
    )
    all_exercises = list(stmt.all())
    total = len(all_exercises)

    exercises_attempted = 0
    lesson_complete = False
    selected: list[Exercise]
    if current_user and all_exercises:
        attempted_ids = {
            row.exercise_id
            for row in db.query(AttemptModel.exercise_id)
            .filter(
                AttemptModel.user_id == current_user.id,
                AttemptModel.exercise_id.in_([e.id for e in all_exercises]),
            )
            .distinct()
            .all()
        }
        exercises_attempted = len(attempted_ids)
        unattempted = [e for e in all_exercises if e.id not in attempted_ids]
        if not unattempted:
            # Whole lesson done; offer a random subset for practice mode.
            lesson_complete = True
            selected = random.sample(all_exercises, min(_LESSON_BATCH_SIZE, total))
        else:
            selected = unattempted[:_LESSON_BATCH_SIZE]
    else:
        selected = all_exercises[:_LESSON_BATCH_SIZE]

    # Determine translation language based on user level
    from app.models.translation import TranslationLanguage

    lang = TranslationLanguage.ES
    trans_maps = _bulk_translation_maps([e.id for e in selected], lang, db)

    level_val = topic.level.value if topic.level else None
    return ExerciseListOut(
        exercises=[exercise_to_out(e, trans_maps.get(e.id)) for e in selected],
        total=total,
        exercises_attempted=exercises_attempted,
        lesson_complete=lesson_complete,
        language=lang.value,
        level=level_val,
    )


@router.post(
    "/{topic_slug}/lessons/{lesson_slug}/complete", response_model=LessonCompleteOut
)
def complete_lesson(
    topic_slug: str,
    lesson_slug: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> LessonCompleteOut:
    topic = find_topic_by_slug(topic_slug, db)
    if topic is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found"
        )
    lesson = find_lesson_by_slug(lesson_slug, topic, db)
    if lesson is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Lesson not found"
        )
    award_lesson(current_user, db)

    leveled_up = False
    new_level: Optional[str] = None
    if current_user.level is not None and _is_level_complete(current_user, db):
        next_level = next_cefr_level(current_user.level)
        if next_level is not None:
            current_user.level = next_level
            award_level_up(current_user, db)
            leveled_up = True
            new_level = next_level.value

    db.commit()
    return LessonCompleteOut(leveled_up=leveled_up, new_level=new_level)
