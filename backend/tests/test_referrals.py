"""Referral endpoint and reward logic tests."""

import uuid
from datetime import datetime, timedelta, timezone

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user, get_optional_user
from app.main import app
from app.models.attempt import Attempt
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.referral import Referral
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.topic import Topic
from app.models.user import CEFRLevel, SubscriptionStatus, User
from app.services.auth import hash_password


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _make_user(db: Session, email: str, referral_code: str | None = None) -> User:
    u = User(
        email=email,
        password_hash=hash_password("password1"),
        subscription_status=SubscriptionStatus.FREE,
        level=CEFRLevel.A1,
        referral_code=referral_code,
    )
    db.add(u)
    db.flush()
    return u


def _make_trial(db: Session, user: User, days_left: int = 7) -> Subscription:
    now = datetime.now(timezone.utc)
    sub = Subscription(
        user_id=user.id,
        status=SubscriptionStatusEnum.TRIAL,
        provider="trial",
        provider_subscription_id=f"trial-{user.id}",
        start_date=now,
        end_date=now + timedelta(days=days_left),
    )
    db.add(sub)
    db.flush()
    return sub


def _make_referral(db: Session, referrer: User, referred: User) -> Referral:
    ref = Referral(referrer_id=referrer.id, referred_id=referred.id)
    db.add(ref)
    db.flush()
    return ref


def _make_exercise(db: Session, lesson: Lesson) -> Exercise:
    ex = Exercise(
        lesson_id=lesson.id,
        question="Fill in: She ___ the bug.",
        correct_answer="fixed",
        type=ExerciseType.FILL_GAP,
    )
    db.add(ex)
    db.flush()
    return ex


def _make_lesson(db: Session) -> Lesson:
    topic = Topic(
        title="Referral Topic",
        slug="referral-topic",
        order_index=99,
        level=CEFRLevel.A1,
    )
    db.add(topic)
    db.flush()
    lesson = Lesson(
        topic_id=topic.id,
        title="Referral Lesson",
        slug="referral-lesson",
        difficulty_level=1,
    )
    db.add(lesson)
    db.flush()
    return lesson


def _client_for(db: Session, user: User) -> TestClient:
    def override_db():
        yield db

    def override_user():
        return user

    app.dependency_overrides[get_current_user] = override_user
    app.dependency_overrides[get_optional_user] = override_user
    from app.database import get_db

    app.dependency_overrides[get_db] = override_db
    return TestClient(app)


# ---------------------------------------------------------------------------
# GET /api/v1/referrals/me
# ---------------------------------------------------------------------------


class TestGetReferralStats:
    def test_returns_stats_for_user_with_code(self, db: Session) -> None:
        referrer = _make_user(db, "ref@example.com", referral_code="MYCODE1")
        referred = _make_user(db, "referred@example.com")
        ref = _make_referral(db, referrer, referred)
        ref.rewarded_at = datetime.now(timezone.utc)
        db.flush()

        referred2 = _make_user(db, "referred2@example.com")
        _make_referral(db, referrer, referred2)  # not rewarded

        client = _client_for(db, referrer)
        try:
            resp = client.get("/api/v1/referrals/me")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["referral_code"] == "MYCODE1"
        assert "MYCODE1" in data["referral_link"]
        assert data["total_referred"] == 2
        assert data["total_rewarded"] == 1

    def test_generates_code_when_missing(self, auth_db: Session) -> None:
        user = _make_user(auth_db, "nocode@example.com", referral_code=None)
        auth_db.commit()

        client = _client_for(auth_db, user)
        try:
            resp = client.get("/api/v1/referrals/me")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["referral_code"]
        assert data["referral_code"] in data["referral_link"]

    def test_zero_referrals(self, db: Session) -> None:
        user = _make_user(db, "zero@example.com", referral_code="ZERO123")

        client = _client_for(db, user)
        try:
            resp = client.get("/api/v1/referrals/me")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["total_referred"] == 0
        assert data["total_rewarded"] == 0


