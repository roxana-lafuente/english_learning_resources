"""drop_user_progress_table

Revision ID: 7df49f54c1d9
Revises: 69f3f21635f8
Create Date: 2026-07-16 13:25:00.480425

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


# revision identifiers, used by Alembic.
revision: str = "7df49f54c1d9"
down_revision: Union[str, None] = "69f3f21635f8"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.drop_table("user_progress")


def downgrade() -> None:
    op.create_table(
        "user_progress",
        sa.Column("id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("user_id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("lesson_id", postgresql.UUID(as_uuid=True), nullable=False),
        sa.Column("completed", sa.Boolean(), nullable=False, server_default="false"),
        sa.Column("score", sa.Integer(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=True),
        sa.ForeignKeyConstraint(["lesson_id"], ["lessons.id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint(
            "user_id", "lesson_id", name="uq_user_progress_user_lesson"
        ),
    )
    op.create_index("ix_user_progress_completed", "user_progress", ["completed"])
    op.create_index("ix_user_progress_lesson_id", "user_progress", ["lesson_id"])
    op.create_index("ix_user_progress_user_id", "user_progress", ["user_id"])
