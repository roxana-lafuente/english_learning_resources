"""
Validation logic for each exercise type.

Each validator receives the user's raw answer string and the Exercise ORM object,
and returns True if the answer is correct.

Normalisation rules applied to all types unless noted:
  - strip leading/trailing whitespace
  - case-insensitive comparison
"""

from app.models.exercise import Exercise, ExerciseType


def _normalise(text: str) -> str:
    return text.strip().lower()


def _validate_fill_gap(user_answer: str, exercise: Exercise) -> bool:
    """Single blank: exact match after normalisation."""
    assert exercise.correct_answer is not None
    return _normalise(user_answer) == _normalise(exercise.correct_answer)


def _validate_multiple_choice(user_answer: str, exercise: Exercise) -> bool:
    """
    User submits the option key (e.g. "b").
    correct_answer stores the key of the right option.
    """
    assert exercise.correct_answer is not None
    return _normalise(user_answer) == _normalise(exercise.correct_answer)


def _validate_reading(user_answer: str, exercise: Exercise) -> bool:
    """
    Comprehension question with multiple choice options where one or more can be correct.
    User submits comma-separated keys (e.g. "a,c").
    correct_answer stores comma-separated keys of all right options.
    """
    assert exercise.correct_answer is not None
    user_keys = {k.strip().lower() for k in user_answer.split(",") if k.strip()}
    correct_keys = {
        k.strip().lower() for k in exercise.correct_answer.split(",") if k.strip()
    }
    return user_keys == correct_keys


def _validate_listen_and_type(user_answer: str, exercise: Exercise) -> bool:
    """
    User transcribes audio. Punctuation-insensitive, case-insensitive comparison.
    """
    assert exercise.correct_answer is not None
    import re

    def strip_punctuation(s: str) -> str:
        return re.sub(r"[^\w\s]", "", s)

    return strip_punctuation(_normalise(user_answer)) == strip_punctuation(
        _normalise(exercise.correct_answer)
    )


def _validate_reorder_words(user_answer: str, exercise: Exercise) -> bool:
    """
    User submits the sentence with words in the correct order as a plain string.
    Collapse multiple spaces before comparing.
    """
    assert exercise.correct_answer is not None
    import re

    def normalise_spaces(s: str) -> str:
        return re.sub(r"\s+", " ", _normalise(s))

    return normalise_spaces(user_answer) == normalise_spaces(exercise.correct_answer)


def _validate_odd_one_out(user_answer: str, exercise: Exercise) -> bool:
    """
    User submits the word/phrase they believe is the odd one out.
    correct_answer stores that word/phrase.
    """
    assert exercise.correct_answer is not None
    return _normalise(user_answer) == _normalise(exercise.correct_answer)


def _validate_sentence_transformation(user_answer: str, exercise: Exercise) -> bool:
    """
    User rewrites a given sentence according to a transformation cue.
    Punctuation-insensitive, case-insensitive comparison.
    """
    assert exercise.correct_answer is not None
    import re

    def strip_punctuation(s: str) -> str:
        return re.sub(r"[^\w\s]", "", s)

    return strip_punctuation(_normalise(user_answer)) == strip_punctuation(
        _normalise(exercise.correct_answer)
    )


def _validate_error_correction(user_answer: str, exercise: Exercise) -> bool:
    """
    User rewrites the displayed sentence with its error corrected.
    Punctuation-insensitive, case-insensitive comparison.
    """
    assert exercise.correct_answer is not None
    import re

    def strip_punctuation(s: str) -> str:
        return re.sub(r"[^\w\s]", "", s)

    return strip_punctuation(_normalise(user_answer)) == strip_punctuation(
        _normalise(exercise.correct_answer)
    )


def _validate_read_aloud(user_answer: str, exercise: Exercise) -> bool:
    """
    User reads the displayed sentence aloud; the frontend sends the speech-to-text
    transcription as the answer (read-only on the client).
    Punctuation-insensitive, case-insensitive comparison.
    """
    assert exercise.correct_answer is not None
    import re

    def strip_punctuation(s: str) -> str:
        return re.sub(r"[^\w\s]", "", s)

    return strip_punctuation(_normalise(user_answer)) == strip_punctuation(
        _normalise(exercise.correct_answer)
    )