# ---------------------------------------------------------------------------
# POST /api/v1/referrals/claim
# ---------------------------------------------------------------------------


class TestClaimReferral:
    def test_claim_creates_referral_row(self, auth_db: Session) -> None:
        referrer = _make_user(auth_db, "referrer@example.com", referral_code="REFCODE1")
        new_user = _make_user(auth_db, "newuser@example.com")
        auth_db.commit()

        def override_db():
            yield auth_db

        def override_user():
            return new_user

        app.dependency_overrides[get_db] = override_db
        app.dependency_overrides[get_current_user] = override_user
        try:
            with TestClient(app) as client:
                resp = client.post(
                    "/api/v1/referrals/claim",
                    json={"referred_by": "REFCODE1"},
                )
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 204
        row = (
            auth_db.query(Referral).filter(Referral.referred_id == new_user.id).first()
        )
        assert row is not None
        assert row.referrer_id == referrer.id

    def test_claim_idempotent_if_already_referred(self, auth_db: Session) -> None:
        referrer = _make_user(auth_db, "ref2@example.com", referral_code="REFCODE2")
        new_user = _make_user(auth_db, "newuser2@example.com")
        _make_referral(auth_db, referrer, new_user)
        auth_db.commit()

        def override_db():
            yield auth_db

        def override_user():
            return new_user

        app.dependency_overrides[get_db] = override_db
        app.dependency_overrides[get_current_user] = override_user
        try:
            with TestClient(app) as client:
                resp = client.post(
                    "/api/v1/referrals/claim",
                    json={"referred_by": "REFCODE2"},
                )
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 204
        count = (
            auth_db.query(Referral).filter(Referral.referred_id == new_user.id).count()
        )
        assert count == 1

    def test_claim_invalid_code_returns_400(self, auth_db: Session) -> None:
        new_user = _make_user(auth_db, "newuser3@example.com")
        auth_db.commit()

        def override_db():
            yield auth_db

        def override_user():
            return new_user

        app.dependency_overrides[get_db] = override_db
        app.dependency_overrides[get_current_user] = override_user
        try:
            with TestClient(app) as client:
                resp = client.post(
                    "/api/v1/referrals/claim",
                    json={"referred_by": "BADCODE"},
                )
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 400

    def test_claim_self_referral_returns_400(self, auth_db: Session) -> None:
        user = _make_user(auth_db, "self@example.com", referral_code="SELF123")
        auth_db.commit()

        def override_db():
            yield auth_db

        def override_user():
            return user

        app.dependency_overrides[get_db] = override_db
        app.dependency_overrides[get_current_user] = override_user
        try:
            with TestClient(app) as client:
                resp = client.post(
                    "/api/v1/referrals/claim",
                    json={"referred_by": "SELF123"},
                )
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 400


# ---------------------------------------------------------------------------
# Signup reward — referred user gets +7 days immediately at registration
# ---------------------------------------------------------------------------


class TestSignupReferralReward:
    def test_referred_user_gets_extra_week_on_signup(self, auth_db: Session) -> None:
        _make_user(auth_db, "refcode@example.com", referral_code="SIGNUP01")
        auth_db.commit()

        def override_db():
            yield auth_db

        app.dependency_overrides[get_db] = override_db
        try:
            with TestClient(app) as client:
                resp = client.post(
                    "/api/v1/auth/register",
                    json={
                        "email": "newdev@example.com",
                        "password": "password1",
                        "name": "New Dev",
                        "referred_by": "SIGNUP01",
                    },
                )
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 201

        new_user_id = uuid.UUID(resp.json()["user"]["id"])
        trial = (
            auth_db.query(Subscription)
            .filter(
                Subscription.user_id == new_user_id,
                Subscription.status == SubscriptionStatusEnum.TRIAL,
            )
            .first()
        )
        assert trial is not None
        assert trial.end_date is not None
        # Standard trial is 7 days; with referral bonus it should be 14 days
        days_remaining = (
            trial.end_date - datetime.now(timezone.utc)
        ).total_seconds() / 86400
        assert days_remaining > 13  # at least 13 days remaining (14 - epsilon)


