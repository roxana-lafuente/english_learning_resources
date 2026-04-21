"""
Payment and subscription endpoint tests.

PayPal API calls are intercepted with respx so no network traffic leaves
the process. The auth_db / auth_client fixture pair is used because
cancel_subscription calls db.commit().
"""

# fmt: off  # keep each test class visually separated

import uuid
from datetime import datetime, timedelta, timezone

import respx
from fastapi.testclient import TestClient
from httpx import Response
from sqlalchemy.orm import Session

from app.dependencies.auth import get_current_user, get_optional_user
from app.main import app
from app.models.payment import Payment
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.user import SubscriptionStatus, User
from app.services.auth import create_access_token

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

PAYPAL_BASE = "https://api-m.paypal.com"


def _paid_user(db: Session) -> User:
    user = User(
        id=uuid.uuid4(),
        email=f"paid-{uuid.uuid4()}@example.com",
        subscription_status=SubscriptionStatus.PAID,
    )
    db.add(user)
    db.flush()
    return user


def _active_subscription(
    db: Session, user: User, sub_id: str = "I-TESTSUB"
) -> Subscription:
    sub = Subscription(
        user_id=user.id,
        status=SubscriptionStatusEnum.ACTIVE,
        provider="paypal",
        provider_subscription_id=sub_id,
        start_date=datetime.now(timezone.utc) - timedelta(days=5),
    )
    db.add(sub)
    db.flush()
    return sub


def _client_for(db: Session, user: User) -> TestClient:
    from app.database import get_db

    def override_db():
        yield db

    def override_user():
        return user

    app.dependency_overrides[get_db] = override_db
    app.dependency_overrides[get_current_user] = override_user
    app.dependency_overrides[get_optional_user] = lambda: None
    client = TestClient(app)
    return client


# ---------------------------------------------------------------------------
# POST /api/v1/payments/subscription/cancel
# ---------------------------------------------------------------------------


class TestCancelSubscription:
    def test_cancel_keeps_user_paid_until_next_billing_date(
        self, auth_db: Session
    ) -> None:
        """Cancellation must NOT immediately downgrade the user to FREE.
        When PayPal supplies next_billing_time, that date becomes end_date."""
        user = _paid_user(auth_db)
        sub = _active_subscription(auth_db, user, "I-KEEP-PAID")
        next_billing = datetime.now(timezone.utc) + timedelta(days=25)

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            # Token endpoint
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "fake-token"})
            )
            # Subscription info — returns next_billing_time
            paypal.get(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}"
            ).mock(
                return_value=Response(
                    200,
                    json={
                        "status": "ACTIVE",
                        "billing_info": {
                            "next_billing_time": next_billing.strftime(
                                "%Y-%m-%dT%H:%M:%SZ"
                            )
                        },
                    },
                )
            )
            # Cancel endpoint
            paypal.post(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}/cancel"
            ).mock(return_value=Response(204))

            client = _client_for(auth_db, user)
            resp = client.post(
                "/api/v1/payments/subscription/cancel",
                headers={"Authorization": "Bearer fake"},
            )
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["status"] == "cancelled"
        assert "access_until" in data

        # User must still be PAID — not FREE.
        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.PAID

        # Subscription is CANCELED but end_date matches PayPal's next_billing_time.
        auth_db.refresh(sub)
        assert sub.status == SubscriptionStatusEnum.CANCELED
        assert sub.end_date is not None
        assert sub.end_date.astimezone(timezone.utc).date() == next_billing.date()

    def test_cancel_falls_back_to_30_days_when_paypal_omits_next_billing_time(
        self, auth_db: Session
    ) -> None:
        """When PayPal sandbox omits next_billing_time, fall back to now + 30 days
        and still keep the user PAID."""
        user = _paid_user(auth_db)
        sub = _active_subscription(auth_db, user, "I-FALLBACK")

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "fake-token"})
            )
            # Subscription info without next_billing_time (sandbox behaviour)
            paypal.get(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}"
            ).mock(
                return_value=Response(
                    200,
                    json={"status": "ACTIVE", "billing_info": {}},
                )
            )
            paypal.post(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}/cancel"
            ).mock(return_value=Response(204))

            client = _client_for(auth_db, user)
            resp = client.post(
                "/api/v1/payments/subscription/cancel",
                headers={"Authorization": "Bearer fake"},
            )
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["status"] == "cancelled"

        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.PAID

        auth_db.refresh(sub)
        assert sub.status == SubscriptionStatusEnum.CANCELED
        # end_date should be roughly now + 30 days
        assert sub.end_date is not None
        expected = datetime.now(timezone.utc) + timedelta(days=30)
        diff = abs((sub.end_date - expected).total_seconds())
        assert diff < 5  # within 5 seconds

    def test_cancel_returns_access_until_matching_end_date(
        self, auth_db: Session
    ) -> None:
        """The access_until field in the response must match the stored end_date."""
        user = _paid_user(auth_db)
        sub = _active_subscription(auth_db, user, "I-ACCESS-UNTIL")
        next_billing = datetime.now(timezone.utc) + timedelta(days=20)

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "fake-token"})
            )
            paypal.get(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}"
            ).mock(
                return_value=Response(
                    200,
                    json={
                        "status": "ACTIVE",
                        "billing_info": {
                            "next_billing_time": next_billing.strftime(
                                "%Y-%m-%dT%H:%M:%SZ"
                            )
                        },
                    },
                )
            )
            paypal.post(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}/cancel"
            ).mock(return_value=Response(204))

            client = _client_for(auth_db, user)
            resp = client.post(
                "/api/v1/payments/subscription/cancel",
                headers={"Authorization": "Bearer fake"},
            )
            app.dependency_overrides.clear()

        data = resp.json()
        access_until = datetime.fromisoformat(data["access_until"])
        auth_db.refresh(sub)
        assert sub.end_date is not None
        assert abs((access_until - sub.end_date).total_seconds()) < 1


