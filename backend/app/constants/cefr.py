"""CEFR level helpers."""

from typing import Optional

from app.models.user import CEFRLevel

CEFR_ORDER: list[CEFRLevel] = [
    CEFRLevel.A1,
    CEFRLevel.A2,
    CEFRLevel.B1,
    CEFRLevel.B2,
    CEFRLevel.C1,
    CEFRLevel.C2,
]


def next_cefr_level(level: CEFRLevel) -> Optional[CEFRLevel]:
    """Return the CEFR level that follows *level*, or None if at the top.

    C1+ is a terminal placement test result above B2 and has no next level.
    """
    if level == CEFRLevel.C1_PLUS:
        return None
    idx = CEFR_ORDER.index(level)
    if idx + 1 < len(CEFR_ORDER):
        return CEFR_ORDER[idx + 1]
    return None
