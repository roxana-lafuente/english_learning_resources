"""
Tests for the exercise endpoints and validation logic.

Coverage:
  GET  /api/v1/lessons/{lesson_id}/exercises
  GET  /api/v1/exercises/{exercise_id}
  POST /api/v1/exercises/{exercise_id}/submit

One correct + one incorrect submission is tested for every exercise type.
"""

import uuid

from fastapi.testclient import TestClient

from app.models.exercise import Exercise
from app.models.lesson import Lesson


# ---------------------------------------------------------------------------
# GET /api/v1/lessons/{lesson_id}/exercises
# ---------------------------------------------------------------------------

class TestListExercises:
    def test_returns_exercises_for_lesson(
        self, client: TestClient, lesson: Lesson, fill_gap_exercise: Exercise
    ):
        resp = client.get(f"/api/v1/lessons/{lesson.id}/exercises")
        assert resp.status_code == 200
        data = resp.json()
        assert data["total"] == 1
        assert data["exercises"][0]["id"] == str(fill_gap_exercise.id)

    def test_does_not_expose_correct_answer(
        self, client: TestClient, lesson: Lesson, fill_gap_exercise: Exercise
    ):
        resp = client.get(f"/api/v1/lessons/{lesson.id}/exercises")
        exercise = resp.json()["exercises"][0]
        assert "correct_answer" not in exercise

    def test_returns_empty_for_unknown_lesson(self, client: TestClient):
        resp = client.get(f"/api/v1/lessons/{uuid.uuid4()}/exercises")
        assert resp.status_code == 200
        assert resp.json()["total"] == 0



# ---------------------------------------------------------------------------
# GET /api/v1/exercises/{exercise_id}
# ---------------------------------------------------------------------------

class TestGetExercise:
    def test_returns_exercise(
        self, client: TestClient, fill_gap_exercise: Exercise
    ):
        resp = client.get(f"/api/v1/exercises/{fill_gap_exercise.id}")
        assert resp.status_code == 200
        assert resp.json()["id"] == str(fill_gap_exercise.id)

    def test_does_not_expose_correct_answer(
        self, client: TestClient, fill_gap_exercise: Exercise
    ):
        resp = client.get(f"/api/v1/exercises/{fill_gap_exercise.id}")
        assert "correct_answer" not in resp.json()

    def test_returns_404_for_unknown_id(self, client: TestClient):
        resp = client.get(f"/api/v1/exercises/{uuid.uuid4()}")
        assert resp.status_code == 404



# ---------------------------------------------------------------------------
# POST /api/v1/exercises/{exercise_id}/submit
# ---------------------------------------------------------------------------

