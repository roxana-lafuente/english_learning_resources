"""Level test endpoints.

Public: GET exercises for a given CEFR level.
Optional auth: POST result — saves the detected level to the user's account,
bypassing the subscription check (placement tests should always be allowed).
"""

from typing import Any, Dict, Optional

from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, field_validator
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_optional_user
from app.models.level_test_exercise import EnglishLevelTestExercise
from app.models.user import CEFRLevel, User
from app.services.scoring import award_level_test_answers

router = APIRouter(prefix="/api/v1/level-test", tags=["level-test"])


class LevelTestExerciseOut(BaseModel):
    id: str
    level: str
    order_index: float
    type: str
    question: str
    content: Optional[str]
    correct_answer: Optional[str]
    options: Optional[Dict[str, Any]]
    explanation: Optional[str]
    translations: Optional[Dict[str, Any]]


class LevelTestExercisesOut(BaseModel):
    exercises: list[LevelTestExerciseOut]


class LevelTestResultIn(BaseModel):
    level: CEFRLevel
    correct_per_level: dict[CEFRLevel, int] = {}

    @field_validator("correct_per_level")
    @classmethod
    def counts_non_negative(cls, v: dict[CEFRLevel, int]) -> dict[CEFRLevel, int]:
        for lvl, cnt in v.items():
            if cnt < 0:
                raise ValueError(f"Count for {lvl} must be non-negative")
        return v


@router.get("/exercises/{level}", response_model=LevelTestExercisesOut)
def get_level_exercises(
    level: CEFRLevel,
    db: Session = Depends(get_db),
) -> LevelTestExercisesOut:
    rows = (
        db.execute(
            select(EnglishLevelTestExercise)
            .where(EnglishLevelTestExercise.level == level)
            .order_by(EnglishLevelTestExercise.order_index)
        )
        .scalars()
        .all()
    )
    return LevelTestExercisesOut(
        exercises=[
            LevelTestExerciseOut(
                id=str(e.id),
                level=e.level.value if hasattr(e.level, "value") else e.level,
                order_index=e.order_index,
                type=e.type.value if hasattr(e.type, "value") else e.type,
                question=e.question,
                content=e.content,
                correct_answer=e.correct_answer,
                options=e.options,
                explanation=e.explanation,
                translations=e.translations,
            )
            for e in rows
        ]
    )


@router.post("/result", status_code=status.HTTP_204_NO_CONTENT)
def save_level_test_result(
    body: LevelTestResultIn,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user),
) -> None:
    """Save the placement test result. No subscription check — always allowed."""
    if current_user is None:
        return
    current_user.level = body.level
    if body.correct_per_level:
        award_level_test_answers(current_user, body.correct_per_level, db)
    db.commit()
