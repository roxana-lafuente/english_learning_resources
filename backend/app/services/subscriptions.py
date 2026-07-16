import logging
from datetime import datetime, timezone

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.user import SubscriptionStatus, User

logger = logging.getLogger(__name__)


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
