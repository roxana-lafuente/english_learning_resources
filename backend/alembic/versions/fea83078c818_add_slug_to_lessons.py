"""add slug to lessons

Revision ID: fea83078c818
Revises: 6abcf543b1ac
Create Date: 2026-04-11 15:23:04.389871

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "fea83078c818"
down_revision: Union[str, None] = "6abcf543b1ac"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("lessons", sa.Column("slug", sa.String(length=255), nullable=True))
    op.create_unique_constraint("uq_lessons_slug", "lessons", ["slug"])


def downgrade() -> None:
    op.drop_constraint("uq_lessons_slug", "lessons", type_="unique")
    op.drop_column("lessons", "slug")