class TestSubmitAnswer:
    def _submit(self, client: TestClient, exercise: Exercise, answer: str):
        return client.post(
            f"/api/v1/exercises/{exercise.id}/submit",
            json={"user_answer": answer},
        )

    def test_returns_404_for_unknown_exercise(self, client: TestClient):
        resp = client.post(
            f"/api/v1/exercises/{uuid.uuid4()}/submit",
            json={"user_answer": "anything"},
        )
        assert resp.status_code == 404

    def test_response_always_includes_correct_answer(
        self, client: TestClient, fill_gap_exercise: Exercise
    ):
        resp = self._submit(client, fill_gap_exercise, "wrong")
        assert "correct_answer" in resp.json()

    def test_hint_omitted_on_correct_answer(
        self, client: TestClient, fill_gap_exercise: Exercise
    ):
        resp = self._submit(client, fill_gap_exercise, "going")
        assert resp.json()["hint"] is None

    def test_hint_included_on_wrong_answer(
        self, client: TestClient, fill_gap_exercise: Exercise
    ):
        resp = self._submit(client, fill_gap_exercise, "wrong")
        assert resp.json()["hint"] is not None

    # --- fill_gap ---

    def test_fill_gap_correct(self, client: TestClient, fill_gap_exercise: Exercise):
        resp = self._submit(client, fill_gap_exercise, "going")
        assert resp.json()["is_correct"] is True

    def test_fill_gap_correct_case_insensitive(
        self, client: TestClient, fill_gap_exercise: Exercise
    ):
        resp = self._submit(client, fill_gap_exercise, "  GOING  ")
        assert resp.json()["is_correct"] is True

    def test_fill_gap_incorrect(self, client: TestClient, fill_gap_exercise: Exercise):
        resp = self._submit(client, fill_gap_exercise, "gone")
        assert resp.json()["is_correct"] is False

    # --- multiple_choice ---

    def test_multiple_choice_correct(
        self, client: TestClient, multiple_choice_exercise: Exercise
    ):
        resp = self._submit(client, multiple_choice_exercise, "b")
        assert resp.json()["is_correct"] is True

    def test_multiple_choice_correct_case_insensitive(
        self, client: TestClient, multiple_choice_exercise: Exercise
    ):
        resp = self._submit(client, multiple_choice_exercise, "B")
        assert resp.json()["is_correct"] is True

    def test_multiple_choice_incorrect(
        self, client: TestClient, multiple_choice_exercise: Exercise
    ):
        resp = self._submit(client, multiple_choice_exercise, "a")
        assert resp.json()["is_correct"] is False

    # --- reading ---

    def test_reading_correct(self, client: TestClient, reading_exercise: Exercise):
        resp = self._submit(client, reading_exercise, "progress, plans, and blockers")
        assert resp.json()["is_correct"] is True

    def test_reading_incorrect(self, client: TestClient, reading_exercise: Exercise):
        resp = self._submit(client, reading_exercise, "blockers only")
        assert resp.json()["is_correct"] is False

    # --- listen_and_type ---

    def test_listen_and_type_correct(
        self, client: TestClient, listen_and_type_exercise: Exercise
    ):
        resp = self._submit(
            client, listen_and_type_exercise, "The pull request is ready for review"
        )
        assert resp.json()["is_correct"] is True

    def test_listen_and_type_ignores_punctuation(
        self, client: TestClient, listen_and_type_exercise: Exercise
    ):
        resp = self._submit(
            client, listen_and_type_exercise, "The pull request is ready for review."
        )
        assert resp.json()["is_correct"] is True

    def test_listen_and_type_incorrect(
        self, client: TestClient, listen_and_type_exercise: Exercise
    ):
        resp = self._submit(client, listen_and_type_exercise, "The pull request is merged")
        assert resp.json()["is_correct"] is False

    # --- reorder_words ---

    def test_reorder_words_correct(
        self, client: TestClient, reorder_words_exercise: Exercise
    ):
        resp = self._submit(
            client, reorder_words_exercise, "The pull request is ready for review"
        )
        assert resp.json()["is_correct"] is True

    def test_reorder_words_ignores_extra_spaces(
        self, client: TestClient, reorder_words_exercise: Exercise
    ):
        resp = self._submit(
            client, reorder_words_exercise, "The  pull request  is ready for review"
        )
        assert resp.json()["is_correct"] is True

    def test_reorder_words_incorrect(
        self, client: TestClient, reorder_words_exercise: Exercise
    ):
        resp = self._submit(
            client, reorder_words_exercise, "pull The request is ready for review"
        )
        assert resp.json()["is_correct"] is False

    # --- odd_one_out ---

    def test_odd_one_out_correct(
        self, client: TestClient, odd_one_out_exercise: Exercise
    ):
        resp = self._submit(client, odd_one_out_exercise, "standup")
        assert resp.json()["is_correct"] is True

    def test_odd_one_out_correct_case_insensitive(
        self, client: TestClient, odd_one_out_exercise: Exercise
    ):
        resp = self._submit(client, odd_one_out_exercise, "STANDUP")
        assert resp.json()["is_correct"] is True

    def test_odd_one_out_incorrect(
        self, client: TestClient, odd_one_out_exercise: Exercise
    ):
        resp = self._submit(client, odd_one_out_exercise, "commit")
        assert resp.json()["is_correct"] is False

    # --- theory ---

    def test_theory_always_correct(
        self, client: TestClient, theory_exercise: Exercise
    ):
        resp = self._submit(client, theory_exercise, "understood")
        assert resp.json()["is_correct"] is True

    def test_theory_correct_with_any_answer(
        self, client: TestClient, theory_exercise: Exercise
    ):
        resp = self._submit(client, theory_exercise, "anything at all")
        assert resp.json()["is_correct"] is True

    # --- vocabulary ---

    def test_vocabulary_always_correct(
        self, client: TestClient, vocabulary_exercise: Exercise
    ):
        resp = self._submit(client, vocabulary_exercise, "understood")
        assert resp.json()["is_correct"] is True

    def test_vocabulary_correct_with_any_answer(
        self, client: TestClient, vocabulary_exercise: Exercise
    ):
        resp = self._submit(client, vocabulary_exercise, "anything at all")
        assert resp.json()["is_correct"] is True

