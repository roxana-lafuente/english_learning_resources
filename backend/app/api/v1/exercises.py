import random
import uuid
from datetime import datetime, timedelta, timezone
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user, get_optional_user
from app.models.activity import PracticeEvent
from app.models.attempt import Attempt
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.referral import Referral
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.translation import Translation, TranslationLanguage
from app.models.user import CEFRLevel, NativeLanguage, SubscriptionStatus, User
from app.schemas.exercise import (
    ExerciseListOut,
    ExerciseOut,
    SubmitAnswerIn,
    SubmitAnswerOut,
    exercise_to_out,
)
from app.services.exercise import multiple_choice_correct_text, validate_answer
from app.services.scoring import award_exercise

REFERRAL_REWARD_DAYS = 7


def _extend_trial(user_id: uuid.UUID, db: Session, now: datetime) -> bool:
    """Extend a user's TRIAL subscription by REFERRAL_REWARD_DAYS. Returns True if extended."""
    trial_sub = (
        db.query(Subscription)
        .filter(
            Subscription.user_id == user_id,
            Subscription.status == SubscriptionStatusEnum.TRIAL,
        )
        .order_by(Subscription.start_date.desc())  # type: ignore[arg-type]
        .first()
    )
    if trial_sub is None:
        return False
    base = max(trial_sub.end_date, now) if trial_sub.end_date else now
    trial_sub.end_date = base + timedelta(days=REFERRAL_REWARD_DAYS)
    owner = db.query(User).filter(User.id == user_id).first()
    if owner and owner.subscription_status == SubscriptionStatus.FREE:
        owner.subscription_status = SubscriptionStatus.TRIAL
    return True


def _maybe_reward_referral(user: User, db: Session) -> None:
    """On a user's first exercise submission, reward the referrer with +7 trial days.

    The referred user already received their +7 days at signup.
    """
    referral = (
        db.query(Referral)
        .filter(Referral.referred_id == user.id, Referral.rewarded_at.is_(None))
        .first()
    )
    if referral is None:
        return

    now = datetime.now(timezone.utc)

    referrer_extended = _extend_trial(referral.referrer_id, db, now)
    if not referrer_extended:
        return

    referral.rewarded_at = now


BATCH_SIZE = 10

router = APIRouter(prefix="/api/v1", tags=["exercises"])

_LANG_MAP: dict[NativeLanguage, TranslationLanguage] = {
    NativeLanguage.ES: TranslationLanguage.ES,
}

_TRANSLATION_LEVELS = {CEFRLevel.A1, CEFRLevel.A2}


def _translation_map(
    exercise_id: uuid.UUID,
    lang: TranslationLanguage,
    db: Session,
) -> dict[str, str]:
    """Return {field: translated_text} for one exercise in the given language."""
    rows = (
        db.execute(
            select(Translation).where(
                Translation.exercise_id == exercise_id,
                Translation.language == lang,
            )
        )
        .scalars()
        .all()
    )
    return {row.field.value: row.translated_text for row in rows}


def _bulk_translation_maps(
    exercise_ids: list[uuid.UUID],
    lang: TranslationLanguage,
    db: Session,
) -> dict[uuid.UUID, dict[str, str]]:
    """Return {exercise_id: {field: translated_text}} for a batch of exercises."""
    if not exercise_ids:
        return {}
    rows = (
        db.execute(
            select(Translation).where(
                Translation.exercise_id.in_(exercise_ids),
                Translation.language == lang,
            )
        )
        .scalars()
        .all()
    )
    result: dict[uuid.UUID, dict[str, str]] = {}
    for row in rows:
        result.setdefault(row.exercise_id, {})[row.field.value] = row.translated_text
    return result


