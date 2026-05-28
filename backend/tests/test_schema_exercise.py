"""Unit tests for app/schemas/exercise.py — exercise_to_out serialisation logic."""

import json
import uuid
from unittest.mock import MagicMock


from app.models.exercise import ExerciseType
from app.schemas.exercise import exercise_to_out


def _mock_exercise(
    *,
    ex_type: ExerciseType = ExerciseType.FILL_GAP,
    options=None,
    question: str = "Q?",
    content: str | None = None,
    hint: str | None = None,
    audio_url: str | None = None,
) -> MagicMock:
    ex = MagicMock()
    ex.id = uuid.uuid4()
    ex.lesson_id = uuid.uuid4()
    ex.type = ex_type
    ex.question = question
    ex.content = content
    ex.options = options
    ex.hint = hint
    ex.audio_url = audio_url
    return ex


# ---------------------------------------------------------------------------
# No translation map
# ---------------------------------------------------------------------------


class TestExerciseToOutNoTranslation:
    def test_basic_serialisation(self) -> None:
        ex = _mock_exercise()
        out = exercise_to_out(ex)
        assert out.id == ex.id
        assert out.type == ExerciseType.FILL_GAP
        assert out.translation is None

    def test_none_translation_map_yields_none_translation(self) -> None:
        ex = _mock_exercise()
        out = exercise_to_out(ex, translation_map=None)
        assert out.translation is None

    def test_empty_translation_map_yields_none_translation(self) -> None:
        ex = _mock_exercise()
        out = exercise_to_out(ex, translation_map={})
        assert out.translation is None


# ---------------------------------------------------------------------------
# Translation map — non-options fields
# ---------------------------------------------------------------------------


class TestExerciseToOutTranslationNonOptions:
    def test_question_field_translated(self) -> None:
        ex = _mock_exercise()
        out = exercise_to_out(ex, translation_map={"question": "¿Q?"})
        assert out.translation == {"question": "¿Q?"}

    def test_hint_field_translated(self) -> None:
        ex = _mock_exercise(hint="try again")
        out = exercise_to_out(ex, translation_map={"hint": "inténtalo de nuevo"})
        assert out.translation == {"hint": "inténtalo de nuevo"}

    def test_multiple_non_options_fields(self) -> None:
        ex = _mock_exercise(content="Read this.")
        out = exercise_to_out(
            ex,
            translation_map={
                "question": "Lee esto.",
                "content": "Lee este párrafo.",
            },
        )
        assert out.translation == {
            "question": "Lee esto.",
            "content": "Lee este párrafo.",
        }


# ---------------------------------------------------------------------------
# Translation map — options field (JSON-encoded)
# ---------------------------------------------------------------------------


class TestExerciseToOutTranslationOptions:
    def test_options_json_parsed_and_merged(self) -> None:
        ex = _mock_exercise()
        payload = {"meaning": "enviar", "word_type": "verbo"}
        out = exercise_to_out(ex, translation_map={"options": json.dumps(payload)})
        assert out.translation == payload

    def test_options_json_merged_with_other_fields(self) -> None:
        ex = _mock_exercise()
        payload = {"meaning": "enviar"}
        out = exercise_to_out(
            ex,
            translation_map={
                "question": "la pregunta",
                "options": json.dumps(payload),
            },
        )
        assert out.translation is not None
        assert out.translation["question"] == "la pregunta"
        assert out.translation["meaning"] == "enviar"

    def test_options_invalid_json_is_silently_skipped(self) -> None:
        ex = _mock_exercise()
        out = exercise_to_out(
            ex, translation_map={"question": "Q", "options": "not-json{{"}
        )
        assert out.translation is not None
        # "options" key must not appear; only the valid fields should survive
        assert "options" not in out.translation
        assert out.translation["question"] == "Q"

    def test_options_non_string_value_is_silently_skipped(self) -> None:
        """translation_map values are strings; but guard against TypeError too."""
        ex = _mock_exercise()
        # Force a TypeError by passing a non-string via cast bypass
        out = exercise_to_out(
            ex,
            translation_map={"options": None},  # type: ignore[dict-item]
        )
        # Should not raise; options entry silently skipped
        assert out.translation == {} or out.translation is None


# ---------------------------------------------------------------------------
# Reorder-words shuffle path
# ---------------------------------------------------------------------------


class TestExerciseToOutReorderWords:
    def test_words_list_is_returned(self) -> None:
        words = ["The", "pull", "request", "is", "ready"]
        ex = _mock_exercise(
            ex_type=ExerciseType.REORDER_WORDS,
            options={"words": words},
        )
        out = exercise_to_out(ex)
        assert out.options is not None
        assert set(out.options["words"]) == set(words)
        assert len(out.options["words"]) == len(words)

    def test_reorder_words_preserves_extra_options_keys(self) -> None:
        words = ["Go", "fix", "it"]
        ex = _mock_exercise(
            ex_type=ExerciseType.REORDER_WORDS,
            options={"words": words, "lang": "en"},
        )
        out = exercise_to_out(ex)
        assert out.options is not None
        assert out.options["lang"] == "en"

    def test_non_reorder_type_options_not_shuffled(self) -> None:
        opts = {"words": ["a", "b", "c"]}
        ex = _mock_exercise(ex_type=ExerciseType.FILL_GAP, options=opts)
        out = exercise_to_out(ex)
        # options returned as-is (same object reference)
        assert out.options == opts

    def test_reorder_words_without_words_key_is_unchanged(self) -> None:
        opts = {"something_else": [1, 2, 3]}
        ex = _mock_exercise(
            ex_type=ExerciseType.REORDER_WORDS,
            options=opts,
        )
        out = exercise_to_out(ex)
        assert out.options == opts


# ---------------------------------------------------------------------------
# audio_url field
# ---------------------------------------------------------------------------


class TestExerciseToOutAudioUrl:
    def test_audio_url_none_by_default(self) -> None:
        ex = _mock_exercise()
        out = exercise_to_out(ex)
        assert out.audio_url is None

    def test_audio_url_passed_through_when_set(self) -> None:
        url = "https://cdn.lingua-e.com/sounds/exercises/hello.mp3"
        ex = _mock_exercise(audio_url=url)
        out = exercise_to_out(ex)
        assert out.audio_url == url

    def test_audio_url_none_explicit(self) -> None:
        ex = _mock_exercise(audio_url=None)
        out = exercise_to_out(ex)
        assert out.audio_url is None

    def test_audio_url_present_alongside_other_fields(self) -> None:
        url = "https://cdn.lingua-e.com/sounds/exercises/good_morning.mp3"
        ex = _mock_exercise(
            ex_type=ExerciseType.LISTEN_AND_REPEAT,
            content="Good morning.",
            audio_url=url,
        )
        out = exercise_to_out(ex)
        assert out.audio_url == url
        assert out.content == "Good morning."
        assert out.type == ExerciseType.LISTEN_AND_REPEAT
