"""Validate exercise seed data integrity across all levels."""

import pytest

from app.models.exercise import ExerciseType
from scripts.exercises import a1, a2, b1, b2, c1, c2

ALL_MODULES = [
    ("a1", a1.DATA),
    ("a2", a2.DATA),
    ("b1", b1.DATA),
    ("b2", b2.DATA),
    ("c1", c1.DATA),
    ("c2", c2.DATA),
]

# Flatten every exercise across all levels into (level, topic, lesson, ex) tuples.
ALL_EXERCISES: list[tuple[str, str, str, dict]] = [
    (level, topic, lesson, ex)
    for level, data in ALL_MODULES
    for topic, lessons in data.items()
    for lesson, exercises in lessons.items()
    for ex in exercises
]


def exercise_label(level: str, topic: str, lesson: str, ex: dict) -> str:
    q = ex.get("question") or ex.get("correct_answer", "")
    t = ex["type"]
    type_str = t.value if hasattr(t, "value") else t
    return f"[{level}] {topic} / {lesson} / {type_str} — {q[:60]!r}"


# ---------------------------------------------------------------------------
# listen_and_repeat: must have a non-empty question to display and speak
# ---------------------------------------------------------------------------

LISTEN_AND_REPEAT_EXERCISES = [
    (level, topic, lesson, ex)
    for level, topic, lesson, ex in ALL_EXERCISES
    if ex["type"] == ExerciseType.LISTEN_AND_REPEAT
]


@pytest.mark.parametrize(
    "level,topic,lesson,ex",
    LISTEN_AND_REPEAT_EXERCISES,
    ids=[exercise_label(*args) for args in LISTEN_AND_REPEAT_EXERCISES],
)
def test_listen_and_repeat_has_correct_answer(
    level: str, topic: str, lesson: str, ex: dict
) -> None:
    """Every listen_and_repeat exercise must have a non-empty correct_answer.

    The frontend drives TTS from correct_answer. Without it the play button
    speaks nothing and speech recognition has no reference to evaluate against.
    The instruction text is hardcoded in the frontend — no question field needed.
    """
    assert ex.get("correct_answer"), (
        f"listen_and_repeat exercise is missing a non-empty 'correct_answer' field: "
        f"{exercise_label(level, topic, lesson, ex)}"
    )

    assert not ex.get("question"), (
        f"listen_and_repeat exercise must not have a 'question' field "
        f"(instruction is hardcoded in the frontend): "
        f"{exercise_label(level, topic, lesson, ex)}"
    )


# ---------------------------------------------------------------------------
# reorder_words / listen_and_reorder: must have correct_answer (used as question)
# ---------------------------------------------------------------------------

REORDER_EXERCISES = [
    (level, topic, lesson, ex)
    for level, topic, lesson, ex in ALL_EXERCISES
    if ex["type"] in (ExerciseType.REORDER_WORDS, ExerciseType.LISTEN_AND_REORDER)
]


@pytest.mark.parametrize(
    "level,topic,lesson,ex",
    REORDER_EXERCISES,
    ids=[exercise_label(*args) for args in REORDER_EXERCISES],
)
def test_reorder_has_correct_answer(
    level: str, topic: str, lesson: str, ex: dict
) -> None:
    """Every reorder exercise must have a non-empty correct_answer."""
    assert ex.get("correct_answer"), (
        f"reorder exercise is missing 'correct_answer': "
        f"{exercise_label(level, topic, lesson, ex)}"
    )


# ---------------------------------------------------------------------------
# reading: content must never be translated
# ---------------------------------------------------------------------------

READING_EXERCISES = [
    (level, topic, lesson, ex)
    for level, topic, lesson, ex in ALL_EXERCISES
    if ex["type"] == ExerciseType.READING
]


@pytest.mark.parametrize(
    "level,topic,lesson,ex",
    READING_EXERCISES,
    ids=[exercise_label(*args) for args in READING_EXERCISES],
)
def test_reading_content_not_translated(
    level: str, topic: str, lesson: str, ex: dict
) -> None:
    """Reading exercise content (the text passage) must never be translated.

    Learners must read the English text — translating it defeats the purpose
    of the exercise and would let them answer the comprehension question without
    reading English at all.
    """
    for lang, fields in (ex.get("translations") or {}).items():
        assert "content" not in fields, (
            f"reading exercise has translated 'content' in {lang!r}: "
            f"{exercise_label(level, topic, lesson, ex)}"
        )


# ---------------------------------------------------------------------------
# All exercises: type must be a valid ExerciseType enum member
# ---------------------------------------------------------------------------


@pytest.mark.parametrize(
    "level,topic,lesson,ex",
    ALL_EXERCISES,
    ids=[exercise_label(*args) for args in ALL_EXERCISES],
)
def test_exercise_type_is_valid(level: str, topic: str, lesson: str, ex: dict) -> None:
    """exercise['type'] must be an ExerciseType enum value."""
    assert isinstance(ex["type"], ExerciseType), (
        f"'type' is not an ExerciseType: {ex.get('type')!r} in "
        f"{exercise_label(level, topic, lesson, ex)}"
    )
