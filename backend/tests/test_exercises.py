"""
Tests for the exercise endpoints and validation logic.

Coverage:
  GET  /api/v1/lessons/{lesson_id}/exercises
  GET  /api/v1/exercises/{exercise_id}
  POST /api/v1/exercises/{exercise_id}/submit

One correct + one incorrect submission is tested for every exercise type.
"""

import json
import uuid

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.models.attempt import Attempt
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.translation import Translation, TranslationField, TranslationLanguage
from app.models.user import CEFRLevel, NativeLanguage, SubscriptionStatus, User
from app.services.auth import create_access_token


# ---------------------------------------------------------------------------
# GET /api/v1/lessons/{lesson_id}/exercises
# ---------------------------------------------------------------------------


class TestListExercises:
    def test_returns_exercises_for_lesson(
        self, client: TestClient, lesson: Lesson, fill_gap_exercise: Exercise
    ):
        resp = client.get(f"/api/v1/lessons/{lesson.slug}/exercises")
        assert resp.status_code == 200
        data = resp.json()
        assert data["total"] == 1
        assert data["exercises"][0]["id"] == str(fill_gap_exercise.id)

    def test_does_not_expose_correct_answer(
        self, client: TestClient, lesson: Lesson, fill_gap_exercise: Exercise
    ):
        resp = client.get(f"/api/v1/lessons/{lesson.slug}/exercises")
        exercise = resp.json()["exercises"][0]
        assert "correct_answer" not in exercise

    def test_returns_404_for_unknown_lesson(self, client: TestClient):
        resp = client.get("/api/v1/lessons/nonexistent-lesson-slug/exercises")
        assert resp.status_code == 404


# ---------------------------------------------------------------------------
# GET /api/v1/exercises/{exercise_id}
# ---------------------------------------------------------------------------


class TestGetExercise:
    def test_returns_exercise(self, client: TestClient, fill_gap_exercise: Exercise):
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
        resp = self._submit(
            client, listen_and_type_exercise, "The pull request is merged"
        )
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

    def test_theory_always_correct(self, client: TestClient, theory_exercise: Exercise):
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


# ---------------------------------------------------------------------------
# Translation paths — _translation_map / _bulk_translation_maps
# ---------------------------------------------------------------------------


def _make_es_user(db: Session) -> tuple[User, str]:
    user = User(
        email=f"es-user-{id(db)}@example.com",
        subscription_status=SubscriptionStatus.FREE,
        level=CEFRLevel.A1,
        native_language=NativeLanguage.ES,
    )
    db.add(user)
    db.flush()
    token = create_access_token({"sub": str(user.id)})
    return user, token


def _make_topic_lesson_exercise(db: Session) -> tuple[Topic, Lesson, Exercise]:
    topic = Topic(
        title="Trans Topic",
        slug=f"trans-topic-{id(db)}",
        order_index=55,
        level=CEFRLevel.A1,
    )
    db.add(topic)
    db.flush()
    lesson = Lesson(
        topic_id=topic.id,
        title="Trans Lesson",
        slug=f"trans-lesson-{id(db)}",
        difficulty_level=1,
    )
    db.add(lesson)
    db.flush()
    ex = Exercise(
        lesson_id=lesson.id,
        question="What does 'to ship' mean?",
        correct_answer="understood",
        type=ExerciseType.VOCABULARY,
        options={
            "word_type": "verb",
            "meaning": "To release a product.",
        },
    )
    db.add(ex)
    db.flush()
    return topic, lesson, ex


class TestTranslationPaths:
    """Exercise endpoints with an ES-native A1 user trigger translation logic."""

    def test_list_exercises_returns_translation_for_es_user(
        self, auth_db: Session
    ) -> None:
        from app.database import get_db
        from app.main import app

        _, lesson, ex = _make_topic_lesson_exercise(auth_db)
        _, token = _make_es_user(auth_db)

        translated_options = {"meaning": "Lanzar un producto.", "word_type": "verbo"}
        auth_db.add(
            Translation(
                exercise_id=ex.id,
                language=TranslationLanguage.ES,
                field=TranslationField.OPTIONS,
                translated_text=json.dumps(translated_options),
            )
        )
        auth_db.commit()

        app.dependency_overrides[get_db] = lambda: (yield auth_db)
        try:
            client = TestClient(app, headers={"Authorization": f"Bearer {token}"})
            resp = client.get(f"/api/v1/lessons/{lesson.slug}/exercises")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["language"] == "es"
        ex_data = data["exercises"][0]
        assert ex_data["translation"] is not None
        assert ex_data["translation"]["meaning"] == "Lanzar un producto."

    def test_list_exercises_no_translation_for_non_es_user(
        self, auth_db: Session
    ) -> None:
        from app.database import get_db
        from app.main import app

        _, lesson, _ = _make_topic_lesson_exercise(auth_db)

        # User with no native language — no translation should be served
        user = User(
            email=f"no-lang-{id(auth_db)}@example.com",
            subscription_status=SubscriptionStatus.FREE,
            level=CEFRLevel.A1,
        )
        auth_db.add(user)
        auth_db.flush()
        token = create_access_token({"sub": str(user.id)})
        auth_db.commit()

        app.dependency_overrides[get_db] = lambda: (yield auth_db)
        try:
            client = TestClient(app, headers={"Authorization": f"Bearer {token}"})
            resp = client.get(f"/api/v1/lessons/{lesson.slug}/exercises")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["language"] is None
        assert data["exercises"][0]["translation"] is None

    def test_get_exercise_returns_translation_for_es_user(
        self, auth_db: Session
    ) -> None:
        from app.database import get_db
        from app.main import app

        _, _, ex = _make_topic_lesson_exercise(auth_db)
        _, token = _make_es_user(auth_db)

        auth_db.add(
            Translation(
                exercise_id=ex.id,
                language=TranslationLanguage.ES,
                field=TranslationField.QUESTION,
                translated_text="¿Qué significa 'lanzar'?",
            )
        )
        auth_db.commit()

        app.dependency_overrides[get_db] = lambda: (yield auth_db)
        try:
            client = TestClient(app, headers={"Authorization": f"Bearer {token}"})
            resp = client.get(f"/api/v1/exercises/{ex.id}")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["translation"] is not None
        assert data["translation"]["question"] == "¿Qué significa 'lanzar'?"


