import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.attempt import Attempt
from app.models.exercise import Exercise
from app.schemas.exercise import ExerciseListOut, ExerciseOut, SubmitAnswerIn, SubmitAnswerOut
from app.services.exercise import validate_answer

router = APIRouter(prefix="/api/v1", tags=["exercises"])


@router.get(
    "/lessons/{lesson_id}/exercises",
    response_model=ExerciseListOut,
    summary="List exercises for a lesson",
)
def list_exercises(lesson_id: uuid.UUID, db: Session = Depends(get_db)) -> ExerciseListOut:
    exercises = db.execute(
        select(Exercise)
        .where(Exercise.lesson_id == lesson_id)
        .order_by(Exercise.difficulty_level)
    ).scalars().all()

    return ExerciseListOut(
        exercises=[ExerciseOut.model_validate(e) for e in exercises],
        total=len(exercises),
    )


@router.get(
    "/exercises/{exercise_id}",
    response_model=ExerciseOut,
    summary="Get a single exercise",
)
def get_exercise(exercise_id: uuid.UUID, db: Session = Depends(get_db)) -> ExerciseOut:
    exercise = db.get(Exercise, exercise_id)
    if not exercise:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Exercise not found")
    return ExerciseOut.model_validate(exercise)


@router.post(
    "/exercises/{exercise_id}/submit",
    response_model=SubmitAnswerOut,
    summary="Submit an answer and get feedback",
    status_code=status.HTTP_200_OK,
)
def submit_answer(
    exercise_id: uuid.UUID,
    body: SubmitAnswerIn,
    # TODO: replace with real auth dependency once auth is implemented
    user_id: uuid.UUID = uuid.UUID("00000000-0000-0000-0000-000000000001"),
    db: Session = Depends(get_db),
) -> SubmitAnswerOut:
    exercise = db.get(Exercise, exercise_id)
    if not exercise:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Exercise not found")

    is_correct = validate_answer(body.user_answer, exercise)

    attempt = Attempt(
        user_id=user_id,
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
