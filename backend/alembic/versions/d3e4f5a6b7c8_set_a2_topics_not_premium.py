"""set_a2_topics_not_premium

Revision ID: d3e4f5a6b7c8
Revises: abe06d0c243c
Create Date: 2026-07-17 00:00:00.000000

"""

from typing import Sequence, Union

from alembic import op

# revision identifiers, used by Alembic.
revision: str = "d3e4f5a6b7c8"
down_revision: Union[str, None] = "abe06d0c243c"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("UPDATE topics SET is_premium = false WHERE level = 'A2'")


def downgrade() -> None:
    # Re-mark all A2 topics as premium (they were all premium before this
    # migration — no A2 topics were free prior to this change).
    op.execute("UPDATE topics SET is_premium = true WHERE level = 'A2'")
