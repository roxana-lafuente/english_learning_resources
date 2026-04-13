"""
Unit tests for app/services/exercise.py — validate_answer and each validator.

These tests use SimpleNamespace stand-ins (no DB needed) so they are fast
and cover edge cases that are awkward to test through the HTTP layer.
The validators only read .type and .correct_answer, so a plain namespace suffices.
"""

from types import SimpleNamespace

import pytest

from app.models.exercise import ExerciseType
from app.services.exercise import validate_answer


def _exercise(type: ExerciseType, correct_answer: str) -> SimpleNamespace:
    return SimpleNamespace(type=type, correct_answer=correct_answer)


# ---------------------------------------------------------------------------
# fill_gap
# ---------------------------------------------------------------------------


class TestFillGap:
    TYPE = ExerciseType.FILL_GAP

    def test_exact_match(self):
        ex = _exercise(self.TYPE, "going")
        assert validate_answer("going", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "going")
        assert validate_answer("GOING", ex) is True

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "going")
        assert validate_answer("  going  ", ex) is True

    def test_wrong_word(self):
        ex = _exercise(self.TYPE, "going")
        assert validate_answer("gone", ex) is False

    def test_empty_answer(self):
        ex = _exercise(self.TYPE, "going")
        assert validate_answer("", ex) is False

    def test_partial_match_fails(self):
        ex = _exercise(self.TYPE, "going")
        assert validate_answer("go", ex) is False


# ---------------------------------------------------------------------------
# multiple_choice
# ---------------------------------------------------------------------------


class TestMultipleChoice:
    TYPE = ExerciseType.MULTIPLE_CHOICE

    def test_correct_key(self):
        ex = _exercise(self.TYPE, "b")
        assert validate_answer("b", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "b")
        assert validate_answer("B", ex) is True

    def test_wrong_key(self):
        ex = _exercise(self.TYPE, "b")
        assert validate_answer("a", ex) is False

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "b")
        assert validate_answer("  b  ", ex) is True

    def test_submitting_option_text_fails(self):
        """Users must submit the key, not the full option text."""
        ex = _exercise(self.TYPE, "b")
        assert validate_answer("patch", ex) is False


# ---------------------------------------------------------------------------
# reading
# ---------------------------------------------------------------------------


class TestReading:
    TYPE = ExerciseType.READING

    def test_single_correct_key(self):
        ex = _exercise(self.TYPE, "a")
        assert validate_answer("a", ex) is True

    def test_multiple_correct_keys(self):
        ex = _exercise(self.TYPE, "a,c")
        assert validate_answer("a,c", ex) is True
        assert validate_answer("c,a", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "a,c")
        assert validate_answer("A,C", ex) is True

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "a, c")
        assert validate_answer("  a , c  ", ex) is True

    def test_wrong_keys(self):
        ex = _exercise(self.TYPE, "a,c")
        assert validate_answer("a,b", ex) is False

    def test_missing_key_fails(self):
        ex = _exercise(self.TYPE, "a,c")
        assert validate_answer("a", ex) is False

    def test_extra_key_fails(self):
        ex = _exercise(self.TYPE, "a,c")
        assert validate_answer("a,c,b", ex) is False


# ---------------------------------------------------------------------------
# listen_and_type
# ---------------------------------------------------------------------------


class TestListenAndType:
    TYPE = ExerciseType.LISTEN_AND_TYPE

    def test_exact_match(self):
        ex = _exercise(self.TYPE, "The pull request is ready for review")
        assert validate_answer("The pull request is ready for review", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "The pull request is ready for review")
        assert validate_answer("the pull request is ready for review", ex) is True

    def test_trailing_period_ignored(self):
        ex = _exercise(self.TYPE, "The pull request is ready for review")
        assert validate_answer("The pull request is ready for review.", ex) is True

    def test_comma_ignored(self):
        ex = _exercise(self.TYPE, "Well done, good job")
        assert validate_answer("Well done good job", ex) is True

    def test_wrong_word(self):
        ex = _exercise(self.TYPE, "The pull request is ready for review")
        assert validate_answer("The pull request is merged", ex) is False

    def test_extra_word_fails(self):
        ex = _exercise(self.TYPE, "The pull request is ready for review")
        assert validate_answer("The pull request is ready for review now", ex) is False


# ---------------------------------------------------------------------------
# reorder_words
# ---------------------------------------------------------------------------


class TestReorderWords:
    TYPE = ExerciseType.REORDER_WORDS

    def test_correct_order(self):
        ex = _exercise(self.TYPE, "The pull request is ready for review")
        assert validate_answer("The pull request is ready for review", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "The pull request is ready for review")
        assert validate_answer("the pull request is ready for review", ex) is True

    def test_extra_spaces_ignored(self):
        ex = _exercise(self.TYPE, "The pull request is ready for review")
        assert validate_answer("The  pull request  is ready for review", ex) is True

    def test_leading_trailing_spaces_ignored(self):
        ex = _exercise(self.TYPE, "The pull request is ready for review")
        assert validate_answer("  The pull request is ready for review  ", ex) is True

    def test_wrong_order(self):
        ex = _exercise(self.TYPE, "The pull request is ready for review")
        assert validate_answer("pull The request is ready for review", ex) is False

    def test_missing_word_fails(self):
        ex = _exercise(self.TYPE, "The pull request is ready for review")
        assert validate_answer("The pull request is ready review", ex) is False


# ---------------------------------------------------------------------------
# odd_one_out
# ---------------------------------------------------------------------------


class TestOddOneOut:
    TYPE = ExerciseType.ODD_ONE_OUT

    def test_correct_word(self):
        ex = _exercise(self.TYPE, "standup")
        assert validate_answer("standup", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "standup")
        assert validate_answer("STANDUP", ex) is True

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "standup")
        assert validate_answer("  standup  ", ex) is True

    def test_wrong_word(self):
        ex = _exercise(self.TYPE, "standup")
        assert validate_answer("commit", ex) is False

    def test_partial_match_fails(self):
        ex = _exercise(self.TYPE, "standup")
        assert validate_answer("stand", ex) is False


# ---------------------------------------------------------------------------
# Unknown exercise type
# ---------------------------------------------------------------------------


class TestUnknownType:
    def test_raises_not_implemented(self):
        ex = SimpleNamespace(type="unknown_type", correct_answer="x")
        with pytest.raises(NotImplementedError):
            validate_answer("x", ex)  # type: ignore[arg-type]
