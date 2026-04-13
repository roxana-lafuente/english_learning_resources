"""drop_italian_support

Revision ID: c3f1a2b4d5e6
Revises: 8ef8d4eb1774
Create Date: 2026-04-13 00:00:00.000000

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

# revision identifiers, used by Alembic.
revision: str = "c3f1a2b4d5e6"
down_revision: Union[str, None] = "8ef8d4eb1774"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Delete Italian translations (cast to text; DB stores uppercase 'IT')
    op.execute("DELETE FROM translations WHERE lower(language::text) = 'it'")

    # Set Italian native_language users to NULL (DB stores uppercase 'IT')
    op.execute(
        "UPDATE users SET native_language = NULL WHERE lower(native_language::text) = 'it'"
    )

    # Drop description_it column from topics
    op.drop_column("topics", "description_it")

    # Recreate translation_language enum without 'it'
    # (existing DB values are uppercase e.g. 'ES'; lower() normalises them)
    op.execute("ALTER TYPE translation_language RENAME TO translation_language_old")
    op.execute("CREATE TYPE translation_language AS ENUM ('es')")
    op.execute(
        "ALTER TABLE translations ALTER COLUMN language "
        "TYPE translation_language USING lower(language::text)::translation_language"
    )
    op.execute("DROP TYPE translation_language_old")

    # Recreate native_language enum without 'it'
    # (existing DB values are uppercase e.g. 'ES', 'EN'; lower() normalises them)
    op.execute("ALTER TYPE native_language RENAME TO native_language_old")
    op.execute("CREATE TYPE native_language AS ENUM ('es', 'en')")
    op.execute(
        "ALTER TABLE users ALTER COLUMN native_language "
        "TYPE native_language USING lower(native_language::text)::native_language"
    )
    op.execute("DROP TYPE native_language_old")


def downgrade() -> None:
    # Restore native_language enum with 'it'
    op.execute("ALTER TYPE native_language RENAME TO native_language_old")
    op.execute("CREATE TYPE native_language AS ENUM ('es', 'it', 'en')")
    op.execute(
        "ALTER TABLE users ALTER COLUMN native_language "
        "TYPE native_language USING native_language::text::native_language"
    )
    op.execute("DROP TYPE native_language_old")

    # Restore translation_language enum with 'it'
    op.execute("ALTER TYPE translation_language RENAME TO translation_language_old")
    op.execute("CREATE TYPE translation_language AS ENUM ('es', 'it')")
    op.execute(
        "ALTER TABLE translations ALTER COLUMN language "
        "TYPE translation_language USING language::text::translation_language"
    )
    op.execute("DROP TYPE translation_language_old")

    # Restore description_it column
    op.add_column("topics", sa.Column("description_it", sa.Text(), nullable=True))
