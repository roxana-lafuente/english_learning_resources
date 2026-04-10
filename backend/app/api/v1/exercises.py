import uuid
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.constants.cefr import target_exercise_difficulty
from app.database import get_db
from app.dependencies.auth import get_current_user, get_optional_user
from app.models.attempt import Attempt
from app.models.exercise import Exercise
from app.models.user import User
from app.schemas.exercise import (
    ExerciseListOut,
    ExerciseOut,
    SubmitAnswerIn,
    SubmitAnswerOut,
    exercise_to_out,
)
from app.services.exercise import validate_answer

router = APIRouter(prefix="/api/v1", tags=["exercises"])


def _reject_if_level_mismatch(exercise: Exercise, user: User) -> None:
    target = target_exercise_difficulty(user)
    if target is not None and exercise.difficulty_level != target:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This exercise is not available for your CEFR level",
        )


@router.get(
    "/lessons/{lesson_id}/exercises",
    response_model=ExerciseListOut,
    summary="List exercises for a lesson",
)
def list_exercises(
    lesson_id: uuid.UUID,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> ExerciseListOut:
    stmt = select(Exercise).where(Exercise.lesson_id == lesson_id)
    target = target_exercise_difficulty(current_user)
    if target is not None:
        stmt = stmt.where(Exercise.difficulty_level == target)
    stmt = stmt.order_by(Exercise.difficulty_level)
    exercises = db.execute(stmt).scalars().all()

    return ExerciseListOut(
        exercises=[exercise_to_out(e) for e in exercises],
        total=len(exercises),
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
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Exercise not found")
    if current_user is not None:
        _reject_if_level_mismatch(exercise, current_user)
    return exercise_to_out(exercise)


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
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Exercise not found")

    _reject_if_level_mismatch(exercise, current_user)

    is_correct = validate_answer(body.user_answer, exercise)

    attempt = Attempt(
        user_id=current_user.id,
        exercise_id=exercise_id,
        user_answer=body.user_answer,
        is_correct=is_correct,
    )
    db.add(attempt)
    db.commit()

    return SubmitAnswerOut(
        is_correct=is_correct,
        correct_answer=exercise.correct_answer,
        explanation=exercise.explanation,
        hint=exercise.hint if not is_correct else None,
    )