# ---------------------------------------------------------------------------
# POST /api/v1/payments/paypal/webhook — renewal charge
#
# We cannot test that PayPal actually charges the user (that is PayPal's job).
# What we own is the PAYMENT.SALE.COMPLETED webhook handler, which fires on
# every successful recurring charge. These tests verify that our side of the
# billing cycle is correct: payment recorded, idempotent, correct amount.
# ---------------------------------------------------------------------------


class TestRenewalWebhook:
    def _post_sale_completed(
        self,
        client: TestClient,
        sale_id: str,
        subscription_id: str,
        amount: str = "25.00",
        currency: str = "USD",
    ) -> None:
        client.post(
            "/api/v1/payments/paypal/webhook",
            json={
                "event_type": "PAYMENT.SALE.COMPLETED",
                "resource": {
                    "id": sale_id,
                    "billing_agreement_id": subscription_id,
                    "amount": {"total": amount, "currency": currency},
                },
            },
        )

    def test_renewal_webhook_records_payment(
        self, db: Session, client: TestClient
    ) -> None:
        """PAYMENT.SALE.COMPLETED creates a Payment row linked to the subscription."""
        from tests.conftest import PLACEHOLDER_USER_ID

        sub = Subscription(
            user_id=PLACEHOLDER_USER_ID,
            status=SubscriptionStatusEnum.ACTIVE,
            provider="paypal",
            provider_subscription_id="I-RENEWAL-SUB",
            start_date=datetime.now(timezone.utc) - timedelta(days=30),
        )
        db.add(sub)
        db.flush()

        self._post_sale_completed(client, "SALE-001", "I-RENEWAL-SUB", "25.00", "USD")

        payment = (
            db.query(Payment).filter(Payment.provider_payment_id == "SALE-001").first()
        )
        assert payment is not None
        assert float(payment.amount_usd) == 25.0
        assert payment.currency == "USD"
        assert payment.subscription_id == sub.id
        assert payment.user_id == PLACEHOLDER_USER_ID

    def test_renewal_webhook_is_idempotent(
        self, db: Session, client: TestClient
    ) -> None:
        """Delivering the same PAYMENT.SALE.COMPLETED event twice must not create
        duplicate Payment rows — PayPal can retry webhooks on network errors."""
        from tests.conftest import PLACEHOLDER_USER_ID

        sub = Subscription(
            user_id=PLACEHOLDER_USER_ID,
            status=SubscriptionStatusEnum.ACTIVE,
            provider="paypal",
            provider_subscription_id="I-IDEMPOTENT-SUB",
            start_date=datetime.now(timezone.utc) - timedelta(days=30),
        )
        db.add(sub)
        db.flush()

        self._post_sale_completed(client, "SALE-002", "I-IDEMPOTENT-SUB")
        self._post_sale_completed(client, "SALE-002", "I-IDEMPOTENT-SUB")

        count = (
            db.query(Payment).filter(Payment.provider_payment_id == "SALE-002").count()
        )
        assert count == 1

    def test_renewal_webhook_records_correct_amount(
        self, db: Session, client: TestClient
    ) -> None:
        """The recorded amount must match what PayPal reported in the webhook."""
        from tests.conftest import PLACEHOLDER_USER_ID

        sub = Subscription(
            user_id=PLACEHOLDER_USER_ID,
            status=SubscriptionStatusEnum.ACTIVE,
            provider="paypal",
            provider_subscription_id="I-AMOUNT-SUB",
            start_date=datetime.now(timezone.utc) - timedelta(days=365),
        )
        db.add(sub)
        db.flush()

        self._post_sale_completed(client, "SALE-003", "I-AMOUNT-SUB", "120.00", "USD")

        payment = (
            db.query(Payment).filter(Payment.provider_payment_id == "SALE-003").first()
        )
        assert payment is not None
        assert float(payment.amount_usd) == 120.0

    def test_renewal_webhook_ignored_for_unknown_subscription(
        self, db: Session, client: TestClient
    ) -> None:
        """Webhook for an unrecognised subscription ID must be silently ignored —
        no Payment row should be created and the endpoint must return 200."""
        self._post_sale_completed(client, "SALE-999", "I-UNKNOWN-SUB")

        payment = (
            db.query(Payment).filter(Payment.provider_payment_id == "SALE-999").first()
        )
        assert payment is None


