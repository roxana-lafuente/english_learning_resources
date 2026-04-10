"""
Pydantic schemas for the exercise system.

correct_answer is intentionally excluded from ExerciseOut so the client
never receives the answer before submitting.
"""

import uuid
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, ConfigDict

from app.models.exercise import ExerciseType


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
    difficulty_level: int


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
    - multiple_choice   : option key, e.g. "b"
    - reading           : plain string answer to comprehension question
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
