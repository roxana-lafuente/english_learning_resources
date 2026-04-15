"""merge is_admin and other head

Revision ID: fb7afd285385
Revises: b1c2d3e4f5a6, d1e2f3a4b5c6
Create Date: 2026-04-15 16:20:00.520113

"""

from typing import Sequence, Union


# revision identifiers, used by Alembic.
revision: str = "fb7afd285385"
down_revision: Union[str, Sequence[str], None] = ("b1c2d3e4f5a6", "d1e2f3a4b5c6")
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
