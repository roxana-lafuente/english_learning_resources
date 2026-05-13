"""Add C1+ to cefr_level enum

Revision ID: c1plus0000aa
Revises: b3c4d5e6f7a8
Create Date: 2026-05-13 00:00:00.000000

The level test caps out at "C1+" (above B2 with a streak of 2 correct).
Previously the frontend downgraded this to C1 before saving; we now keep
the raw result so the account page can show it accurately.
"""

from typing import Sequence, Union

from alembic import op

revision: str = "c1plus0000aa"
down_revision: Union[str, None] = "b3c4d5e6f7a8"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    with op.get_context().autocommit_block():
        op.execute("ALTER TYPE cefr_level ADD VALUE IF NOT EXISTS 'C1+'")


def downgrade() -> None:
    # Postgres cannot drop an enum value once added.
    pass
