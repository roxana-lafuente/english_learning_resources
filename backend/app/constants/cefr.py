"""CEFR level ↔ exercise difficulty (see seed: a1…c2 stored as integers 1–6)."""

from typing import Optional

from app.models.user import CEFRLevel, User

CEFR_TO_EXERCISE_DIFFICULTY: dict[CEFRLevel, int] = {
    CEFRLevel.A1: 1,
    CEFRLevel.A2: 2,
    CEFRLevel.B1: 3,
    CEFRLevel.B2: 4,
    CEFRLevel.C1: 5,
    CEFRLevel.C2: 6,
}

# Inverse: DB column `exercises.difficulty_level` (1–6) ↔ CEFR band
EXERCISE_DIFFICULTY_TO_CEFR: dict[int, CEFRLevel] = {
    v: k for k, v in CEFR_TO_EXERCISE_DIFFICULTY.items()
}


def difficulty_to_cefr_str(difficulty: int) -> str:
    """Map stored exercise difficulty (1–6) to API string 'A1'…'C2'."""
    return EXERCISE_DIFFICULTY_TO_CEFR[difficulty].value


def target_exercise_difficulty(user: Optional[User]) -> Optional[int]:
    """When set, exercises are restricted to this stored difficulty (1–6)."""
    if user is None or user.level is None:
        return None
    return CEFR_TO_EXERCISE_DIFFICULTY[user.level]
