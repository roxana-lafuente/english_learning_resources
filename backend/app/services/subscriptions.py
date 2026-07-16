import logging
from datetime import datetime, timezone

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.user import SubscriptionStatus, User

logger = logging.getLogger(__name__)


def sync_access_level(user: User, db: Session) -> None:
    """Derive the correct subscription_status from the subscriptions table and
    write it to user.subscription_status if it differs.

    Must be called after the relevant Subscription row has been flushed.
    Must NOT call db.commit() — the caller owns the transaction.
    """
    now = datetime.now(timezone.utc)
    paid = (
        db.query(Subscription)
        .filter(
            Subscription.user_id == user.id,
            Subscription.status.in_(  # type: ignore[union-attr]
                [SubscriptionStatusEnum.ACTIVE, SubscriptionStatusEnum.CANCELED]
            ),
            (Subscription.status == SubscriptionStatusEnum.ACTIVE)
            | (Subscription.end_date > now),  # type: ignore[operator]
        )
        .first()
    )
    if paid:
        correct = SubscriptionStatus.PAID
    else:
        # A PAST_DUE subscription (failed payment) blocks TRIAL access.
        past_due = (
            db.query(Subscription)
            .filter(
                Subscription.user_id == user.id,
                Subscription.status == SubscriptionStatusEnum.PAST_DUE,
            )
            .first()
        )
        if past_due:
            correct = SubscriptionStatus.FREE
        else:
            trial = (
                db.query(Subscription)
                .filter(
                    Subscription.user_id == user.id,
                    Subscription.status == SubscriptionStatusEnum.TRIAL,
                    Subscription.end_date > now,  # type: ignore[operator]
                )
                .first()
            )
            correct = SubscriptionStatus.TRIAL if trial else SubscriptionStatus.FREE
    if user.subscription_status != correct:
        user.subscription_status = correct


def expire_trials(db: Session) -> int:
    """Downgrade TRIAL users whose trial end_date has passed to FREE.

    Returns the number of users expired.
    """
    now = datetime.now(timezone.utc)

    expired_user_ids_stmt = select(Subscription.user_id).where(
        Subscription.status == SubscriptionStatusEnum.TRIAL,
        Subscription.end_date < now,
    )

    count: int = (
        db.query(User)
        .filter(
            User.subscription_status == SubscriptionStatus.TRIAL,
            User.id.in_(expired_user_ids_stmt),
        )
        .update(
            {User.subscription_status: SubscriptionStatus.FREE},
            synchronize_session="fetch",
        )
    )

    if count:
        db.query(Subscription).filter(
            Subscription.status == SubscriptionStatusEnum.TRIAL,
            Subscription.end_date < now,
        ).update(
            {Subscription.status: SubscriptionStatusEnum.CANCELED},
            synchronize_session="fetch",
        )
        db.commit()
        logger.info("Expired %d trial(s) past end_date.", count)
    else:
        logger.debug("No expired trials found.")

    return count
