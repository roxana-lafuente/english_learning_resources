"""
Validation logic for each exercise type.

Each validator receives the user's raw answer string and the Exercise ORM object,
and returns True if the answer is correct.

Normalisation rules applied to all types unless noted:
  - strip leading/trailing whitespace
  - case-insensitive comparison
"""

import re
from difflib import SequenceMatcher

from app.models.exercise import Exercise, ExerciseType

# ---------------------------------------------------------------------------
# Speech-recognition normalisation for listen_and_repeat / read_aloud
# ---------------------------------------------------------------------------

# Maps space-split forms that speech recognition commonly produces back to the
# intended compound word. Applied to both sides before comparison so the dict
# doesn't need to be exhaustive — it only needs to cover known problem words.
_SR_COMPOUNDS: dict[str, str] = {
    "on boarding": "onboarding",
    "stand up": "standup",
    "stand ups": "standups",
    "back end": "backend",
    "front end": "frontend",
    "code base": "codebase",
    "team mate": "teammate",
    "team mates": "teammates",
    "work flow": "workflow",
    "work flows": "workflows",
    "road map": "roadmap",
    "road maps": "roadmaps",
    "time line": "timeline",
    "time lines": "timelines",
    "dead line": "deadline",
    "dead lines": "deadlines",
    "pass word": "password",
    "user name": "username",
    "bug fix": "bugfix",
    "pull request": "pullrequest",
    "key board": "keyboard",
    "data base": "database",
    "over all": "overall",
    "check in": "checkin",
    "check out": "checkout",
    "set up": "setup",
    "log in": "login",
    "log out": "logout",
}

_SIMILARITY_THRESHOLD = 0.85


def _normalise_speech(text: str) -> str:
    """
    Normalise a speech-recognition transcript for fuzzy comparison:
      1. Lowercase and strip punctuation.
      2. Collapse whitespace.
      3. Apply compound-word fixes ("on boarding" → "onboarding").
    Applied symmetrically to both sides so the dict doesn't need to be exhaustive.
    """
    s = _expand_contractions(re.sub(r"[^\w\s]", "", text.lower()))
    s = re.sub(r"\s+", " ", s).strip()
    for split_form, compound in _SR_COMPOUNDS.items():
        s = s.replace(split_form, compound)
    return s


def _speech_match(user_answer: str, correct_answer: str) -> bool:
    """
    Return True if the speech transcript is close enough to the correct answer.
    Step 1: exact match after normalisation.
    Step 2: fuzzy match — accept if SequenceMatcher ratio >= threshold.
    """
    user_norm = _normalise_speech(user_answer)
    correct_norm = _normalise_speech(correct_answer)
    if user_norm == correct_norm:
        return True
    ratio = SequenceMatcher(None, user_norm, correct_norm).ratio()
    return ratio >= _SIMILARITY_THRESHOLD


# ---------------------------------------------------------------------------
# Contraction expansion — applied symmetrically to both sides so that
# "don't" and "do not" are always treated as equivalent.
# ---------------------------------------------------------------------------

_CONTRACTIONS: dict[str, str] = {
    "don't": "do not",
    "doesn't": "does not",
    "didn't": "did not",
    "isn't": "is not",
    "aren't": "are not",
    "wasn't": "was not",
    "weren't": "were not",
    "can't": "cannot",
    "couldn't": "could not",
    "won't": "will not",
    "wouldn't": "would not",
    "shouldn't": "should not",
    "hasn't": "has not",
    "haven't": "have not",
    "hadn't": "had not",
    "i'm": "i am",
    "you're": "you are",
    "he's": "he is",
    "she's": "she is",
    "it's": "it is",
    "we're": "we are",
    "they're": "they are",
    "that's": "that is",
    "there's": "there is",
    "what's": "what is",
    "who's": "who is",
    "i've": "i have",
    "you've": "you have",
    "we've": "we have",
    "they've": "they have",
    "i'll": "i will",
    "you'll": "you will",
    "he'll": "he will",
    "she'll": "she will",
    "we'll": "we will",
    "they'll": "they will",
    "i'd": "i would",
    "you'd": "you would",
    "he'd": "he would",
    "she'd": "she would",
    "we'd": "we would",
    "they'd": "they would",
}