# ---------------------------------------------------------------------------
# Referrer reward — triggered on referred user's first exercise submission
# ---------------------------------------------------------------------------


class TestReferralReward:
    def test_first_submission_rewards_referrer(self, auth_db: Session) -> None:
        referrer = _make_user(
            auth_db, "referrer_r@example.com", referral_code="REWARD1"
        )
        referrer.subscription_status = SubscriptionStatus.TRIAL
        referrer_trial = _make_trial(auth_db, referrer, days_left=7)
        referrer_original_end = referrer_trial.end_date

        referred = _make_user(auth_db, "referred_r@example.com")
        referred.subscription_status = SubscriptionStatus.TRIAL
        _make_trial(
            auth_db, referred, days_left=14
        )  # already has 2-week trial from signup
        _make_referral(auth_db, referrer, referred)

        lesson = _make_lesson(auth_db)
        exercise = _make_exercise(auth_db, lesson)
        auth_db.commit()

        def override_db():
            yield auth_db

        def override_user():
            return referred

        app.dependency_overrides[get_db] = override_db
        app.dependency_overrides[get_current_user] = override_user
        try:
            with TestClient(app) as client:
                resp = client.post(
                    f"/api/v1/exercises/{exercise.id}/submit",
                    json={"user_answer": "fixed"},
                )
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200

        # Referrer gets +7 days on first exercise
        auth_db.refresh(referrer_trial)
        assert referrer_trial.end_date is not None
        assert referrer_original_end is not None
        assert referrer_trial.end_date > referrer_original_end + timedelta(days=6)

        ref_row = (
            auth_db.query(Referral).filter(Referral.referred_id == referred.id).first()
        )
        assert ref_row is not None
        assert ref_row.rewarded_at is not None

    def test_second_submission_does_not_reward_again(self, auth_db: Session) -> None:
        referrer = _make_user(auth_db, "ref2r@example.com", referral_code="REWARD2")
        referrer.subscription_status = SubscriptionStatus.TRIAL
        trial = _make_trial(auth_db, referrer, days_left=7)

        referred = _make_user(auth_db, "referred2r@example.com")
        _make_referral(auth_db, referrer, referred)

        lesson = _make_lesson(auth_db)
        exercise = _make_exercise(auth_db, lesson)

        # Pre-existing attempt — not the first submission
        prior = Attempt(
            user_id=referred.id,
            exercise_id=exercise.id,
            user_answer="wrong",
            is_correct=False,
        )
        auth_db.add(prior)
        auth_db.commit()

        end_before = trial.end_date

        def override_db():
            yield auth_db

        def override_user():
            return referred

        app.dependency_overrides[get_db] = override_db
        app.dependency_overrides[get_current_user] = override_user
        try:
            with TestClient(app) as client:
                client.post(
                    f"/api/v1/exercises/{exercise.id}/submit",
                    json={"user_answer": "fixed"},
                )
        finally:
            app.dependency_overrides.clear()

        auth_db.refresh(trial)
        assert trial.end_date == end_before

    def test_no_reward_when_referrer_has_no_trial(self, auth_db: Session) -> None:
        referrer = _make_user(auth_db, "notrial@example.com", referral_code="REWARD3")
        # No TRIAL subscription created

        referred = _make_user(auth_db, "referred3r@example.com")
        _make_referral(auth_db, referrer, referred)

        lesson = _make_lesson(auth_db)
        exercise = _make_exercise(auth_db, lesson)
        auth_db.commit()

        def override_db():
            yield auth_db

        def override_user():
            return referred

        app.dependency_overrides[get_db] = override_db
        app.dependency_overrides[get_current_user] = override_user
        try:
            with TestClient(app) as client:
                resp = client.post(
                    f"/api/v1/exercises/{exercise.id}/submit",
                    json={"user_answer": "fixed"},
                )
        finally:
            app.dependency_overrides.clear()

        # Request still succeeds — reward is best-effort
        assert resp.status_code == 200
        ref_row = (
            auth_db.query(Referral).filter(Referral.referred_id == referred.id).first()
        )
        assert ref_row is not None
        # rewarded_at stays None since no trial sub to extend
        assert ref_row.rewarded_at is None

    def test_reward_reactivates_expired_referrer(self, auth_db: Session) -> None:
        referrer = _make_user(auth_db, "expired@example.com", referral_code="REWARD4")
        referrer.subscription_status = SubscriptionStatus.FREE  # trial lapsed

        now = datetime.now(timezone.utc)
        trial = Subscription(
            user_id=referrer.id,
            status=SubscriptionStatusEnum.TRIAL,
            provider="trial",
            provider_subscription_id=f"trial-{referrer.id}",
            start_date=now - timedelta(days=14),
            end_date=now - timedelta(days=1),  # already expired
        )
        auth_db.add(trial)
        auth_db.flush()

        referred = _make_user(auth_db, "referred4r@example.com")
        referred.subscription_status = SubscriptionStatus.TRIAL
        _make_trial(auth_db, referred, days_left=7)
        _make_referral(auth_db, referrer, referred)

        lesson = _make_lesson(auth_db)
        exercise = _make_exercise(auth_db, lesson)
        auth_db.commit()

        def override_db():
            yield auth_db

        def override_user():
            return referred

        app.dependency_overrides[get_db] = override_db
        app.dependency_overrides[get_current_user] = override_user
        try:
            with TestClient(app) as client:
                client.post(
                    f"/api/v1/exercises/{exercise.id}/submit",
                    json={"user_answer": "fixed"},
                )
        finally:
            app.dependency_overrides.clear()

        auth_db.refresh(referrer)
        auth_db.refresh(trial)
        assert referrer.subscription_status == SubscriptionStatus.TRIAL
        assert trial.end_date is not None
        assert trial.end_date > now