def _validate_listen_and_reorder(user_answer: str, exercise: Exercise) -> bool:
    """
    User hears audio and reorders the displayed scrambled words.
    Same normalisation as reorder_words: space-collapsed, case-insensitive.
    """
    assert exercise.correct_answer is not None
    import re

    def normalise_spaces(s: str) -> str:
        return re.sub(r"\s+", " ", _normalise(s))

    return normalise_spaces(user_answer) == normalise_spaces(exercise.correct_answer)


def _validate_listen_and_fill_gap(user_answer: str, exercise: Exercise) -> bool:
    """
    User hears audio and types the missing word (or the whole sentence).
    Accepts either the isolated correct_answer word or the full content sentence,
    both compared case-insensitively and punctuation-stripped.
    """
    import re

    assert exercise.correct_answer is not None

    def _strip(s: str) -> str:
        return re.sub(r"[^\w\s]", "", _normalise(s))

    normalised = _strip(user_answer)
    if normalised == _strip(exercise.correct_answer):
        return True
    content: str | None = getattr(exercise, "content", None)
    if content and normalised == _strip(content):
        return True
    return False


def _validate_listen_and_repeat(user_answer: str, exercise: Exercise) -> bool:
    """
    User speaks the phrase aloud; the frontend sends the speech-to-text transcription.
    Same normalisation as listen_and_type: punctuation-insensitive, case-insensitive.
    """
    assert exercise.correct_answer is not None
    import re

    def strip_punctuation(s: str) -> str:
        return re.sub(r"[^\w\s]", "", s)

    return strip_punctuation(_normalise(user_answer)) == strip_punctuation(
        _normalise(exercise.correct_answer)
    )


def _validate_write_opposite(user_answer: str, exercise: Exercise) -> bool:
    """
    User writes the opposite of the given word.
    correct_answer stores pipe-separated acceptable answers, e.g. "bye|bye bye|goodbye".
    Any match (case-insensitive, trimmed) is accepted.
    """
    assert exercise.correct_answer is not None
    accepted = {_normalise(a) for a in exercise.correct_answer.split("|") if a.strip()}
    return _normalise(user_answer) in accepted


def _validate_write_synonym(user_answer: str, exercise: Exercise) -> bool:
    """
    User writes a synonym of the given word.
    correct_answer stores pipe-separated acceptable synonyms, e.g. "hello|hey".
    Any match (case-insensitive, trimmed) is accepted.
    """
    assert exercise.correct_answer is not None
    accepted = {_normalise(a) for a in exercise.correct_answer.split("|") if a.strip()}
    return _normalise(user_answer) in accepted


def _validate_informational(user_answer: str, exercise: Exercise) -> bool:
    """
    Theory and vocabulary exercises are purely informational — always correct.
    The client submits any acknowledgement string (e.g. "understood").
    """
    return True


_VALIDATORS = {
    ExerciseType.FILL_GAP: _validate_fill_gap,
    ExerciseType.MULTIPLE_CHOICE: _validate_multiple_choice,
    ExerciseType.READING: _validate_reading,
    ExerciseType.LISTEN_AND_TYPE: _validate_listen_and_type,
    ExerciseType.REORDER_WORDS: _validate_reorder_words,
    ExerciseType.ODD_ONE_OUT: _validate_odd_one_out,
    ExerciseType.THEORY: _validate_informational,
    ExerciseType.VOCABULARY: _validate_informational,
    ExerciseType.MATCHING: _validate_informational,
    ExerciseType.WRITE_OPPOSITE: _validate_write_opposite,
    ExerciseType.WRITE_SYNONYM: _validate_write_synonym,
    ExerciseType.LISTEN_AND_REPEAT: _validate_listen_and_repeat,
    ExerciseType.LISTEN_AND_FILL_GAP: _validate_listen_and_fill_gap,
    ExerciseType.LISTEN_AND_REORDER: _validate_listen_and_reorder,
    ExerciseType.READ_ALOUD: _validate_read_aloud,
    ExerciseType.ERROR_CORRECTION: _validate_error_correction,
    ExerciseType.SENTENCE_TRANSFORMATION: _validate_sentence_transformation,
}


def validate_answer(user_answer: str, exercise: Exercise) -> bool:
    """Dispatch to the correct validator for the exercise type."""
    validator = _VALIDATORS.get(exercise.type)
    if validator is None:
        raise NotImplementedError(f"No validator for exercise type: {exercise.type}")
    return validator(user_answer, exercise)