# Build a single regex that matches any contraction at a word boundary.
_CONTRACTION_RE = re.compile(
    r"\b(" + "|".join(re.escape(k) for k in _CONTRACTIONS) + r")\b"
)


def _expand_contractions(text: str) -> str:
    """Expand contractions in already-lowercased text."""
    return _CONTRACTION_RE.sub(lambda m: _CONTRACTIONS[m.group(0)], text)


# ---------------------------------------------------------------------------
# Number normalisation — digits 0-20 ↔ word forms
# ---------------------------------------------------------------------------

_DIGIT_TO_WORD: dict[str, str] = {
    "0": "zero",
    "1": "one",
    "2": "two",
    "3": "three",
    "4": "four",
    "5": "five",
    "6": "six",
    "7": "seven",
    "8": "eight",
    "9": "nine",
    "10": "ten",
    "11": "eleven",
    "12": "twelve",
    "13": "thirteen",
    "14": "fourteen",
    "15": "fifteen",
    "16": "sixteen",
    "17": "seventeen",
    "18": "eighteen",
    "19": "nineteen",
    "20": "twenty",
}

# Sorted longest-first so "10" matches before "1".
_NUMBER_RE = re.compile(
    r"\b(" + "|".join(sorted(_DIGIT_TO_WORD, key=len, reverse=True)) + r")\b"
)


def _normalise_numbers(text: str) -> str:
    """Replace digit strings (0-20) with their word equivalents.
    Applied symmetrically to both answer and correct_answer so that a learner
    typing "3" when the audio says "three" is accepted, and vice versa.
    Limited to 0-20 to avoid false positives on version numbers, port numbers,
    and other technical identifiers where digits are conventional.
    """
    return _NUMBER_RE.sub(lambda m: _DIGIT_TO_WORD[m.group(1)], text)


def _normalise(text: str) -> str:
    return _normalise_numbers(_expand_contractions(text.strip().lower()))


def _word_list(s: str) -> list[str]:
    """Lowercase, expand contractions, normalize numbers, strip punctuation, split into words."""
    s = _normalise_numbers(_expand_contractions(re.sub(r"-", " ", s.lower())))
    return re.sub(r"[^\w\s]", "", s).strip().split()


def _validate_fill_gap(user_answer: str, exercise: Exercise) -> bool:
    """
    Accepts the correct word alone, the full sentence, or any contiguous
    word-level substring of the content sentence that contains the answer.
    """
    assert exercise.correct_answer is not None

    user_words = _word_list(user_answer)
    correct_words = _word_list(exercise.correct_answer)

    if not user_words or not correct_words:
        return False

    # User answer must contain the correct answer as consecutive words.
    if " ".join(correct_words) not in " ".join(user_words):
        return False

    # If a full content sentence exists, user answer must also be a contiguous
    # word-level substring of it (prevents accepting random sentences).
    content: str | None = getattr(exercise, "content", None)
    if content:
        content_words = _word_list(content)
        n = len(user_words)
        return any(
            content_words[i : i + n] == user_words
            for i in range(len(content_words) - n + 1)
        )

    return True


def multiple_choice_correct_text(exercise: Exercise) -> str:
    """Return the text of the correct option by resolving the stored key."""
    assert exercise.correct_answer is not None
    opts = exercise.options or {}
    if isinstance(opts, list):
        idx = ord(exercise.correct_answer.lower()) - ord("a")
        if 0 <= idx < len(opts):
            return str(opts[idx])
    elif isinstance(opts, dict):
        for o in opts.get("options", []):
            if o.get("key") == exercise.correct_answer:
                return str(o["text"])
    return exercise.correct_answer


