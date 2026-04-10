"""Unit tests for CEFR ↔ exercise difficulty mapping."""

from types import SimpleNamespace

from app.constants.cefr import (
    CEFR_TO_EXERCISE_DIFFICULTY,
    difficulty_to_cefr_str,
    target_exercise_difficulty,
)
from app.models.user import CEFRLevel


def test_maps_all_six_levels():
    assert CEFR_TO_EXERCISE_DIFFICULTY[CEFRLevel.A1] == 1
    assert CEFR_TO_EXERCISE_DIFFICULTY[CEFRLevel.C2] == 6
    assert len(CEFR_TO_EXERCISE_DIFFICULTY) == 6


def test_target_difficulty_none_without_user_or_level():
    assert target_exercise_difficulty(None) is None
    assert target_exercise_difficulty(SimpleNamespace(level=None)) is None  # type: ignore[arg-type]


def test_target_difficulty_for_level():
    u = SimpleNamespace(level=CEFRLevel.B1)
    assert target_exercise_difficulty(u) == 3  # type: ignore[arg-type]


def test_difficulty_to_cefr_str():
    assert difficulty_to_cefr_str(1) == "A1"
    assert difficulty_to_cefr_str(6) == "C2"
