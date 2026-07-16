import logging
from datetime import datetime, timedelta, timezone
from typing import Optional

import httpx
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request, status
from pydantic import BaseModel
from sqlalchemy import and_, or_
from sqlalchemy.orm import Session

from app.config import PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, PAYPAL_SANDBOX
from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.payment import Payment, PaymentStatus
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.user import User
from app.services.subscriptions import sync_access_level
from app.services.systemeio import resubscribe_contact, unsubscribe_contact

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/payments", tags=["payments"])

PAYPAL_BASE = (
    "https://api-m.sandbox.paypal.com" if PAYPAL_SANDBOX else "https://api-m.paypal.com"
)


def record_payment(
    db: Session,
    *,
    user_id: object,
    subscription_id: object,
    provider_payment_id: str,
    amount_usd: float,
    currency: str = "USD",
) -> None:
    """Create a Payment row if it doesn't already exist (idempotent)."""
    existing = (
        db.query(Payment)
        .filter(Payment.provider_payment_id == provider_payment_id)
        .first()
    )
    if existing:
        return
    db.add(
        Payment(
            user_id=user_id,
            subscription_id=subscription_id,
            amount_usd=amount_usd,
            currency=currency,
            status=PaymentStatus.COMPLETED,
            provider="paypal",
            provider_payment_id=provider_payment_id,
            paid_at=datetime.now(timezone.utc),
        )
    )


async def get_paypal_token() -> str:
    async with httpx.AsyncClient() as client:
        res = await client.post(
            f"{PAYPAL_BASE}/v1/oauth2/token",
            data={"grant_type": "client_credentials"},
            auth=(PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET),
        )
        res.raise_for_status()
        return res.json()["access_token"]


# ---------------------------------------------------------------------------
# Activate subscription (called after user approves in PayPal popup)
# ---------------------------------------------------------------------------


class ActivateSubscriptionRequest(BaseModel):
    subscription_id: str
    billing: str  # "monthly" | "yearly" | "test"


