"""
Load tests for the Lingua-e API.

Usage (run from backend/):
    # Interactive web UI — open http://localhost:8089
    .venv/bin/locust -f tests/load/locustfile.py --host http://localhost:8000

    # Headless — 50 users, ramp up 5/s, run 60 s
    .venv/bin/locust -f tests/load/locustfile.py --host http://localhost:8000 \
        --headless -u 50 -r 5 -t 60s --html tests/load/report.html

User types
----------
BrowsingUser   — unauthenticated visitor exploring topics/lessons (40 %)
ActiveLearner  — logged-in user doing a lesson loop            (50 %)
LeaderboardChecker — lightweight poll of the leaderboard       (10 %)

Bottleneck hints
----------------
The DB pool is capped at pool_size=10 + max_overflow=20 = 30 connections.
Watch for response-time spikes on POST /submit (writes + referral check + scoring)
and GET /leaderboard (full-table sort). Those are the two most DB-heavy paths.

When the test runs, Locust prints per-endpoint P50/P95/P99 latency and failure
rate. Failures on submit/exercises are the first sign the pool is saturating.
"""

import random

from locust import HttpUser, between, task


# ---------------------------------------------------------------------------
# Shared fixtures — replace with slugs/IDs that exist in your dev database.
# ---------------------------------------------------------------------------

LESSON_SLUGS = [
    "asking-basic-information-a1-present-simple",
    "talking-about-your-work-a1-your-working-hours",
    "talking-about-your-work-a1-my-routine",
    "daily-standup-a1-blockers",
    "daily-standup-a1-no-blockers",
]

EXERCISE_ID = "2208686a-a178-4e28-88cc-0a7ab3d301a8"

TOPIC_SLUGS = [
    "greetings-and-introductions-a1",
    "asking-basic-information-a1",
]


# ---------------------------------------------------------------------------
# Test users — email/password accounts that exist in your dev database.
# ---------------------------------------------------------------------------

TEST_USERS = [
    {"email": "loadtest1@example.com", "password": "Loadtest1!"},
    {"email": "loadtest2@example.com", "password": "Loadtest2!"},
    {"email": "loadtest3@example.com", "password": "Loadtest3!"},
]


# ---------------------------------------------------------------------------
# User classes
# ---------------------------------------------------------------------------


class BrowsingUser(HttpUser):
    """Unauthenticated visitor — explores public content.

    Simulates someone who lands on the app, browses topics and lesson previews,
    but has not signed in. These requests are read-only and should be fast.
    Expected bottleneck: none individually, but they still consume DB connections.
    """

    weight = 40
    wait_time = between(1, 3)

    @task(3)
    def list_topics(self) -> None:
        self.client.get("/api/v1/topics", name="/api/v1/topics")

    @task(2)
    def list_lessons_for_topic(self) -> None:
        slug = random.choice(TOPIC_SLUGS)
        self.client.get(
            f"/api/v1/topics/{slug}/lessons",
            name="/api/v1/topics/{slug}/lessons",
        )

    @task(2)
    def preview_lesson_exercises(self) -> None:
        slug = random.choice(LESSON_SLUGS)
        self.client.get(
            f"/api/v1/lessons/{slug}/exercises",
            name="/api/v1/lessons/{slug}/exercises (anon)",
        )

    @task(1)
    def leaderboard_alltime(self) -> None:
        self.client.get(
            "/api/v1/leaderboard?period=all_time",
            name="/api/v1/leaderboard?period=all_time",
        )

    @task(1)
    def leaderboard_weekly(self) -> None:
        self.client.get(
            "/api/v1/leaderboard?period=weekly",
            name="/api/v1/leaderboard?period=weekly",
        )


class ActiveLearner(HttpUser):
    """Authenticated user completing exercises.

    Logs in once on_start, then loops: load a lesson, submit answers, check
    progress and streak. This is the heaviest user type — each submit does
    multiple DB writes (attempt + scoring + optional referral reward).

    Expected bottleneck: POST /submit and GET /progress/me when pool saturates.
    """

    weight = 50
    wait_time = between(2, 5)

    token: str = ""

    def on_start(self) -> None:
        credentials = random.choice(TEST_USERS)
        with self.client.post(
            "/api/v1/auth/login",
            json=credentials,
            name="/api/v1/auth/login",
            catch_response=True,
        ) as resp:
            if resp.status_code == 200:
                self.token = resp.json().get("access_token", "")
            else:
                resp.failure(f"Login failed: {resp.status_code}")

    def _auth(self) -> dict[str, str]:
        return {"Authorization": f"Bearer {self.token}"}

    @task(4)
    def load_lesson(self) -> None:
        slug = random.choice(LESSON_SLUGS)
        self.client.get(
            f"/api/v1/lessons/{slug}/exercises",
            headers=self._auth(),
            name="/api/v1/lessons/{slug}/exercises (auth)",
        )

    @task(5)
    def submit_exercise(self) -> None:
        """Submit a fixed exercise with a plausible answer.

        Replace EXERCISE_ID with a real UUID from your dev database.
        Submitting with the wrong answer is intentional — we're testing
        throughput, not correctness.
        """
        self.client.post(
            f"/api/v1/exercises/{EXERCISE_ID}/submit",
            json={"user_answer": "hello"},
            headers=self._auth(),
            name="/api/v1/exercises/{id}/submit",
        )

    @task(2)
    def check_progress(self) -> None:
        self.client.get(
            "/api/v1/progress/me",
            headers=self._auth(),
            name="/api/v1/progress/me",
        )

    @task(2)
    def check_streak(self) -> None:
        self.client.get(
            "/api/v1/streaks/me",
            headers=self._auth(),
            name="/api/v1/streaks/me",
        )

    @task(1)
    def check_me(self) -> None:
        self.client.get(
            "/api/v1/auth/me",
            headers=self._auth(),
            name="/api/v1/auth/me",
        )


class LeaderboardChecker(HttpUser):
    """User who polls the leaderboard frequently.

    The leaderboard sorts all users by score — potentially an expensive query
    as the user table grows. This class isolates that pattern to measure its
    impact at scale.
    """

    weight = 10
    wait_time = between(5, 15)

    @task(2)
    def leaderboard_alltime(self) -> None:
        self.client.get(
            "/api/v1/leaderboard?period=all_time",
            name="/api/v1/leaderboard?period=all_time",
        )

    @task(1)
    def leaderboard_weekly(self) -> None:
        self.client.get(
            "/api/v1/leaderboard?period=weekly",
            name="/api/v1/leaderboard?period=weekly",
        )
