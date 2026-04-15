"""Make correct_answer nullable for informational exercise types

Revision ID: a2b3c4d5e6f7
Revises: fb7afd285385
Create Date: 2026-04-15 17:00:00.000000

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "a2b3c4d5e6f7"
down_revision: Union[str, Sequence[str], None] = "fb7afd285385"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

_INFORMATIONAL_TYPES = ("theory", "vocabulary", "matching")


def upgrade() -> None:
    op.alter_column("exercises", "correct_answer", nullable=True)
    # Clear the now-meaningless placeholder values stored by the old seed
    op.execute(
        sa.text(
            "UPDATE exercises SET correct_answer = NULL"
            " WHERE type IN :types AND correct_answer IN ('understood', 'matched')"
        ).bindparams(sa.bindparam("types", value=_INFORMATIONAL_TYPES, expanding=True))
    )


def downgrade() -> None:
    # Restore a placeholder so the NOT NULL constraint can be re-added
    op.execute(
        sa.text(
            "UPDATE exercises SET correct_answer = 'understood'"
            " WHERE type IN :types AND correct_answer IS NULL"
        ).bindparams(sa.bindparam("types", value=_INFORMATIONAL_TYPES, expanding=True))
    )
    op.alter_column("exercises", "correct_answer", nullable=False)
