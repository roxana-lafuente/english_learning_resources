"""Drop unused user fields: streak_count, last_practice_date, main_goal

Revision ID: f1a2b3c4d5e6
Revises: ea9262ef44a6
Create Date: 2026-04-14 00:00:00.000000

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "f1a2b3c4d5e6"
down_revision: Union[str, None] = "ea9262ef44a6"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.drop_index("ix_users_streak_count", table_name="users")
    op.drop_column("users", "streak_count")
    # Re-add last_practice_date and main_goal which were mistakenly dropped
    op.add_column(
        "users",
        sa.Column("last_practice_date", sa.DateTime(timezone=True), nullable=True),
    )
    op.add_column(
        "users",
        sa.Column("main_goal", sa.Text(), nullable=True),
    )
    op.create_index("ix_users_last_practice_date", "users", ["last_practice_date"])


def downgrade() -> None:
    op.drop_index("ix_users_last_practice_date", table_name="users")
    op.drop_column("users", "last_practice_date")
    op.drop_column("users", "main_goal")
    op.add_column(
        "users",
        sa.Column("streak_count", sa.Integer(), server_default="0", nullable=False),
    )
    op.create_index("ix_users_streak_count", "users", ["streak_count"])
