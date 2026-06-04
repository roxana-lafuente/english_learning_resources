"""fix experimentusercontext enum case to uppercase

Revision ID: 6d49a0ae9590
Revises: 06e15a417f59
Create Date: 2026-06-03 20:40:17.585453

SQLAlchemy serialises Python enum members by their .name (uppercase), so the
PostgreSQL enum labels must be uppercase to match. The original migration
created them as lowercase, causing every INSERT to fail with
'invalid input value for enum experimentusercontext'.
"""

from typing import Sequence, Union

from alembic import op


# revision identifiers, used by Alembic.
revision: str = "6d49a0ae9590"
down_revision: Union[str, None] = "06e15a417f59"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Only rename if the lowercase labels still exist (idempotent guard).
    op.execute(
        """
        DO $$
        BEGIN
            IF EXISTS (
                SELECT 1 FROM pg_enum
                JOIN pg_type ON pg_enum.enumtypid = pg_type.oid
                WHERE pg_type.typname = 'experimentusercontext'
                  AND pg_enum.enumlabel = 'all'
            ) THEN
                ALTER TYPE experimentusercontext RENAME VALUE 'all'       TO 'ALL';
                ALTER TYPE experimentusercontext RENAME VALUE 'logged_in'  TO 'LOGGED_IN';
                ALTER TYPE experimentusercontext RENAME VALUE 'logged_out' TO 'LOGGED_OUT';
            END IF;
        END
        $$;
        """
    )
    # Fix the server_default that was written as 'all' (lowercase).
    op.execute("ALTER TABLE experiments ALTER COLUMN user_context SET DEFAULT 'ALL'")


def downgrade() -> None:
    op.execute(
        """
        DO $$
        BEGIN
            IF EXISTS (
                SELECT 1 FROM pg_enum
                JOIN pg_type ON pg_enum.enumtypid = pg_type.oid
                WHERE pg_type.typname = 'experimentusercontext'
                  AND pg_enum.enumlabel = 'ALL'
            ) THEN
                ALTER TYPE experimentusercontext RENAME VALUE 'ALL'       TO 'all';
                ALTER TYPE experimentusercontext RENAME VALUE 'LOGGED_IN'  TO 'logged_in';
                ALTER TYPE experimentusercontext RENAME VALUE 'LOGGED_OUT' TO 'logged_out';
            END IF;
        END
        $$;
        """
    )
    op.execute("ALTER TABLE experiments ALTER COLUMN user_context SET DEFAULT 'all'")
