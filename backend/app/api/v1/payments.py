import logging
from datetime import datetime, timezone

import httpx
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.config import PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, PAYPAL_SANDBOX
from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.payment import Payment, PaymentStatus
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.user import SubscriptionStatus, User

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/payments", tags=["payments"])

PAYPAL_BASE = (
    "https://api-m.sandbox.paypal.com" if PAYPAL_SANDBOX else "https://api-m.paypal.com"
)

PLAN_PRICES = {
    "monthly": {"amount": "25.00", "description": "Lingua-e Pro (Monthly)"},
    "yearly": {"amount": "120.00", "description": "Lingua-e Pro (Yearly)"},
}


async def get_paypal_token() -> str:
    async with httpx.AsyncClient() as client:
        res = await client.post(
            f"{PAYPAL_BASE}/v1/oauth2/token",
            data={"grant_type": "client_credentials"},
            auth=(PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET),
        )
        res.raise_for_status()
        return res.json()["access_token"]


class CreateOrderRequest(BaseModel):
    billing: str  # "monthly" | "yearly"


class CreateOrderResponse(BaseModel):
    order_id: str


class CaptureOrderRequest(BaseModel):
    order_id: str
    billing: str


@router.post("/paypal/order", response_model=CreateOrderResponse)
async def create_order(
    body: CreateOrderRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> CreateOrderResponse:
    billing = body.billing if body.billing in PLAN_PRICES else "monthly"
    plan = PLAN_PRICES[billing]

    try:
        token = await get_paypal_token()
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY, detail="Could not reach PayPal."
        )

    async with httpx.AsyncClient() as client:
        res = await client.post(
            f"{PAYPAL_BASE}/v2/checkout/orders",
            json={
                "intent": "CAPTURE",
                "purchase_units": [
                    {
                        "amount": {"currency_code": "USD", "value": plan["amount"]},
                        "description": plan["description"],
                        "custom_id": str(current_user.id),
                    }
                ],
            },
            headers={
                "Authorization": f"Bearer {token}",
                "Content-Type": "application/json",
            },
        )

    if res.status_code not in (200, 201):
        logger.error("PayPal order creation failed: %s", res.text)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Could not create PayPal order.",
        )

    return CreateOrderResponse(order_id=res.json()["id"])


@router.post("/paypal/capture")
async def capture_order(
    body: CaptureOrderRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> dict:
    try:
        token = await get_paypal_token()
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY, detail="Could not reach PayPal."
        )

    async with httpx.AsyncClient() as client:
        res = await client.post(
            f"{PAYPAL_BASE}/v2/checkout/orders/{body.order_id}/capture",
            headers={
                "Authorization": f"Bearer {token}",
                "Content-Type": "application/json",
            },
            json={},
        )

    if res.status_code not in (200, 201):
        logger.error("PayPal capture failed: %s", res.text)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY, detail="Payment capture failed."
        )

    data = res.json()
    capture = data["purchase_units"][0]["payments"]["captures"][0]
    capture_id = capture["id"]
    amount = float(capture["amount"]["value"])

    existing = (
        db.query(Payment).filter(Payment.provider_payment_id == capture_id).first()
    )
    if existing:
        return {"status": "already_processed"}

    payment = Payment(
        user_id=current_user.id,
        amount_usd=amount,
        currency="USD",
        status=PaymentStatus.COMPLETED,
        provider="paypal",
        provider_payment_id=capture_id,
    )
    db.add(payment)

    subscription = (
        db.query(Subscription).filter(Subscription.user_id == current_user.id).first()
    )
    if subscription:
        subscription.status = SubscriptionStatusEnum.ACTIVE
        subscription.provider_subscription_id = capture_id
    else:
        subscription = Subscription(
            user_id=current_user.id,
            status=SubscriptionStatusEnum.ACTIVE,
            provider="paypal",
            provider_subscription_id=capture_id,
            start_date=datetime.now(timezone.utc),
        )
        db.add(subscription)

    current_user.subscription_status = SubscriptionStatus.PAID
    db.commit()

    logger.info("User %s upgraded to paid via PayPal", current_user.id)
    return {"status": "ok"}