# ---------------------------------------------------------------------------
# POST /api/v1/payments/paypal/webhook — payment failure
#
# PayPal fires BILLING.SUBSCRIPTION.SUSPENDED when a recurring charge fails
# after all retry attempts. At that point we must revoke access immediately.
# ---------------------------------------------------------------------------


class TestPaymentFailureWebhook:
    def _post_suspended(self, client: TestClient, subscription_id: str) -> None:
        client.post(
            "/api/v1/payments/paypal/webhook",
            json={
                "event_type": "BILLING.SUBSCRIPTION.SUSPENDED",
                "resource": {"id": subscription_id},
            },
        )

    def test_failed_payment_downgrades_user_to_free(
        self, db: Session, client: TestClient
    ) -> None:
        """When PayPal suspends a subscription due to a failed payment, the user
        must be moved back to FREE immediately."""
        from tests.conftest import PLACEHOLDER_USER_ID

        # Ensure placeholder user starts as PAID.
        user = db.query(User).filter(User.id == PLACEHOLDER_USER_ID).first()
        assert user is not None
        user.subscription_status = SubscriptionStatus.PAID

        sub = Subscription(
            user_id=PLACEHOLDER_USER_ID,
            status=SubscriptionStatusEnum.ACTIVE,
            provider="paypal",
            provider_subscription_id="I-FAILED-PAY",
            start_date=datetime.now(timezone.utc) - timedelta(days=30),
        )
        db.add(sub)
        db.flush()

        self._post_suspended(client, "I-FAILED-PAY")

        db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.FREE

    def test_failed_payment_marks_subscription_past_due(
        self, db: Session, client: TestClient
    ) -> None:
        """The subscription row must be marked PAST_DUE (not CANCELED) so we can
        resume it if the user updates their payment method."""
        from tests.conftest import PLACEHOLDER_USER_ID

        sub = Subscription(
            user_id=PLACEHOLDER_USER_ID,
            status=SubscriptionStatusEnum.ACTIVE,
            provider="paypal",
            provider_subscription_id="I-PAST-DUE",
            start_date=datetime.now(timezone.utc) - timedelta(days=30),
        )
        db.add(sub)
        db.flush()

        self._post_suspended(client, "I-PAST-DUE")

        db.refresh(sub)
        assert sub.status == SubscriptionStatusEnum.PAST_DUE

    def test_failed_payment_webhook_ignored_for_unknown_subscription(
        self, db: Session, client: TestClient
    ) -> None:
        """Webhook for an unrecognised subscription must be silently ignored and
        must not crash or change any user's status."""
        from tests.conftest import PLACEHOLDER_USER_ID

        user = db.query(User).filter(User.id == PLACEHOLDER_USER_ID).first()
        assert user is not None
        original_status = user.subscription_status

        self._post_suspended(client, "I-GHOST-SUB")

        db.refresh(user)
        assert user.subscription_status == original_status


# ---------------------------------------------------------------------------
# Lazy downgrade — get_current_user
#
# When a user cancels their subscription they keep PAID access until end_date.
# On the first authenticated request after end_date passes, get_current_user
# detects the expired access and flips the user to FREE in the same request.
#
# These tests use auth_db / auth_client so db.commit() inside get_current_user
# is handled via savepoints and the outer transaction rolls back after the test.
# ---------------------------------------------------------------------------


