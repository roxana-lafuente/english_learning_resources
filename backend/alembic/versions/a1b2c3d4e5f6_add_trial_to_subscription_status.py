"""Add trial value to subscription_status enum on users

Revision ID: a1b2c3d4e5f6
Revises: f1a2b3c4d5e6
Create Date: 2026-04-14 00:00:00.000000

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "a1b2c3d4e5f6"
down_revision: Union[str, None] = "f1a2b3c4d5e6"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

# Both enums store member *names* in uppercase (FREE, PAID, ACTIVE, TRIAL, …)
# because SQLAlchemy uses enum member names as DB labels.


def upgrade() -> None:
    # ADD VALUE cannot be used in the same transaction as statements that use the
    # new label — manually commit/begin around it.
    conn = op.get_bind()
    conn.execute(sa.text("COMMIT"))
    conn.execute(
        sa.text("ALTER TYPE subscription_status ADD VALUE IF NOT EXISTS 'TRIAL'")
    )
    conn.execute(sa.text("BEGIN"))

    # Backfill: PAID users with only a live TRIAL subscription → TRIAL
    conn.execute(
        sa.text(
            """
            UPDATE users
            SET subscription_status = 'TRIAL'::subscription_status
            WHERE subscription_status::text = 'PAID'
              AND NOT EXISTS (
                  SELECT 1 FROM subscriptions
                  WHERE subscriptions.user_id = users.id
                    AND subscriptions.status::text = 'ACTIVE'
              )
              AND EXISTS (
                  SELECT 1 FROM subscriptions
                  WHERE subscriptions.user_id = users.id
                    AND subscriptions.status::text = 'TRIAL'
                    AND subscriptions.end_date > NOW()
              )
            """
        )
    )
    # Backfill: PAID users with no active or live trial subscription → FREE
    conn.execute(
        sa.text(
            """
            UPDATE users
            SET subscription_status = 'FREE'::subscription_status
            WHERE subscription_status::text = 'PAID'
              AND NOT EXISTS (
                  SELECT 1 FROM subscriptions
                  WHERE subscriptions.user_id = users.id
                    AND subscriptions.status::text = 'ACTIVE'
              )
              AND NOT EXISTS (
                  SELECT 1 FROM subscriptions
                  WHERE subscriptions.user_id = users.id
                    AND subscriptions.status::text IN ('TRIAL', 'CANCELED')
                    AND subscriptions.end_date > NOW()
              )
            """
        )
    )


def downgrade() -> None:
    op.execute(
        sa.text(
            """
            UPDATE users
            SET subscription_status = 'PAID'::subscription_status
            WHERE subscription_status::text = 'TRIAL'
            """
        )
    )
    # PostgreSQL does not support removing enum values.