# ---------------------------------------------------------------------------
# End-to-end: full referral flow through HTTP endpoints
# ---------------------------------------------------------------------------


class TestReferralEndToEnd:
    """
    Full happy-path flow:
      1. Alice registers  → gets 7-day trial + unique referral code
      2. Bob registers with Alice's code → gets 14-day trial immediately
      3. Alice's stats show 1 invited, 0 rewarded
      4. Bob submits his first exercise → Alice gets +7 days (14-day trial)
      5. Alice's stats show 1 invited, 1 rewarded
      6. Bob submits a second exercise → Alice's trial does NOT grow again
    """

    def test_full_referral_flow(self, auth_db: Session) -> None:
        # ── shared exercise content ──────────────────────────────────────────
        topic = Topic(
            title="E2E Topic",
            slug="e2e-referral-topic",
            order_index=50,
            level=CEFRLevel.A1,
        )
        auth_db.add(topic)
        auth_db.flush()
        lesson = Lesson(
            topic_id=topic.id,
            title="E2E Lesson",
            slug="e2e-referral-lesson",
            difficulty_level=1,
        )
        auth_db.add(lesson)
        auth_db.flush()
        exercise = Exercise(
            lesson_id=lesson.id,
            question="She ___ the PR.",
            correct_answer="merged",
            type=ExerciseType.FILL_GAP,
        )
        auth_db.add(exercise)
        auth_db.commit()

        # ── 1. Alice registers ───────────────────────────────────────────────
        app.dependency_overrides[get_db] = lambda: (yield auth_db)
        with TestClient(app) as client:
            alice_resp = client.post(
                "/api/v1/auth/register",
                json={
                    "email": "alice@example.com",
                    "password": "password1",
                    "name": "Alice",
                },
            )
        app.dependency_overrides.clear()

        assert alice_resp.status_code == 201
        alice_data = alice_resp.json()
        alice_token = alice_data["access_token"]
        alice_code = alice_data["user"]["referral_code"]
        assert alice_code, "Alice must have a referral code after registration"

        alice_trial = (
            auth_db.query(Subscription)
            .filter(
                Subscription.user_id == uuid.UUID(alice_data["user"]["id"]),
                Subscription.status == SubscriptionStatusEnum.TRIAL,
            )
            .first()
        )
        assert alice_trial is not None
        assert alice_trial.end_date is not None
        alice_trial_days = (
            alice_trial.end_date - datetime.now(timezone.utc)
        ).total_seconds() / 86400
        assert 6 < alice_trial_days < 8, "Alice should have ~7 days trial"

        # ── 2. Bob registers with Alice's referral code ──────────────────────
        app.dependency_overrides[get_db] = lambda: (yield auth_db)
        with TestClient(app) as client:
            bob_resp = client.post(
                "/api/v1/auth/register",
                json={
                    "email": "bob@example.com",
                    "password": "password1",
                    "name": "Bob",
                    "referred_by": alice_code,
                },
            )
        app.dependency_overrides.clear()

        assert bob_resp.status_code == 201
        bob_data = bob_resp.json()
        bob_token = bob_data["access_token"]
        bob_id = uuid.UUID(bob_data["user"]["id"])

        bob_trial = (
            auth_db.query(Subscription)
            .filter(
                Subscription.user_id == bob_id,
                Subscription.status == SubscriptionStatusEnum.TRIAL,
            )
            .first()
        )
        assert bob_trial is not None
        assert bob_trial.end_date is not None
        bob_trial_days = (
            bob_trial.end_date - datetime.now(timezone.utc)
        ).total_seconds() / 86400
        assert bob_trial_days > 13, (
            "Bob should have ~14 days trial (7 + 7 referral bonus)"
        )

        # ── 3. Alice's stats: 1 invited, 0 rewarded ─────────────────────────
        app.dependency_overrides[get_db] = lambda: (yield auth_db)
        with TestClient(app) as client:
            stats_resp = client.get(
                "/api/v1/referrals/me",
                headers={"Authorization": f"Bearer {alice_token}"},
            )
        app.dependency_overrides.clear()

        assert stats_resp.status_code == 200
        stats = stats_resp.json()
        assert stats["total_referred"] == 1
        assert stats["total_rewarded"] == 0

        # ── 4. Bob submits his first exercise ────────────────────────────────
        alice_end_before = alice_trial.end_date

        app.dependency_overrides[get_db] = lambda: (yield auth_db)
        with TestClient(app) as client:
            submit_resp = client.post(
                f"/api/v1/exercises/{exercise.id}/submit",
                json={"user_answer": "merged"},
                headers={"Authorization": f"Bearer {bob_token}"},
            )
        app.dependency_overrides.clear()

        assert submit_resp.status_code == 200

        auth_db.refresh(alice_trial)
        assert alice_trial.end_date is not None
        assert alice_trial.end_date > alice_end_before + timedelta(days=6), (
            "Alice should get +7 days after Bob's first exercise"
        )

        # ── 5. Alice's stats: 1 invited, 1 rewarded ─────────────────────────
        app.dependency_overrides[get_db] = lambda: (yield auth_db)
        with TestClient(app) as client:
            stats_resp2 = client.get(
                "/api/v1/referrals/me",
                headers={"Authorization": f"Bearer {alice_token}"},
            )
        app.dependency_overrides.clear()

        assert stats_resp2.status_code == 200
        stats2 = stats_resp2.json()
        assert stats2["total_referred"] == 1
        assert stats2["total_rewarded"] == 1

        # ── 6. Bob submits a second exercise — Alice's trial does not grow ───
        alice_end_after_reward = alice_trial.end_date

        app.dependency_overrides[get_db] = lambda: (yield auth_db)
        with TestClient(app) as client:
            client.post(
                f"/api/v1/exercises/{exercise.id}/submit",
                json={"user_answer": "merged"},
                headers={"Authorization": f"Bearer {bob_token}"},
            )
        app.dependency_overrides.clear()

        auth_db.refresh(alice_trial)
        assert alice_trial.end_date == alice_end_after_reward, (
            "Alice's trial must not grow on Bob's second submission"
        )
