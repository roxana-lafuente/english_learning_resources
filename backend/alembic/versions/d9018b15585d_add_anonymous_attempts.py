"""add anonymous_attempts table

Revision ID: d9018b15585d
Revises: 4dc0d33808fd
Create Date: 2026-04-26 00:00:00.000000
"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

revision: str = "d9018b15585d"
down_revision: Union[str, None] = "4dc0d33808fd"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "anonymous_attempts",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column("session_id", sa.String(length=36), nullable=False),
        sa.Column(
            "exercise_id",
            postgresql.UUID(as_uuid=True),
            sa.ForeignKey("exercises.id", ondelete="SET NULL"),
            nullable=True,
        ),
        sa.Column("user_answer", sa.Text(), nullable=False),
        sa.Column("is_correct", sa.Boolean(), nullable=False),
        sa.Column(
            "attempted_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
    )
    op.create_index(
        "ix_anonymous_attempts_session_id",
        "anonymous_attempts",
        ["session_id"],
    )


def downgrade() -> None:
    op.drop_index(
        "ix_anonymous_attempts_session_id",
        table_name="anonymous_attempts",
    )
    op.drop_table("anonymous_attempts")
