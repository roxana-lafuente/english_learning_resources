"""add_is_premium_to_topics

Revision ID: e1f2a3b4c5d6
Revises: 8ef8d4eb1774
Create Date: 2026-04-13 00:00:00.000000

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

# revision identifiers, used by Alembic.
revision: str = "e1f2a3b4c5d6"
down_revision: Union[str, None] = "d7f3a1c2e4b5"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "topics",
        sa.Column(
            "is_premium",
            sa.Boolean(),
            nullable=False,
            server_default="false",
        ),
    )
    # Mark "Daily standup" (A1 level) as premium
    op.execute("UPDATE topics SET is_premium = true WHERE slug = 'daily-standup-a1'")


def downgrade() -> None:
    op.drop_column("topics", "is_premium")