class TestLazyDowngrade:
    def _make_paid_user(self, db: Session) -> tuple[User, str]:
        """Return a PAID user and a valid JWT for them."""
        user = User(
            id=uuid.uuid4(),
            email=f"lazy-{uuid.uuid4()}@example.com",
            subscription_status=SubscriptionStatus.PAID,
        )
        db.add(user)
        db.flush()
        token = create_access_token({"sub": str(user.id)})
        return user, token

    def _canceled_sub(
        self, db: Session, user: User, end_date: datetime, sub_id: str
    ) -> Subscription:
        sub = Subscription(
            user_id=user.id,
            status=SubscriptionStatusEnum.CANCELED,
            provider="paypal",
            provider_subscription_id=sub_id,
            start_date=end_date - timedelta(days=30),
            end_date=end_date,
        )
        db.add(sub)
        db.flush()
        return sub

    def test_user_downgraded_to_free_after_end_date_passes(
        self, auth_db: Session, auth_client: TestClient
    ) -> None:
        """A PAID user whose cancellation end_date is in the past must be moved
        to FREE on their next authenticated request."""
        user, token = self._make_paid_user(auth_db)
        self._canceled_sub(
            auth_db,
            user,
            end_date=datetime.now(timezone.utc) - timedelta(seconds=1),
            sub_id="I-EXPIRED",
        )

        resp = auth_client.get(
            "/api/v1/auth/me",
            headers={"Authorization": f"Bearer {token}"},
        )

        assert resp.status_code == 200
        assert resp.json()["subscription_status"] == "free"

        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.FREE

    def test_user_stays_paid_while_end_date_is_in_the_future(
        self, auth_db: Session, auth_client: TestClient
    ) -> None:
        """A PAID user whose end_date is tomorrow must still be PAID."""
        user, token = self._make_paid_user(auth_db)
        self._canceled_sub(
            auth_db,
            user,
            end_date=datetime.now(timezone.utc) + timedelta(days=1),
            sub_id="I-TOMORROW",
        )

        resp = auth_client.get(
            "/api/v1/auth/me",
            headers={"Authorization": f"Bearer {token}"},
        )

        assert resp.status_code == 200
        assert resp.json()["subscription_status"] == "paid"

        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.PAID

    def test_downgrade_happens_exactly_when_end_date_passes(
        self, auth_db: Session, auth_client: TestClient
    ) -> None:
        """Boundary check: one second before → still PAID; one second after → FREE."""
        user_before, token_before = self._make_paid_user(auth_db)
        self._canceled_sub(
            auth_db,
            user_before,
            end_date=datetime.now(timezone.utc) + timedelta(seconds=1),
            sub_id="I-BEFORE",
        )

        user_after, token_after = self._make_paid_user(auth_db)
        self._canceled_sub(
            auth_db,
            user_after,
            end_date=datetime.now(timezone.utc) - timedelta(seconds=1),
            sub_id="I-AFTER",
        )

        resp_before = auth_client.get(
            "/api/v1/auth/me", headers={"Authorization": f"Bearer {token_before}"}
        )
        resp_after = auth_client.get(
            "/api/v1/auth/me", headers={"Authorization": f"Bearer {token_after}"}
        )

        assert resp_before.json()["subscription_status"] == "paid"
        assert resp_after.json()["subscription_status"] == "free"

    def test_active_subscription_is_never_downgraded(
        self, auth_db: Session, auth_client: TestClient
    ) -> None:
        """A user with an ACTIVE subscription must never be touched by the lazy
        downgrade, even if they somehow have no CANCELED sub."""
        user, token = self._make_paid_user(auth_db)
        sub = Subscription(
            user_id=user.id,
            status=SubscriptionStatusEnum.ACTIVE,
            provider="paypal",
            provider_subscription_id="I-ACTIVE",
            start_date=datetime.now(timezone.utc) - timedelta(days=5),
        )
        auth_db.add(sub)
        auth_db.flush()

        resp = auth_client.get(
            "/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"}
        )

        assert resp.status_code == 200
        assert resp.json()["subscription_status"] == "paid"


# ---------------------------------------------------------------------------
# Trial — lazy downgrade and subscription info
#
# Trial users are PAID for 7 days. After the trial ends, the lazy downgrade
# in get_current_user flips them to FREE exactly like a cancelled subscription.
# ---------------------------------------------------------------------------


