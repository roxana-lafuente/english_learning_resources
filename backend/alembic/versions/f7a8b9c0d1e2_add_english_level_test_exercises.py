"""add english_level_test_exercises table

Revision ID: f7a8b9c0d1e2
Revises: d9018b15585d
Create Date: 2026-04-27 00:00:00.000000
"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

revision: str = "f7a8b9c0d1e2"
down_revision: Union[str, None] = "d9018b15585d"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "english_level_test_exercises",
        sa.Column("id", postgresql.UUID(as_uuid=True), primary_key=True),
        sa.Column(
            "level",
            postgresql.ENUM(
                "A1",
                "A2",
                "B1",
                "B2",
                "C1",
                "C2",
                name="cefr_level",
                create_type=False,
            ),
            nullable=False,
        ),
        sa.Column("order_index", sa.Float(), nullable=False),
        sa.Column("type", sa.String(length=50), nullable=False),
        sa.Column("question", sa.Text(), nullable=False),
        sa.Column("content", sa.Text(), nullable=True),
        sa.Column("correct_answer", sa.Text(), nullable=True),
        sa.Column("options", postgresql.JSONB(), nullable=True),
        sa.Column("explanation", sa.Text(), nullable=True),
        sa.Column("translations", postgresql.JSONB(), nullable=True),
    )
    op.create_index(
        "ix_english_level_test_exercises_level",
        "english_level_test_exercises",
        ["level"],
    )


def downgrade() -> None:
    op.drop_index(
        "ix_english_level_test_exercises_level",
        table_name="english_level_test_exercises",
    )
    op.drop_table("english_level_test_exercises")
