"""Referral endpoint and reward logic tests."""

from datetime import datetime, timedelta, timezone

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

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

    def test_returns_404_when_no_referral_code(self, db: Session) -> None:
        user = _make_user(db, "nocode@example.com", referral_code=None)

        client = _client_for(db, user)
        try:
            resp = client.get("/api/v1/referrals/me")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 404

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

        from app.database import get_db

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

        from app.database import get_db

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

        from app.database import get_db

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

        from app.database import get_db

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
# Reward logic — triggered on first exercise submission
# ---------------------------------------------------------------------------


class TestReferralReward:
    def test_first_submission_rewards_both_users(self, auth_db: Session) -> None:
        referrer = _make_user(
            auth_db, "referrer_r@example.com", referral_code="REWARD1"
        )
        referrer.subscription_status = SubscriptionStatus.PAID
        referrer_trial = _make_trial(auth_db, referrer, days_left=7)
        referrer_original_end = referrer_trial.end_date

        referred = _make_user(auth_db, "referred_r@example.com")
        referred.subscription_status = SubscriptionStatus.PAID
        referred_trial = _make_trial(auth_db, referred, days_left=7)
        referred_original_end = referred_trial.end_date

        _make_referral(auth_db, referrer, referred)

        lesson = _make_lesson(auth_db)
        exercise = _make_exercise(auth_db, lesson)
        auth_db.commit()

        def override_db():
            yield auth_db

        def override_user():
            return referred

        from app.database import get_db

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

        # Referrer gets +7 days
        auth_db.refresh(referrer_trial)
        assert referrer_trial.end_date is not None
        assert referrer_original_end is not None
        assert referrer_trial.end_date > referrer_original_end + timedelta(days=6)

        # Referred user also gets +7 days
        auth_db.refresh(referred_trial)
        assert referred_trial.end_date is not None
        assert referred_original_end is not None
        assert referred_trial.end_date > referred_original_end + timedelta(days=6)

        ref_row = (
            auth_db.query(Referral).filter(Referral.referred_id == referred.id).first()
        )
        assert ref_row is not None
        assert ref_row.rewarded_at is not None

    def test_second_submission_does_not_reward_again(self, auth_db: Session) -> None:
        referrer = _make_user(auth_db, "ref2r@example.com", referral_code="REWARD2")
        referrer.subscription_status = SubscriptionStatus.PAID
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

        from app.database import get_db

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

        from app.database import get_db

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
        referred.subscription_status = SubscriptionStatus.PAID
        _make_trial(auth_db, referred, days_left=7)
        _make_referral(auth_db, referrer, referred)

        lesson = _make_lesson(auth_db)
        exercise = _make_exercise(auth_db, lesson)
        auth_db.commit()

        def override_db():
            yield auth_db

        def override_user():
            return referred

        from app.database import get_db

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
        assert referrer.subscription_status == SubscriptionStatus.PAID
        assert trial.end_date is not None
        assert trial.end_date > now
