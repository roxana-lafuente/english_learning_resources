import uuid
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user, get_optional_user
from app.models.attempt import Attempt
from app.models.exercise import Exercise
from app.models.lesson import Lesson
from app.models.translation import Translation, TranslationLanguage
from app.models.user import CEFRLevel, NativeLanguage, User
from app.schemas.exercise import (
    ExerciseListOut,
    ExerciseOut,
    SubmitAnswerIn,
    SubmitAnswerOut,
    exercise_to_out,
)
from app.services.exercise import validate_answer
from app.services.scoring import award_exercise

router = APIRouter(prefix="/api/v1", tags=["exercises"])

_LANG_MAP: dict[NativeLanguage, TranslationLanguage] = {
    NativeLanguage.ES: TranslationLanguage.ES,
    NativeLanguage.IT: TranslationLanguage.IT,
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

    stmt = select(Exercise).where(Exercise.lesson_id == lesson.id)
    exercises = db.execute(stmt).scalars().all()

    topic_level = lesson.topic.level

    lang = (
        _LANG_MAP.get(current_user.native_language)
        if current_user and current_user.native_language
        else None
    )
    use_translations = lang is not None and topic_level in _TRANSLATION_LEVELS
    trans_maps = (
        _bulk_translation_maps([e.id for e in exercises], lang, db)
        if use_translations and lang is not None
        else {}
    )

    return ExerciseListOut(
        exercises=[exercise_to_out(e, trans_maps.get(e.id)) for e in exercises],
        total=len(exercises),
        language=lang.value if use_translations and lang else None,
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

    attempt = Attempt(
        user_id=current_user.id,
        exercise_id=exercise_id,
        user_answer=body.user_answer,
        is_correct=is_correct,
    )
    db.add(attempt)
    award_exercise(current_user, db)
    db.commit()

    return SubmitAnswerOut(
        is_correct=is_correct,
        correct_answer=exercise.correct_answer,
        explanation=exercise.explanation,
        hint=exercise.hint if not is_correct else None,
    )