class TestTrialDowngrade:
    def _trial_user(self, db: Session, end_date: datetime) -> tuple[User, str]:
        user = User(
            id=uuid.uuid4(),
            email=f"trial-{uuid.uuid4()}@example.com",
            subscription_status=SubscriptionStatus.TRIAL,
        )
        db.add(user)
        db.flush()
        sub = Subscription(
            user_id=user.id,
            status=SubscriptionStatusEnum.TRIAL,
            provider="trial",
            provider_subscription_id=f"trial-{user.id}",
            start_date=end_date - timedelta(days=7),
            end_date=end_date,
        )
        db.add(sub)
        db.flush()
        token = create_access_token({"sub": str(user.id)})
        return user, token

    def test_trial_user_stays_trial_during_trial(
        self, auth_db: Session, auth_client: TestClient
    ) -> None:
        user, token = self._trial_user(
            auth_db, end_date=datetime.now(timezone.utc) + timedelta(days=3)
        )

        resp = auth_client.get(
            "/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"}
        )

        assert resp.status_code == 200
        assert resp.json()["subscription_status"] == "trial"
        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.TRIAL

    def test_trial_user_downgraded_to_free_after_trial_ends(
        self, auth_db: Session, auth_client: TestClient
    ) -> None:
        user, token = self._trial_user(
            auth_db, end_date=datetime.now(timezone.utc) - timedelta(seconds=1)
        )

        resp = auth_client.get(
            "/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"}
        )

        assert resp.status_code == 200
        assert resp.json()["subscription_status"] == "free"
        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.FREE

    def test_subscription_info_returns_trial_status(self, auth_db: Session) -> None:
        """GET /subscription/info for an active trial returns status='trial'
        and cancels_at equal to the trial end date — no PayPal call is made."""
        end_date = datetime.now(timezone.utc) + timedelta(days=5)
        user, _ = self._trial_user(auth_db, end_date=end_date)

        client = _client_for(auth_db, user)
        resp = client.get("/api/v1/payments/subscription/info")
        app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["status"] == "trial"
        assert data["cancels_at"] is not None
        # cancels_at must encode the trial end date (within a 2-second window)
        returned = datetime.fromisoformat(data["cancels_at"])
        assert abs((returned - end_date).total_seconds()) < 2

    def test_subscription_info_returns_none_after_trial_expires(
        self, auth_db: Session
    ) -> None:
        """After the trial end_date, the info endpoint returns status='none'."""
        end_date = datetime.now(timezone.utc) - timedelta(seconds=1)
        user, _ = self._trial_user(auth_db, end_date=end_date)

        client = _client_for(auth_db, user)
        resp = client.get("/api/v1/payments/subscription/info")
        app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["status"] == "none"

    def test_trial_user_cannot_cancel_via_paypal_endpoint(
        self, auth_db: Session
    ) -> None:
        """Trial subscriptions have no ACTIVE PayPal row; cancel returns 404
        before any PayPal call is made."""
        end_date = datetime.now(timezone.utc) + timedelta(days=5)
        user, _ = self._trial_user(auth_db, end_date=end_date)

        client = _client_for(auth_db, user)
        resp = client.post("/api/v1/payments/subscription/cancel")
        app.dependency_overrides.clear()

        assert resp.status_code == 404


# ---------------------------------------------------------------------------
# POST /api/v1/payments/paypal/subscription/activate
# ---------------------------------------------------------------------------


