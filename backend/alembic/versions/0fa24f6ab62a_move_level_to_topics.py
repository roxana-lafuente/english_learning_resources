"""move level from exercises to topics

Revision ID: 0fa24f6ab62a
Revises: a83452f4858c
Create Date: 2026-04-10 00:00:00.000000

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

# revision identifiers, used by Alembic.
revision: str = "0fa24f6ab62a"
down_revision: Union[str, None] = "a83452f4858c"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Add level column to topics (reuses existing cefr_level enum from users table)
    op.add_column(
        "topics",
        sa.Column(
            "level",
            sa.Enum(
                "A1", "A2", "B1", "B2", "C1", "C2", name="cefr_level", create_type=False
            ),
            nullable=True,
        ),
    )
    op.create_index("ix_topics_level", "topics", ["level"], unique=False)

    # Remove difficulty_level from exercises
    op.drop_index("ix_exercises_difficulty_level", table_name="exercises")
    op.drop_column("exercises", "difficulty_level")


def downgrade() -> None:
    # Re-add difficulty_level to exercises
    op.add_column(
        "exercises",
        sa.Column(
            "difficulty_level",
            sa.Integer(),
            nullable=False,
            server_default="1",
        ),
    )
    op.create_index(
        "ix_exercises_difficulty_level", "exercises", ["difficulty_level"], unique=False
    )

    # Remove level from topics
    op.drop_index("ix_topics_level", table_name="topics")
    op.drop_column("topics", "level")
