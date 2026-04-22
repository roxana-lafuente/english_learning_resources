"""add utm_source to users

Revision ID: a1b2c3d4e5f6
Revises: eea5e50a955c
Create Date: 2026-04-22 00:00:00.000000

"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "a1b2c3d4e5f6"
down_revision: str | None = "eea5e50a955c"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.add_column(
        "users",
        sa.Column("utm_source", sa.String(255), nullable=True),
    )


def downgrade() -> None:
    op.drop_column("users", "utm_source")