class TestActivateSubscription:
    def _post_activate(
        self,
        client: TestClient,
        subscription_id: str = "I-NEWSUB",
        billing: str = "monthly",
    ):
        return client.post(
            "/api/v1/payments/paypal/subscription/activate",
            json={"subscription_id": subscription_id, "billing": billing},
        )

    def test_activate_success_marks_user_paid(self, auth_db: Session) -> None:
        user = _paid_user(auth_db)
        user.subscription_status = SubscriptionStatus.FREE
        auth_db.flush()

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "tok"})
            )
            paypal.get("/v1/billing/subscriptions/I-ACT-OK").mock(
                return_value=Response(
                    200, json={"status": "ACTIVE", "billing_info": {}}
                )
            )

            client = _client_for(auth_db, user)
            resp = self._post_activate(client, "I-ACT-OK")
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["status"] == "ok"
        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.PAID

        sub = (
            auth_db.query(Subscription)
            .filter(Subscription.provider_subscription_id == "I-ACT-OK")
            .first()
        )
        assert sub is not None
        assert sub.status == SubscriptionStatusEnum.ACTIVE

    def test_activate_approval_pending_also_accepted(self, auth_db: Session) -> None:
        user = _paid_user(auth_db)

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "tok"})
            )
            paypal.get("/v1/billing/subscriptions/I-PENDING").mock(
                return_value=Response(
                    200, json={"status": "APPROVAL_PENDING", "billing_info": {}}
                )
            )

            client = _client_for(auth_db, user)
            resp = self._post_activate(client, "I-PENDING")
            app.dependency_overrides.clear()

        assert resp.status_code == 200

    def test_activate_records_initial_payment(self, auth_db: Session) -> None:
        user = _paid_user(auth_db)

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "tok"})
            )
            paypal.get("/v1/billing/subscriptions/I-WITH-PAY").mock(
                return_value=Response(
                    200,
                    json={
                        "status": "ACTIVE",
                        "billing_info": {
                            "last_payment": {
                                "amount": {"value": "10.00", "currency_code": "USD"}
                            }
                        },
                    },
                )
            )

            client = _client_for(auth_db, user)
            self._post_activate(client, "I-WITH-PAY")
            app.dependency_overrides.clear()

        payment = (
            auth_db.query(Payment)
            .filter(Payment.provider_payment_id == "I-WITH-PAY-initial")
            .first()
        )
        assert payment is not None
        assert float(payment.amount_usd) == 10.0

    def test_activate_idempotent_when_already_recorded(self, auth_db: Session) -> None:
        """Idempotency check happens before any PayPal call — returns already_active."""
        user = _paid_user(auth_db)
        _active_subscription(auth_db, user, "I-DUPE")
        auth_db.commit()

        client = _client_for(auth_db, user)
        resp = self._post_activate(client, "I-DUPE")
        app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["status"] == "already_active"

    def test_activate_succeeds_when_paypal_token_fails(self, auth_db: Session) -> None:
        """PayPal token failure must not block activation — user was already charged."""
        user = _paid_user(auth_db)
        user.subscription_status = SubscriptionStatus.FREE
        auth_db.flush()

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(return_value=Response(500, json={}))

            client = _client_for(auth_db, user)
            resp = self._post_activate(client, "I-TOKEN-FAIL")
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["status"] == "ok"
        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.PAID

    def test_activate_succeeds_when_paypal_lookup_fails(self, auth_db: Session) -> None:
        """PayPal lookup failure must not block activation — user was already charged."""
        user = _paid_user(auth_db)
        user.subscription_status = SubscriptionStatus.FREE
        auth_db.flush()

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "tok"})
            )
            paypal.get("/v1/billing/subscriptions/I-LOOKUP-FAIL").mock(
                return_value=Response(404, json={})
            )

            client = _client_for(auth_db, user)
            resp = self._post_activate(client, "I-LOOKUP-FAIL")
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["status"] == "ok"
        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.PAID

    def test_activate_succeeds_with_unexpected_paypal_status(
        self, auth_db: Session
    ) -> None:
        """Unexpected PayPal status is logged but activation still proceeds."""
        user = _paid_user(auth_db)
        user.subscription_status = SubscriptionStatus.FREE
        auth_db.flush()

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "tok"})
            )
            paypal.get("/v1/billing/subscriptions/I-EXPIRED").mock(
                return_value=Response(
                    200, json={"status": "EXPIRED", "billing_info": {}}
                )
            )

            client = _client_for(auth_db, user)
            resp = self._post_activate(client, "I-EXPIRED")
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["status"] == "ok"
        auth_db.refresh(user)
        assert user.subscription_status == SubscriptionStatus.PAID


# ---------------------------------------------------------------------------
# GET /api/v1/payments/subscription/info — active subscription path
# ---------------------------------------------------------------------------


class TestSubscriptionInfoActive:
    def _active_user(self, db: Session, sub_id: str) -> tuple[User, Subscription]:
        user = _paid_user(db)
        sub = _active_subscription(db, user, sub_id)
        return user, sub

    def test_info_returns_billing_details_from_paypal(self, auth_db: Session) -> None:
        user, sub = self._active_user(auth_db, "I-INFO-ACTIVE")
        next_billing = "2026-05-14T12:00:00Z"

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "tok"})
            )
            paypal.get(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}"
            ).mock(
                return_value=Response(
                    200,
                    json={
                        "status": "ACTIVE",
                        "billing_info": {
                            "next_billing_time": next_billing,
                            "last_payment": {
                                "amount": {"value": "10.00", "currency_code": "USD"}
                            },
                        },
                    },
                )
            )

            client = _client_for(auth_db, user)
            resp = client.get("/api/v1/payments/subscription/info")
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["status"] == "active"
        assert data["next_billing_date"] == next_billing
        assert data["amount"] == "10.00"
        assert data["currency"] == "USD"

    def test_info_returns_status_without_billing_when_paypal_token_fails(
        self, auth_db: Session
    ) -> None:
        user, _ = self._active_user(auth_db, "I-INFO-TOK-FAIL")

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(return_value=Response(500, json={}))

            client = _client_for(auth_db, user)
            resp = client.get("/api/v1/payments/subscription/info")
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["status"] == "active"
        assert data["next_billing_date"] is None

    def test_info_returns_status_without_billing_when_paypal_lookup_fails(
        self, auth_db: Session
    ) -> None:
        user, sub = self._active_user(auth_db, "I-INFO-LOOKUP-FAIL")

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "tok"})
            )
            paypal.get(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}"
            ).mock(return_value=Response(503, json={}))

            client = _client_for(auth_db, user)
            resp = client.get("/api/v1/payments/subscription/info")
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["next_billing_date"] is None

    def test_info_returns_canceled_status_for_canceled_sub(
        self, auth_db: Session
    ) -> None:
        user = _paid_user(auth_db)
        end = datetime.now(timezone.utc) + timedelta(days=10)
        sub = Subscription(
            user_id=user.id,
            status=SubscriptionStatusEnum.CANCELED,
            provider="paypal",
            provider_subscription_id="I-CANCELING",
            start_date=datetime.now(timezone.utc) - timedelta(days=20),
            end_date=end,
        )
        auth_db.add(sub)
        auth_db.flush()

        client = _client_for(auth_db, user)
        resp = client.get("/api/v1/payments/subscription/info")
        app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["status"] == "canceling"
        assert data["cancels_at"] is not None


