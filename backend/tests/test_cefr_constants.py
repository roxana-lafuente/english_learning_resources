"""Unit tests for CEFR level helpers."""

from app.constants.cefr import CEFR_ORDER, next_cefr_level
from app.models.user import CEFRLevel


def test_cefr_order_contains_all_six_levels():
    assert len(CEFR_ORDER) == 6
    assert CEFR_ORDER[0] == CEFRLevel.A1
    assert CEFR_ORDER[-1] == CEFRLevel.C2


def test_next_level_progression():
    assert next_cefr_level(CEFRLevel.A1) == CEFRLevel.A2
    assert next_cefr_level(CEFRLevel.A2) == CEFRLevel.B1
    assert next_cefr_level(CEFRLevel.B1) == CEFRLevel.B2
    assert next_cefr_level(CEFRLevel.B2) == CEFRLevel.C1
    assert next_cefr_level(CEFRLevel.C1) == CEFRLevel.C2


def test_next_level_returns_none_at_c2():
    assert next_cefr_level(CEFRLevel.C2) is None


def test_next_level_returns_none_for_c1_plus():
    assert next_cefr_level(CEFRLevel.C1_PLUS) is None