@router.get(
    "/lessons/{lesson_slug}/exercises",
    response_model=ExerciseListOut,
    summary="List exercises for a lesson",
)
def list_exercises(
    lesson_slug: str,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> ExerciseListOut:
    lesson = db.query(Lesson).filter(Lesson.slug == lesson_slug).first()
    if lesson is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Lesson not found"
        )

    stmt = (
        select(Exercise)
        .where(Exercise.lesson_id == lesson.id)
        .order_by(Exercise.order_index)
    )
    all_exercises = list(db.execute(stmt).scalars().all())
    total = len(all_exercises)

    exercises_attempted = 0
    lesson_complete = False

    if current_user and all_exercises:
        attempted_ids: set[uuid.UUID] = set(
            db.execute(
                select(Attempt.exercise_id)
                .where(
                    Attempt.user_id == current_user.id,
                    Attempt.exercise_id.in_([e.id for e in all_exercises]),
                )
                .distinct()
            )
            .scalars()
            .all()
        )
        exercises_attempted = len(attempted_ids)
        unattempted = [e for e in all_exercises if e.id not in attempted_ids]

        if not unattempted:
            lesson_complete = True
            selected = random.sample(all_exercises, min(BATCH_SIZE, total))
        else:
            selected = unattempted[:BATCH_SIZE]
    else:
        selected = all_exercises[:BATCH_SIZE]

    topic_level = lesson.topic.level
    lang = (
        _LANG_MAP.get(current_user.native_language)
        if current_user and current_user.native_language
        else None
    )
    use_translations = lang is not None
    trans_maps = (
        _bulk_translation_maps([e.id for e in selected], lang, db)
        if use_translations and lang is not None
        else {}
    )

    return ExerciseListOut(
        exercises=[exercise_to_out(e, trans_maps.get(e.id)) for e in selected],
        total=total,
        exercises_attempted=exercises_attempted,
        lesson_complete=lesson_complete,
        language=lang.value if use_translations and lang else None,
        level=topic_level.value if topic_level else None,
    )


@router.get(
    "/exercises/{exercise_id}",
    response_model=ExerciseOut,
    summary="Get a single exercise",
)
def get_exercise(
    exercise_id: uuid.UUID,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> ExerciseOut:
    exercise = db.get(Exercise, exercise_id)
    if not exercise:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Exercise not found"
        )

    lang = (
        _LANG_MAP.get(current_user.native_language)
        if current_user and current_user.native_language
        else None
    )
    t_map = _translation_map(exercise_id, lang, db) if lang else None
    return exercise_to_out(exercise, t_map)


@router.post(
    "/exercises/{exercise_id}/submit",
    response_model=SubmitAnswerOut,
    summary="Submit an answer and get feedback",
    status_code=status.HTTP_200_OK,
)
def submit_answer(
    exercise_id: uuid.UUID,
    body: SubmitAnswerIn,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> SubmitAnswerOut:
    exercise = db.get(Exercise, exercise_id)
    if not exercise:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Exercise not found"
        )

    is_correct = validate_answer(body.user_answer, exercise)

    is_first_attempt = (
        db.query(Attempt).filter(Attempt.user_id == current_user.id).count() == 0
    )
    now = datetime.now(timezone.utc)
    attempt = Attempt(
        user_id=current_user.id,
        exercise_id=exercise_id,
        user_answer=body.user_answer,
        is_correct=is_correct,
        attempted_at=now,
    )
    db.add(attempt)
    db.add(PracticeEvent(user_id=current_user.id, practiced_at=now))
    if is_first_attempt:
        _maybe_reward_referral(current_user, db)
    award_exercise(current_user, db)
    db.commit()

    lang = (
        _LANG_MAP.get(current_user.native_language)
        if current_user and current_user.native_language
        else None
    )
    explanation = exercise.explanation
    if lang:
        t_map = _translation_map(exercise_id, lang, db)
        explanation = t_map.get("explanation") or explanation

    correct_answer = (
        multiple_choice_correct_text(exercise)
        if exercise.type == ExerciseType.MULTIPLE_CHOICE
        else exercise.correct_answer
    )

    return SubmitAnswerOut(
        is_correct=is_correct,
        correct_answer=correct_answer,
        explanation=explanation,
        hint=exercise.hint if not is_correct else None,
    )