# ---------------------------------------------------------------------------
# POST /api/v1/payments/subscription/cancel — error paths
# ---------------------------------------------------------------------------


class TestCancelSubscriptionErrors:
    def test_cancel_returns_502_when_paypal_token_fails(self, auth_db: Session) -> None:
        user = _paid_user(auth_db)
        _active_subscription(auth_db, user, "I-CANCEL-TOK-FAIL")

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(return_value=Response(500, json={}))

            client = _client_for(auth_db, user)
            resp = client.post("/api/v1/payments/subscription/cancel")
            app.dependency_overrides.clear()

        assert resp.status_code == 502

    def test_cancel_returns_502_when_paypal_cancel_request_fails(
        self, auth_db: Session
    ) -> None:
        user = _paid_user(auth_db)
        sub = _active_subscription(auth_db, user, "I-CANCEL-FAIL")

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "tok"})
            )
            paypal.get(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}"
            ).mock(
                return_value=Response(
                    200, json={"status": "ACTIVE", "billing_info": {}}
                )
            )
            paypal.post(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}/cancel"
            ).mock(return_value=Response(500, json={}))

            client = _client_for(auth_db, user)
            resp = client.post("/api/v1/payments/subscription/cancel")
            app.dependency_overrides.clear()

        assert resp.status_code == 502

    def test_cancel_accepts_422_from_paypal_as_already_cancelled(
        self, auth_db: Session
    ) -> None:
        """PayPal returns 422 when the subscription is already cancelled —
        treat this as a success so the UI doesn't show an error."""
        user = _paid_user(auth_db)
        sub = _active_subscription(auth_db, user, "I-ALREADY-CANCELLED")

        with respx.mock(base_url=PAYPAL_BASE) as paypal:
            paypal.post("/v1/oauth2/token").mock(
                return_value=Response(200, json={"access_token": "tok"})
            )
            paypal.get(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}"
            ).mock(
                return_value=Response(
                    200, json={"status": "ACTIVE", "billing_info": {}}
                )
            )
            paypal.post(
                f"/v1/billing/subscriptions/{sub.provider_subscription_id}/cancel"
            ).mock(return_value=Response(422, json={}))

            client = _client_for(auth_db, user)
            resp = client.post("/api/v1/payments/subscription/cancel")
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        assert resp.json()["status"] == "cancelled"

    def test_cancel_returns_404_when_no_active_subscription(
        self, auth_db: Session
    ) -> None:
        user = _paid_user(auth_db)

        client = _client_for(auth_db, user)
        resp = client.post("/api/v1/payments/subscription/cancel")
        app.dependency_overrides.clear()

        assert resp.status_code == 404


# ---------------------------------------------------------------------------
# POST /api/v1/payments/paypal/webhook — BILLING.SUBSCRIPTION.CANCELLED
# ---------------------------------------------------------------------------


class TestWebhookSubscriptionCancelled:
    def _post_cancelled(self, client: TestClient, sub_id: str) -> None:
        client.post(
            "/api/v1/payments/paypal/webhook",
            json={
                "event_type": "BILLING.SUBSCRIPTION.CANCELLED",
                "resource": {"id": sub_id},
            },
        )

    def test_webhook_cancelled_marks_subscription_canceled(
        self, db: Session, client: TestClient
    ) -> None:
        from tests.conftest import PLACEHOLDER_USER_ID

        sub = Subscription(
            user_id=PLACEHOLDER_USER_ID,
            status=SubscriptionStatusEnum.ACTIVE,
            provider="paypal",
            provider_subscription_id="I-WH-CANCEL",
            start_date=datetime.now(timezone.utc) - timedelta(days=10),
        )
        db.add(sub)
        db.flush()

        self._post_cancelled(client, "I-WH-CANCEL")

        db.refresh(sub)
        assert sub.status == SubscriptionStatusEnum.CANCELED
        assert sub.end_date is not None

    def test_webhook_cancelled_no_op_when_already_canceled(
        self, db: Session, client: TestClient
    ) -> None:
        from tests.conftest import PLACEHOLDER_USER_ID

        existing_end = datetime.now(timezone.utc) + timedelta(days=5)
        sub = Subscription(
            user_id=PLACEHOLDER_USER_ID,
            status=SubscriptionStatusEnum.CANCELED,
            provider="paypal",
            provider_subscription_id="I-WH-ALREADY-CANCEL",
            start_date=datetime.now(timezone.utc) - timedelta(days=10),
            end_date=existing_end,
        )
        db.add(sub)
        db.flush()

        self._post_cancelled(client, "I-WH-ALREADY-CANCEL")

        db.refresh(sub)
        # end_date must be preserved, not overwritten
        assert sub.end_date is not None
        assert abs((sub.end_date - existing_end).total_seconds()) < 1

    def test_webhook_cancelled_ignored_for_unknown_sub(
        self, db: Session, client: TestClient
    ) -> None:
        resp = client.post(
            "/api/v1/payments/paypal/webhook",
            json={
                "event_type": "BILLING.SUBSCRIPTION.CANCELLED",
                "resource": {"id": "I-GHOST"},
            },
        )
        assert resp.status_code == 200


