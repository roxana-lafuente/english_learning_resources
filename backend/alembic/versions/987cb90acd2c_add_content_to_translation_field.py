"""add content to translation_field

Revision ID: 987cb90acd2c
Revises: 53f0cda8f06d
Create Date: 2026-04-11 13:44:42.031823

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '987cb90acd2c'
down_revision: Union[str, None] = '53f0cda8f06d'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Use op.execute to run raw SQL
    # Note: ALTER TYPE ... ADD VALUE cannot be executed within a transaction block in some Postgres versions.
    # We can use op.get_bind().execute(sa.text(...)) but op.execute should work too.
    # In some cases we might need to use op.execute("COMMIT") but let's try this first.
    op.execute("ALTER TYPE translation_field ADD VALUE 'CONTENT'")


def downgrade() -> None:
    # Downgrading an enum value is hard in Postgres. 
    # Usually you'd have to rename the old type, create a new one, and update columns.
    # For now, I'll just leave it as is.
    pass
