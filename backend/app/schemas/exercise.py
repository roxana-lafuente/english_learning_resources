"""
Pydantic schemas for the exercise system.

correct_answer is intentionally excluded from ExerciseOut so the client
never receives the answer before submitting.
"""

import uuid
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, ConfigDict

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
    audio_url: Optional[str] = None
    options: Optional[Any] = None
    hint: Optional[str] = None
    # Translated options for the user's native language (vocabulary/theory only)
    translation: Optional[Dict[str, Any]] = None


def exercise_to_out(
    exercise: Exercise,
    translation_map: Optional[Dict[str, str]] = None,
) -> ExerciseOut:
    """Build API shape from an Exercise ORM object.

    translation_map: maps TranslationField value -> translated_text for the
    user's native language, pre-loaded by the caller.
    """
    import json
    import random

    translation: Optional[Dict[str, Any]] = None
    if translation_map:
        translation = {}
        for field, text in translation_map.items():
            if field == "options":
                try:
                    translation.update(json.loads(text))
                except (ValueError, TypeError):
                    pass
            else:
                translation[field] = text

    options = exercise.options
    if (
        exercise.type in ("reorder_words", "listen_and_reorder")
        and isinstance(options, dict)
        and isinstance(options.get("words"), list)
    ):
        words = list(options["words"])
        random.shuffle(words)
        options = {**options, "words": words}

    return ExerciseOut(
        id=exercise.id,
        lesson_id=exercise.lesson_id,
        type=exercise.type,
        question=exercise.question,
        content=exercise.content,
        audio_url=exercise.audio_url,
        options=options,
        hint=exercise.hint,
        translation=translation or None,
    )


class ExerciseListOut(BaseModel):
    exercises: List[ExerciseOut]
    total: int  # total exercises in the lesson (not just this batch)
    exercises_attempted: int = 0  # unique exercises this user has attempted
    lesson_complete: bool = False  # True when all exercises have been attempted once
    language: Optional[str] = (
        None  # native language code used for translations, e.g. "es", "it"
    )
    level: Optional[str] = None  # CEFR level of the topic, e.g. "A1", "B2"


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
    - theory            : acknowledgement string, e.g. "understood" (always correct)
    - vocabulary        : acknowledgement string, e.g. "understood" (always correct)
    - write_opposite    : the opposite word/phrase, e.g. "goodbye" (any accepted variant)
    - write_synonym     : a synonym of the given word, e.g. "hello" (any accepted variant)
    - listen_and_repeat    : speech-to-text transcription of the spoken phrase (read-only on the client)
    - listen_and_fill_gap  : the missing word heard in the audio, e.g. "morning"
    - listen_and_reorder   : space-separated sentence reordered from the audio, e.g. "good morning"
    - read_aloud           : speech-to-text transcription of the displayed sentence (read-only on the client)
    - error_correction          : the corrected version of the displayed sentence, e.g. "She says hello."
    - sentence_transformation   : the sentence rewritten according to the given cue, e.g. "She is a software engineer."
    """

    user_answer: str


class SubmitAnswerOut(BaseModel):
    """Feedback returned after submitting an answer."""

    is_correct: bool
    correct_answer: Optional[str] = None
    explanation: Optional[str] = None
    hint: Optional[str] = None