# ---------------------------------------------------------------------------
# POST /api/v1/payments/paypal/webhook — BILLING.SUBSCRIPTION.ACTIVATED
# ---------------------------------------------------------------------------


class TestWebhookSubscriptionActivated:
    def _post_activated(self, client: TestClient, sub_id: str) -> None:
        client.post(
            "/api/v1/payments/paypal/webhook",
            json={
                "event_type": "BILLING.SUBSCRIPTION.ACTIVATED",
                "resource": {"id": sub_id},
            },
        )

    def test_webhook_activated_sets_status_and_upgrades_user(
        self, db: Session, client: TestClient
    ) -> None:
        from tests.conftest import PLACEHOLDER_USER_ID

        user = db.query(User).filter(User.id == PLACEHOLDER_USER_ID).first()
        assert user is not None
        user.subscription_status = SubscriptionStatus.FREE

        sub = Subscription(
            user_id=PLACEHOLDER_USER_ID,
            status=SubscriptionStatusEnum.CANCELED,
            provider="paypal",
            provider_subscription_id="I-WH-REACTIVATE",
            start_date=datetime.now(timezone.utc) - timedelta(days=30),
        )
        db.add(sub)
        db.flush()

        self._post_activated(client, "I-WH-REACTIVATE")

        db.refresh(sub)
        db.refresh(user)
        assert sub.status == SubscriptionStatusEnum.ACTIVE
        assert user.subscription_status == SubscriptionStatus.PAID

    def test_webhook_activated_no_op_when_already_active(
        self, db: Session, client: TestClient
    ) -> None:
        from tests.conftest import PLACEHOLDER_USER_ID

        sub = Subscription(
            user_id=PLACEHOLDER_USER_ID,
            status=SubscriptionStatusEnum.ACTIVE,
            provider="paypal",
            provider_subscription_id="I-WH-ALREADY-ACTIVE",
            start_date=datetime.now(timezone.utc) - timedelta(days=5),
        )
        db.add(sub)
        db.flush()

        # Should not raise or change anything
        self._post_activated(client, "I-WH-ALREADY-ACTIVE")

        db.refresh(sub)
        assert sub.status == SubscriptionStatusEnum.ACTIVE

    def test_webhook_activated_ignored_for_unknown_sub(
        self, db: Session, client: TestClient
    ) -> None:
        resp = client.post(
            "/api/v1/payments/paypal/webhook",
            json={
                "event_type": "BILLING.SUBSCRIPTION.ACTIVATED",
                "resource": {"id": "I-GHOST-ACTIVE"},
            },
        )
        assert resp.status_code == 200


# ---------------------------------------------------------------------------
# POST /api/v1/payments/paypal/webhook — edge cases
# ---------------------------------------------------------------------------


class TestWebhookEdgeCases:
    def test_malformed_json_returns_ignored(self, client: TestClient) -> None:
        resp = client.post(
            "/api/v1/payments/paypal/webhook",
            content=b"not-json",
            headers={"Content-Type": "application/json"},
        )
        # FastAPI parses JSON before the handler sees it; malformed JSON yields 422
        # but the handler's own try/except would return {"status": "ignored"}.
        # Either outcome is acceptable — the key assertion is no 500.
        assert resp.status_code in (200, 422)

    def test_unknown_event_type_returns_ok(
        self, db: Session, client: TestClient
    ) -> None:
        resp = client.post(
            "/api/v1/payments/paypal/webhook",
            json={"event_type": "SOME.UNKNOWN.EVENT", "resource": {}},
        )
        assert resp.status_code == 200
        assert resp.json()["status"] == "ok"