def _validate_multiple_choice(user_answer: str, exercise: Exercise) -> bool:
    """
    User submits the option text (e.g. "Hello").
    correct_answer stores the key; we resolve its text to compare.
    """
    return _normalise(user_answer) == _normalise(multiple_choice_correct_text(exercise))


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
    Collapse multiple spaces and strip trailing punctuation before comparing so
    that word tiles without punctuation still match a correct_answer that ends
    with a period or question mark.
    """
    assert exercise.correct_answer is not None

    def normalise_reorder(s: str) -> str:
        s = re.sub(r"\s+", " ", _normalise(s)).strip()
        return re.sub(r"[.?!,;]+$", "", s).strip()

    return normalise_reorder(user_answer) == normalise_reorder(exercise.correct_answer)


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
    Punctuation-insensitive, case-insensitive comparison — the same approach
    used by error_correction so that a missing trailing dot never causes failure.
    """
    assert exercise.correct_answer is not None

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
    Uses normalisation + fuzzy matching, same as listen_and_repeat.
    """
    assert exercise.correct_answer is not None
    return _speech_match(user_answer, exercise.correct_answer)


def _validate_listen_and_reorder(user_answer: str, exercise: Exercise) -> bool:
    """
    User hears audio and reorders the displayed scrambled words.
    Same normalisation as reorder_words: space-collapsed, case-insensitive,
    trailing punctuation stripped.
    """
    assert exercise.correct_answer is not None

    def normalise_reorder(s: str) -> str:
        s = re.sub(r"\s+", " ", _normalise(s)).strip()
        return re.sub(r"[.?!,;]+$", "", s).strip()

    return normalise_reorder(user_answer) == normalise_reorder(exercise.correct_answer)


def _validate_listen_and_fill_gap(user_answer: str, exercise: Exercise) -> bool:
    """Same flexible matching as fill_gap."""
    return _validate_fill_gap(user_answer, exercise)


def _validate_listen_and_repeat(user_answer: str, exercise: Exercise) -> bool:
    """
    User speaks the phrase aloud; the frontend sends the speech-to-text transcription.
    Uses normalisation (compound-word fixes) + fuzzy matching (≥85% similarity)
    to handle common speech-recognition quirks such as "on boarding" vs "onboarding".
    """
    assert exercise.correct_answer is not None
    return _speech_match(user_answer, exercise.correct_answer)


def _validate_write_opposite(user_answer: str, exercise: Exercise) -> bool:
    """
    User writes the opposite of the given word.
    correct_answer stores pipe-separated acceptable answers, e.g. "bye|bye bye|goodbye".
    Any match (case-insensitive, punctuation-insensitive) is accepted.
    """
    assert exercise.correct_answer is not None
    normalised = " ".join(_word_list(user_answer))
    accepted = {
        " ".join(_word_list(a)) for a in exercise.correct_answer.split("|") if a.strip()
    }
    return normalised in accepted


def _validate_write_synonym(user_answer: str, exercise: Exercise) -> bool:
    """
    User writes a synonym of the given word.
    correct_answer stores pipe-separated acceptable synonyms, e.g. "hello|hey".
    Any match (case-insensitive, trimmed) is accepted.
    """
    assert exercise.correct_answer is not None
    accepted = {_normalise(a) for a in exercise.correct_answer.split("|") if a.strip()}
    return _normalise(user_answer) in accepted


def _validate_dialog(user_answer: str, exercise: Exercise) -> bool:
    """
    Dialog reading comprehension with single-select multiple choice.
    User submits the option text; correct_answer stores the key.
    Same resolution logic as multiple_choice.
    """
    return _normalise(user_answer) == _normalise(multiple_choice_correct_text(exercise))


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
    ExerciseType.DIALOG: _validate_dialog,
}


def validate_answer(user_answer: str, exercise: Exercise) -> bool:
    """Dispatch to the correct validator for the exercise type."""
    validator = _VALIDATORS.get(exercise.type)
    if validator is None:
        raise NotImplementedError(f"No validator for exercise type: {exercise.type}")
    return validator(user_answer, exercise)