@router.post("/paypal/subscription/activate")
async def activate_subscription(
    body: ActivateSubscriptionRequest,
    background_tasks: BackgroundTasks,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict:
    # Idempotency: skip if already recorded
    existing = (
        db.query(Subscription)
        .filter(Subscription.provider_subscription_id == body.subscription_id)
        .first()
    )
    if existing:
        return {"status": "already_active"}

    # Try to verify subscription status with PayPal.
    # If PayPal is unreachable we still activate — the user has already been
    # charged (PayPal only calls onApprove after a successful payment) and we
    # must not leave them in a paid-but-not-activated state.
    pp_data: dict = {}
    try:
        token = await get_paypal_token()
        async with httpx.AsyncClient() as client:
            res = await client.get(
                f"{PAYPAL_BASE}/v1/billing/subscriptions/{body.subscription_id}",
                headers={"Authorization": f"Bearer {token}"},
            )
        if res.status_code == 200:
            pp_data = res.json()
            pp_status = pp_data.get("status", "")
            if pp_status not in ("ACTIVE", "APPROVAL_PENDING"):
                logger.warning(
                    "Unexpected PayPal subscription status %s for %s",
                    pp_status,
                    body.subscription_id,
                )
        else:
            logger.error(
                "PayPal subscription lookup returned %s: %s",
                res.status_code,
                res.text,
            )
    except Exception:
        logger.exception(
            "Could not verify PayPal subscription %s — activating anyway",
            body.subscription_id,
        )

    subscription = Subscription(
        user_id=current_user.id,
        status=SubscriptionStatusEnum.ACTIVE,
        provider="paypal",
        provider_subscription_id=body.subscription_id,
        start_date=datetime.now(timezone.utc),
    )
    db.add(subscription)
    db.flush()  # gives subscription.id before commit

    # Record the first charge if PayPal returned billing info
    last_payment = pp_data.get("billing_info", {}).get("last_payment", {})
    if last_payment:
        record_payment(
            db,
            user_id=current_user.id,
            subscription_id=subscription.id,
            provider_payment_id=f"{body.subscription_id}-initial",
            amount_usd=float(last_payment.get("amount", {}).get("value", 0)),
            currency=last_payment.get("amount", {}).get("currency_code", "USD"),
        )

    sync_access_level(current_user, db)
    db.commit()

    background_tasks.add_task(resubscribe_contact, current_user.email)
    logger.info("User %s subscribed via PayPal (%s)", current_user.id, body.billing)
    return {"status": "ok"}


# ---------------------------------------------------------------------------
# Subscription info
# ---------------------------------------------------------------------------


class SubscriptionInfoResponse(BaseModel):
    status: str
    next_billing_date: Optional[str]
    cancels_at: Optional[str]
    amount: Optional[str]
    currency: Optional[str]


@router.get("/subscription/info", response_model=SubscriptionInfoResponse)
async def get_subscription_info(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> SubscriptionInfoResponse:
    now = datetime.now(timezone.utc)
    sub = (
        db.query(Subscription)
        .filter(
            Subscription.user_id == current_user.id,
            or_(
                Subscription.status == SubscriptionStatusEnum.ACTIVE,
                and_(
                    Subscription.status.in_(  # type: ignore[union-attr]
                        [SubscriptionStatusEnum.CANCELED, SubscriptionStatusEnum.TRIAL]
                    ),
                    Subscription.end_date > now,  # type: ignore[operator]
                ),
            ),
        )
        .order_by(Subscription.start_date.desc())  # type: ignore[arg-type]
        .first()
    )
    if not sub:
        return SubscriptionInfoResponse(
            status="none",
            next_billing_date=None,
            cancels_at=None,
            amount=None,
            currency=None,
        )

    # Trial: return end_date without calling PayPal.
    if sub.status == SubscriptionStatusEnum.TRIAL:
        return SubscriptionInfoResponse(
            status="trial",
            next_billing_date=None,
            cancels_at=sub.end_date.isoformat() if sub.end_date else None,
            amount=None,
            currency=None,
        )

    # Cancelled-but-still-active: no need to call PayPal, just return end_date.
    if sub.status == SubscriptionStatusEnum.CANCELED:
        return SubscriptionInfoResponse(
            status="canceling",
            next_billing_date=None,
            cancels_at=sub.end_date.isoformat() if sub.end_date else None,
            amount=None,
            currency=None,
        )

    try:
        token = await get_paypal_token()
    except Exception:
        return SubscriptionInfoResponse(
            status=sub.status.value,
            next_billing_date=None,
            cancels_at=None,
            amount=None,
            currency=None,
        )

    async with httpx.AsyncClient() as client:
        res = await client.get(
            f"{PAYPAL_BASE}/v1/billing/subscriptions/{sub.provider_subscription_id}",
            headers={"Authorization": f"Bearer {token}"},
        )

    if res.status_code != 200:
        return SubscriptionInfoResponse(
            status=sub.status.value,
            next_billing_date=None,
            cancels_at=None,
            amount=None,
            currency=None,
        )

    data = res.json()
    billing_info = data.get("billing_info", {})
    next_billing_time = billing_info.get("next_billing_time")
    last_payment = billing_info.get("last_payment", {})
    amount = last_payment.get("amount", {}).get("value")
    currency = last_payment.get("amount", {}).get("currency_code", "USD")

    return SubscriptionInfoResponse(
        status=data.get("status", sub.status.value).lower(),
        next_billing_date=next_billing_time,
        cancels_at=None,
        amount=amount,
        currency=currency,
    )


# ---------------------------------------------------------------------------
# Cancel subscription
# ---------------------------------------------------------------------------


@router.post("/subscription/cancel")
async def cancel_subscription(
    background_tasks: BackgroundTasks,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict:
    sub = (
        db.query(Subscription)
        .filter(
            Subscription.user_id == current_user.id,
            Subscription.status == SubscriptionStatusEnum.ACTIVE,
        )
        .order_by(Subscription.start_date.desc())  # type: ignore[arg-type]
        .first()
    )
    if not sub:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="No active subscription."
        )

    try:
        token = await get_paypal_token()
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY, detail="Could not reach PayPal."
        )

    # Fetch current billing info before cancelling to capture next_billing_time.
    next_billing_time: Optional[str] = None
    async with httpx.AsyncClient() as client:
        info_res = await client.get(
            f"{PAYPAL_BASE}/v1/billing/subscriptions/{sub.provider_subscription_id}",
            headers={"Authorization": f"Bearer {token}"},
        )
        if info_res.status_code == 200:
            next_billing_time = (
                info_res.json().get("billing_info", {}).get("next_billing_time")
            )

    async with httpx.AsyncClient() as client:
        res = await client.post(
            f"{PAYPAL_BASE}/v1/billing/subscriptions/{sub.provider_subscription_id}/cancel",
            json={"reason": "User requested cancellation"},
            headers={
                "Authorization": f"Bearer {token}",
                "Content-Type": "application/json",
            },
        )

    # 204 = success, 422 = already cancelled
    if res.status_code not in (204, 422):
        logger.error("PayPal cancel failed: %s", res.text)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Could not cancel subscription.",
        )

    if next_billing_time:
        access_until = datetime.fromisoformat(next_billing_time.replace("Z", "+00:00"))
    else:
        # PayPal sandbox often omits next_billing_time; fall back to 30 days.
        access_until = datetime.now(timezone.utc) + timedelta(days=30)

    sub.status = SubscriptionStatusEnum.CANCELED
    sub.end_date = access_until
    # User keeps PAID access until end_date — do NOT downgrade here.
    db.commit()

    background_tasks.add_task(unsubscribe_contact, current_user.email)
    logger.info(
        "User %s cancelled their subscription (access until %s)",
        current_user.id,
        access_until,
    )
    return {"status": "cancelled", "access_until": access_until.isoformat()}


