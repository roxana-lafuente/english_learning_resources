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


def _exercise(
    type: ExerciseType,
    correct_answer: str,
    content: str | None = None,
    options: dict | None = None,
) -> SimpleNamespace:
    return SimpleNamespace(
        type=type, correct_answer=correct_answer, content=content, options=options
    )


# ---------------------------------------------------------------------------
# fill_gap
# ---------------------------------------------------------------------------


class TestFillGap:
    TYPE = ExerciseType.FILL_GAP

    def test_exact_match(self):
        ex = _exercise(self.TYPE, "morning")
        assert validate_answer("morning", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "morning")
        assert validate_answer("MORNING", ex) is True

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "morning")
        assert validate_answer("  morning  ", ex) is True

    def test_wrong_word(self):
        ex = _exercise(self.TYPE, "morning")
        assert validate_answer("afternoon", ex) is False

    def test_empty_answer(self):
        ex = _exercise(self.TYPE, "morning")
        assert validate_answer("", ex) is False

    def test_partial_word_fails(self):
        ex = _exercise(self.TYPE, "morning")
        assert validate_answer("morn", ex) is False

    def test_full_sentence_accepted(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning.")
        assert validate_answer("Good morning.", ex) is True

    def test_leading_substring_accepted(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning everyone.")
        assert validate_answer("Good morning", ex) is True

    def test_trailing_substring_accepted(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning everyone.")
        assert validate_answer("morning everyone", ex) is True

    def test_substring_without_answer_rejected(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning everyone.")
        assert validate_answer("Good everyone", ex) is False

    def test_random_sentence_with_correct_word_rejected(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning.")
        assert validate_answer("nice morning today", ex) is False

    def test_digit_accepted_when_gap_answer_is_word(self):
        ex = _exercise(self.TYPE, "three")
        assert validate_answer("3", ex) is True

    def test_word_accepted_when_gap_answer_is_digit(self):
        ex = _exercise(self.TYPE, "3")
        assert validate_answer("three", ex) is True

    def test_digit_in_full_sentence_accepted(self):
        ex = _exercise(self.TYPE, "three", content="I have three items.")
        assert validate_answer("I have 3 items.", ex) is True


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

    def test_contraction_dont_accepted_for_do_not(self):
        ex = _exercise(self.TYPE, "I do not know the answer.")
        assert validate_answer("I don't know the answer.", ex) is True

    def test_contraction_do_not_accepted_for_dont(self):
        ex = _exercise(self.TYPE, "I don't know the answer.")
        assert validate_answer("I do not know the answer.", ex) is True

    def test_contraction_doesnt_accepted_for_does_not(self):
        ex = _exercise(self.TYPE, "She does not work on weekends.")
        assert validate_answer("She doesn't work on weekends.", ex) is True

    def test_digit_accepted_when_answer_uses_word(self):
        ex = _exercise(self.TYPE, "I have three items in my backlog.")
        assert validate_answer("I have 3 items in my backlog", ex) is True

    def test_word_accepted_when_answer_uses_digit(self):
        ex = _exercise(self.TYPE, "I have 3 items in my backlog.")
        assert validate_answer("I have three items in my backlog", ex) is True

    def test_zero_normalised(self):
        ex = _exercise(self.TYPE, "There are zero bugs.")
        assert validate_answer("There are 0 bugs.", ex) is True

    def test_digit_beyond_20_not_normalised(self):
        # 21 is outside the normalisation range — "21" and "twenty one" stay distinct.
        ex = _exercise(self.TYPE, "I have 21 tickets.")
        assert validate_answer("I have twenty one tickets.", ex) is False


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
# sentence_transformation
# ---------------------------------------------------------------------------


class TestSentenceTransformation:
    TYPE = ExerciseType.SENTENCE_TRANSFORMATION

    def test_correct_transformation(self):
        ex = _exercise(self.TYPE, "She is a software engineer.")
        assert validate_answer("She is a software engineer.", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "She is a software engineer.")
        assert validate_answer("she is a software engineer.", ex) is True

    def test_punctuation_insensitive(self):
        ex = _exercise(self.TYPE, "She is a software engineer.")
        assert validate_answer("She is a software engineer", ex) is True

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "She is a software engineer.")
        assert validate_answer("  She is a software engineer.  ", ex) is True

    def test_partial_answer_rejected(self):
        ex = _exercise(self.TYPE, "She is a software engineer.")
        assert validate_answer("she is", ex) is False

    def test_middle_subset_rejected(self):
        ex = _exercise(self.TYPE, "She is a software engineer.")
        assert validate_answer("is a software", ex) is False

    def test_new_words_not_accepted(self):
        ex = _exercise(self.TYPE, "She is a software engineer.")
        assert validate_answer("Well she is a software engineer", ex) is False

    def test_untransformed_original_fails(self):
        ex = _exercise(self.TYPE, "She is a software engineer.")
        assert validate_answer("I am a software engineer.", ex) is False

    def test_wrong_pronoun_fails(self):
        ex = _exercise(self.TYPE, "She is a software engineer.")
        assert validate_answer("He is a software engineer.", ex) is False

    def test_wrong_verb_form_fails(self):
        ex = _exercise(self.TYPE, "She is a software engineer.")
        assert validate_answer("She am a software engineer.", ex) is False


# ---------------------------------------------------------------------------
# error_correction
# ---------------------------------------------------------------------------


class TestErrorCorrection:
    TYPE = ExerciseType.ERROR_CORRECTION

    def test_correct_sentence(self):
        ex = _exercise(self.TYPE, "She says hello to her colleague.")
        assert validate_answer("She says hello to her colleague.", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "She says hello to her colleague.")
        assert validate_answer("she says hello to her colleague.", ex) is True

    def test_punctuation_insensitive(self):
        ex = _exercise(self.TYPE, "She says hello to her colleague.")
        assert validate_answer("She says hello to her colleague", ex) is True

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "She says hello to her colleague.")
        assert validate_answer("  She says hello to her colleague.  ", ex) is True

    def test_uncorrected_sentence_fails(self):
        ex = _exercise(self.TYPE, "She says hello to her colleague.")
        assert validate_answer("She say hello to her colleague.", ex) is False

    def test_wrong_correction_fails(self):
        ex = _exercise(self.TYPE, "She says hello to her colleague.")
        assert validate_answer("She said hello to her colleague.", ex) is False

    def test_contraction_dont_accepted(self):
        ex = _exercise(self.TYPE, "I do not understand the ticket.")
        assert validate_answer("I don't understand the ticket.", ex) is True

    def test_contraction_isnt_accepted(self):
        ex = _exercise(self.TYPE, "She is not the team lead.")
        assert validate_answer("She isn't the team lead.", ex) is True

    def test_contraction_im_accepted(self):
        ex = _exercise(self.TYPE, "I am the new developer.")
        assert validate_answer("I'm the new developer.", ex) is True


# ---------------------------------------------------------------------------
# read_aloud
# ---------------------------------------------------------------------------


class TestReadAloud:
    TYPE = ExerciseType.READ_ALOUD

    def test_exact_match(self):
        ex = _exercise(self.TYPE, "good evening")
        assert validate_answer("good evening", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "good evening")
        assert validate_answer("Good Evening", ex) is True

    def test_trailing_period_ignored(self):
        ex = _exercise(self.TYPE, "good evening")
        assert validate_answer("good evening.", ex) is True

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "good evening")
        assert validate_answer("  good evening  ", ex) is True

    def test_wrong_phrase(self):
        ex = _exercise(self.TYPE, "good evening")
        assert validate_answer("good morning", ex) is False

    def test_partial_match_fails(self):
        ex = _exercise(self.TYPE, "good evening")
        assert validate_answer("good", ex) is False

    def test_sr_splits_compound_word(self):
        ex = _exercise(self.TYPE, "The standup is at 9am.")
        assert validate_answer("the stand up is at 9am", ex) is True

    def test_fuzzy_minor_mishearing(self):
        ex = _exercise(self.TYPE, "Where is the code documentation?")
        assert validate_answer("where is the code documentaion", ex) is True

    def test_fuzzy_completely_wrong(self):
        ex = _exercise(self.TYPE, "Where is the code documentation?")
        assert validate_answer("good morning everyone", ex) is False


# ---------------------------------------------------------------------------
# listen_and_reorder
# ---------------------------------------------------------------------------


class TestListenAndReorder:
    TYPE = ExerciseType.LISTEN_AND_REORDER

    def test_correct_order(self):
        ex = _exercise(self.TYPE, "Good morning")
        assert validate_answer("Good morning", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "Good morning")
        assert validate_answer("good morning", ex) is True

    def test_extra_spaces_ignored(self):
        ex = _exercise(self.TYPE, "Good morning")
        assert validate_answer("Good  morning", ex) is True

    def test_leading_trailing_spaces_ignored(self):
        ex = _exercise(self.TYPE, "Good morning")
        assert validate_answer("  Good morning  ", ex) is True

    def test_wrong_order(self):
        ex = _exercise(self.TYPE, "Good morning")
        assert validate_answer("morning Good", ex) is False

    def test_wrong_word(self):
        ex = _exercise(self.TYPE, "Good morning")
        assert validate_answer("Good afternoon", ex) is False


# ---------------------------------------------------------------------------
# listen_and_fill_gap
# ---------------------------------------------------------------------------


class TestListenAndFillGap:
    TYPE = ExerciseType.LISTEN_AND_FILL_GAP

    def test_exact_match(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning.")
        assert validate_answer("morning", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning.")
        assert validate_answer("Morning", ex) is True

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning.")
        assert validate_answer("  morning  ", ex) is True

    def test_wrong_word(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning.")
        assert validate_answer("afternoon", ex) is False

    def test_partial_word_fails(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning.")
        assert validate_answer("morn", ex) is False

    def test_full_sentence_accepted(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning.")
        assert validate_answer("Good morning.", ex) is True

    def test_full_sentence_case_insensitive(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning.")
        assert validate_answer("good morning", ex) is True

    def test_leading_substring_accepted(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning everyone.")
        assert validate_answer("Good morning", ex) is True

    def test_trailing_substring_accepted(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning everyone.")
        assert validate_answer("morning everyone", ex) is True

    def test_substring_without_answer_rejected(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning everyone.")
        assert validate_answer("Good everyone", ex) is False

    def test_random_sentence_with_correct_word_rejected(self):
        ex = _exercise(self.TYPE, "morning", content="Good morning.")
        assert validate_answer("nice morning today", ex) is False

    def test_digit_accepted_when_gap_answer_is_word(self):
        ex = _exercise(self.TYPE, "three", content="I have three items.")
        assert validate_answer("3", ex) is True

    def test_word_accepted_when_gap_answer_is_digit(self):
        ex = _exercise(self.TYPE, "3", content="I have 3 items.")
        assert validate_answer("three", ex) is True


# ---------------------------------------------------------------------------
# listen_and_repeat
# ---------------------------------------------------------------------------


class TestListenAndRepeat:
    TYPE = ExerciseType.LISTEN_AND_REPEAT

    def test_exact_match(self):
        ex = _exercise(self.TYPE, "hello")
        assert validate_answer("hello", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "hello")
        assert validate_answer("Hello", ex) is True

    def test_trailing_period_ignored(self):
        ex = _exercise(self.TYPE, "hello")
        assert validate_answer("hello.", ex) is True

    def test_wrong_word(self):
        ex = _exercise(self.TYPE, "hello")
        assert validate_answer("hi", ex) is False

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "hello")
        assert validate_answer("  hello  ", ex) is True

    def test_multi_word_phrase(self):
        ex = _exercise(self.TYPE, "Good morning")
        assert validate_answer("good morning", ex) is True

    def test_hyphenated_heard_matches_spaced_answer(self):
        # Speech recognition may return "bye-bye"; expected answer is "bye bye".
        ex = _exercise(self.TYPE, "bye bye")
        assert validate_answer("bye-bye", ex) is True

    # --- compound-word normalisation ---

    def test_sr_splits_onboarding(self):
        ex = _exercise(self.TYPE, "onboarding")
        assert validate_answer("on boarding", ex) is True

    def test_sr_splits_standup(self):
        ex = _exercise(self.TYPE, "standup")
        assert validate_answer("stand up", ex) is True

    def test_sr_splits_backend(self):
        ex = _exercise(self.TYPE, "backend")
        assert validate_answer("back end", ex) is True

    def test_sr_splits_frontend(self):
        ex = _exercise(self.TYPE, "frontend")
        assert validate_answer("front end", ex) is True

    def test_compound_in_sentence(self):
        ex = _exercise(self.TYPE, "The onboarding is two weeks.")
        assert validate_answer("the on boarding is two weeks", ex) is True

    # --- fuzzy matching ---

    def test_fuzzy_minor_mishearing(self):
        # One word slightly misheard in a longer sentence — still above threshold.
        ex = _exercise(self.TYPE, "Welcome to the team!")
        assert validate_answer("welcome to the teem", ex) is True

    def test_fuzzy_completely_wrong(self):
        ex = _exercise(self.TYPE, "Welcome to the team!")
        assert validate_answer("goodbye see you later", ex) is False

    def test_fuzzy_partial_only_fails(self):
        # Saying only half the sentence should not pass.
        ex = _exercise(self.TYPE, "Where is the code documentation?")
        assert validate_answer("where is the code", ex) is False


# ---------------------------------------------------------------------------
# write_opposite
# ---------------------------------------------------------------------------


class TestWriteOpposite:
    TYPE = ExerciseType.WRITE_OPPOSITE

    def test_first_accepted_answer(self):
        ex = _exercise(self.TYPE, "bye|bye bye|goodbye|good bye")
        assert validate_answer("bye", ex) is True

    def test_second_accepted_answer(self):
        ex = _exercise(self.TYPE, "bye|bye bye|goodbye|good bye")
        assert validate_answer("bye bye", ex) is True

    def test_multi_word_accepted_answer(self):
        ex = _exercise(self.TYPE, "bye|bye bye|goodbye|good bye")
        assert validate_answer("good bye", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "bye|bye bye|goodbye|good bye")
        assert validate_answer("GOODBYE", ex) is True

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "bye|bye bye|goodbye|good bye")
        assert validate_answer("  bye  ", ex) is True

    def test_punctuation_stripped(self):
        ex = _exercise(self.TYPE, "bye|bye bye|goodbye|good bye")
        assert validate_answer("bye.", ex) is True

    def test_wrong_answer(self):
        ex = _exercise(self.TYPE, "bye|bye bye|goodbye|good bye")
        assert validate_answer("hello", ex) is False

    def test_partial_match_fails(self):
        ex = _exercise(self.TYPE, "bye|bye bye|goodbye|good bye")
        assert validate_answer("by", ex) is False

    def test_single_accepted_answer(self):
        ex = _exercise(self.TYPE, "sad")
        assert validate_answer("sad", ex) is True
        assert validate_answer("unhappy", ex) is False


# ---------------------------------------------------------------------------
# write_synonym
# ---------------------------------------------------------------------------


class TestWriteSynonym:
    TYPE = ExerciseType.WRITE_SYNONYM

    def test_correct_synonym(self):
        ex = _exercise(self.TYPE, "hello")
        assert validate_answer("hello", ex) is True

    def test_one_of_multiple_synonyms(self):
        ex = _exercise(self.TYPE, "hello|hey|hi there")
        assert validate_answer("hey", ex) is True

    def test_multi_word_synonym(self):
        ex = _exercise(self.TYPE, "hello|hi there")
        assert validate_answer("hi there", ex) is True

    def test_case_insensitive(self):
        ex = _exercise(self.TYPE, "hello|hey")
        assert validate_answer("HELLO", ex) is True

    def test_strips_whitespace(self):
        ex = _exercise(self.TYPE, "hello")
        assert validate_answer("  hello  ", ex) is True

    def test_wrong_answer(self):
        ex = _exercise(self.TYPE, "hello|hey")
        assert validate_answer("bye", ex) is False

    def test_partial_match_fails(self):
        ex = _exercise(self.TYPE, "hello")
        assert validate_answer("hell", ex) is False


# ---------------------------------------------------------------------------
# Unknown exercise type
# ---------------------------------------------------------------------------


class TestUnknownType:
    def test_raises_not_implemented(self):
        ex = SimpleNamespace(type="unknown_type", correct_answer="x")
        with pytest.raises(NotImplementedError):
            validate_answer("x", ex)  # type: ignore[arg-type]
