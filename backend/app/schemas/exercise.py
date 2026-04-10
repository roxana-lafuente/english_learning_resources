"""
Pydantic schemas for the exercise system.

correct_answer is intentionally excluded from ExerciseOut so the client
never receives the answer before submitting.
"""

import uuid
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, ConfigDict

from app.constants.cefr import difficulty_to_cefr_str
from app.models.exercise import Exercise, ExerciseType


# ---------------------------------------------------------------------------
# Exercise read schemas
# ---------------------------------------------------------------------------


class ExerciseOut(BaseModel):
    """Returned when listing or fetching an exercise. Never includes correct_answer."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    lesson_id: uuid.UUID
    type: ExerciseType
    question: str
    content: Optional[str] = None
    options: Optional[Dict[str, Any]] = None
    hint: Optional[str] = None
    cefr_level: str


def exercise_to_out(exercise: Exercise) -> ExerciseOut:
    """Build API shape; CEFR string is derived from stored difficulty (1–6)."""
    return ExerciseOut(
        id=exercise.id,
        lesson_id=exercise.lesson_id,
        type=exercise.type,
        question=exercise.question,
        content=exercise.content,
        options=exercise.options,
        hint=exercise.hint,
        cefr_level=difficulty_to_cefr_str(exercise.difficulty_level),
    )


class ExerciseListOut(BaseModel):
    exercises: List[ExerciseOut]
    total: int


# ---------------------------------------------------------------------------
# Submit answer
# ---------------------------------------------------------------------------


class SubmitAnswerIn(BaseModel):
    """
    user_answer semantics by exercise type:

    - fill_gap          : plain string, e.g. "running"
    - multiple_choice   : single option key, e.g. "b"
    - reading           : comma-separated option keys, e.g. "a,c"
    - listen_and_type   : verbatim transcription string
    - reorder_words     : space-separated sentence, e.g. "I am going to the store"
    - odd_one_out       : the word/phrase the user thinks is the odd one, e.g. "cat"
    """

    user_answer: str


class SubmitAnswerOut(BaseModel):
    """Feedback returned after submitting an answer."""

    is_correct: bool
    correct_answer: str
    explanation: Optional[str] = None
    hint: Optional[str] = None