# ---------------------------------------------------------------------------
# Webhook (handles renewals, cancellations, failures)
# ---------------------------------------------------------------------------


@router.post("/paypal/webhook", status_code=status.HTTP_200_OK)
async def paypal_webhook(
    request: Request,
    db: Session = Depends(get_db),
) -> dict:
    try:
        event = await request.json()
    except Exception:
        return {"status": "ignored"}

    event_type = event.get("event_type", "")
    resource = event.get("resource", {})

    if event_type == "BILLING.SUBSCRIPTION.CANCELLED":
        sub_id = resource.get("id")
        if sub_id:
            sub = (
                db.query(Subscription)
                .filter(Subscription.provider_subscription_id == sub_id)
                .first()
            )
            if sub and sub.status != SubscriptionStatusEnum.CANCELED:
                sub.status = SubscriptionStatusEnum.CANCELED
                # Only set end_date to now if not already set (e.g. cancelled via our API).
                if sub.end_date is None:
                    sub.end_date = datetime.now(timezone.utc)
                db.commit()
                logger.info("Subscription %s cancelled via webhook", sub_id)
            # User's subscription_status is NOT touched here; the lazy downgrade
            # in get_current_user will handle it when end_date passes.

    elif event_type == "BILLING.SUBSCRIPTION.SUSPENDED":
        sub_id = resource.get("id")
        if sub_id:
            sub = (
                db.query(Subscription)
                .filter(Subscription.provider_subscription_id == sub_id)
                .first()
            )
            if sub:
                sub.status = SubscriptionStatusEnum.PAST_DUE
                db.flush()
                user = db.query(User).filter(User.id == sub.user_id).first()
                if user:
                    sync_access_level(user, db)
                db.commit()
                logger.info(
                    "Subscription %s suspended — user downgraded to free", sub_id
                )

    elif event_type == "PAYMENT.SALE.COMPLETED":
        # Fires on every successful recurring charge
        sale_id = resource.get("id")
        sub_id = resource.get("billing_agreement_id")  # PayPal subscription ID
        amount = float(resource.get("amount", {}).get("total", 0))
        currency = resource.get("amount", {}).get("currency", "USD")
        if sale_id and sub_id:
            sub = (
                db.query(Subscription)
                .filter(Subscription.provider_subscription_id == sub_id)
                .first()
            )
            if sub:
                record_payment(
                    db,
                    user_id=sub.user_id,
                    subscription_id=sub.id,
                    provider_payment_id=sale_id,
                    amount_usd=amount,
                    currency=currency,
                )
                db.commit()

    elif event_type == "BILLING.SUBSCRIPTION.ACTIVATED":
        sub_id = resource.get("id")
        if sub_id:
            sub = (
                db.query(Subscription)
                .filter(Subscription.provider_subscription_id == sub_id)
                .first()
            )
            if sub and sub.status != SubscriptionStatusEnum.ACTIVE:
                sub.status = SubscriptionStatusEnum.ACTIVE
                db.flush()
                user = db.query(User).filter(User.id == sub.user_id).first()
                if user:
                    sync_access_level(user, db)
                db.commit()

    return {"status": "ok"}
