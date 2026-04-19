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
    op.execute("DROP INDEX IF EXISTS ix_users_streak_count")
    op.execute("ALTER TABLE users DROP COLUMN IF EXISTS streak_count")
    op.execute(
        "ALTER TABLE users ADD COLUMN IF NOT EXISTS last_practice_date"
        " TIMESTAMP WITH TIME ZONE"
    )
    op.execute("ALTER TABLE users ADD COLUMN IF NOT EXISTS main_goal TEXT")
    op.execute(
        "CREATE INDEX IF NOT EXISTS ix_users_last_practice_date"
        " ON users (last_practice_date)"
    )


def downgrade() -> None:
    op.drop_index("ix_users_last_practice_date", table_name="users")
    op.drop_column("users", "last_practice_date")
    op.drop_column("users", "main_goal")
    op.add_column(
        "users",
        sa.Column("streak_count", sa.Integer(), server_default="0", nullable=False),
    )
    op.create_index("ix_users_streak_count", "users", ["streak_count"])
