"""
Payment and subscription endpoint tests.

PayPal API calls are intercepted with respx so no network traffic leaves
the process. The auth_db / auth_client fixture pair is used because
cancel_subscription calls db.commit().
"""

import uuid
from datetime import datetime, timedelta, timezone

import respx
from fastapi.testclient import TestClient
from httpx import Response
from sqlalchemy.orm import Session

from app.dependencies.auth import get_current_user, get_optional_user
from app.main import app
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.user import SubscriptionStatus, User

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

PAYPAL_BASE = "https://api-m.sandbox.paypal.com"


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
        assert sub.end_date.date() == next_billing.date()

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