# ---------------------------------------------------------------------------
# Batch / progress behaviour for GET /api/v1/lessons/{lesson_slug}/exercises
# ---------------------------------------------------------------------------


def _make_exercises(db: Session, lesson: Lesson, n: int) -> list[Exercise]:
    """Create n fill-gap exercises in the given lesson."""
    exercises = []
    for i in range(n):
        ex = Exercise(
            lesson_id=lesson.id,
            type=ExerciseType.FILL_GAP,
            question=f"Batch question {i}?",
            correct_answer=f"answer{i}",
        )
        db.add(ex)
        exercises.append(ex)
    db.flush()
    return exercises


def _attempt(db: Session, user_id: uuid.UUID, exercise: Exercise) -> None:
    db.add(
        Attempt(
            user_id=user_id,
            exercise_id=exercise.id,
            user_answer="anything",
            is_correct=True,
        )
    )
    db.flush()


class TestListExercisesBatching:
    def test_unauthenticated_returns_at_most_10(
        self, client: TestClient, db: Session, lesson: Lesson
    ):
        _make_exercises(db, lesson, 12)
        resp = client.get(f"/api/v1/lessons/{lesson.slug}/exercises")
        assert resp.status_code == 200
        data = resp.json()
        assert len(data["exercises"]) == 10
        assert data["total"] == 12

    def test_authenticated_returns_unattempted_first(
        self,
        authed_client: TestClient,
        db: Session,
        lesson: Lesson,
        placeholder_user: User,
    ):
        exercises = _make_exercises(db, lesson, 5)
        # Attempt the first two
        _attempt(db, placeholder_user.id, exercises[0])
        _attempt(db, placeholder_user.id, exercises[1])

        resp = authed_client.get(f"/api/v1/lessons/{lesson.slug}/exercises")
        assert resp.status_code == 200
        data = resp.json()
        returned_ids = {e["id"] for e in data["exercises"]}
        # Should not include already-attempted exercises
        assert str(exercises[0].id) not in returned_ids
        assert str(exercises[1].id) not in returned_ids
        assert data["exercises_attempted"] == 2
        assert data["lesson_complete"] is False

    def test_exercises_attempted_count(
        self,
        authed_client: TestClient,
        db: Session,
        lesson: Lesson,
        placeholder_user: User,
    ):
        exercises = _make_exercises(db, lesson, 4)
        _attempt(db, placeholder_user.id, exercises[0])
        _attempt(db, placeholder_user.id, exercises[2])

        resp = authed_client.get(f"/api/v1/lessons/{lesson.slug}/exercises")
        assert resp.json()["exercises_attempted"] == 2

    def test_lesson_complete_when_all_attempted(
        self,
        authed_client: TestClient,
        db: Session,
        lesson: Lesson,
        placeholder_user: User,
    ):
        exercises = _make_exercises(db, lesson, 3)
        for ex in exercises:
            _attempt(db, placeholder_user.id, ex)

        resp = authed_client.get(f"/api/v1/lessons/{lesson.slug}/exercises")
        data = resp.json()
        assert data["lesson_complete"] is True
        assert data["exercises_attempted"] == 3
        # Still returns exercises (random practice batch)
        assert len(data["exercises"]) == 3

    def test_complete_lesson_batch_capped_at_10(
        self,
        authed_client: TestClient,
        db: Session,
        lesson: Lesson,
        placeholder_user: User,
    ):
        exercises = _make_exercises(db, lesson, 15)
        for ex in exercises:
            _attempt(db, placeholder_user.id, ex)

        resp = authed_client.get(f"/api/v1/lessons/{lesson.slug}/exercises")
        data = resp.json()
        assert data["lesson_complete"] is True
        assert len(data["exercises"]) == 10
