"""Backfill utm_source for existing Systeme.io contacts.

For every user in the DB that has a utm_source set, calls add_contact
which will PATCH the existing Systeme.io contact with the utm_source field.

Usage (from backend/):
    python scripts/backfill_utm_source.py            # dry run
    python scripts/backfill_utm_source.py --write    # actually update
"""

import argparse
import logging
import os
import sys

sys.path.append(os.path.join(os.getcwd()))

from app.database import SessionLocal
from app.models.user import User
from app.services import systemeio

logging.basicConfig(level=logging.WARNING)


def run(write: bool) -> None:
    db = SessionLocal()
    try:
        users = (
            db.query(User)
            .filter(User.email.isnot(None), User.utm_source.isnot(None))
            .all()
        )
        print(f"Found {len(users)} users with utm_source.")

        if not write:
            print("Dry run — pass --write to actually update contacts.")
            return

        ok = 0
        skipped = 0
        for user in users:
            try:
                systemeio.add_contact(user.email, user.name, user.utm_source)
                ok += 1
            except Exception:
                logging.getLogger(__name__).exception("Failed to update %s", user.email)
                skipped += 1

        print(f"Updated {ok} contacts, skipped {skipped}.")
    finally:
        db.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    run(args.write)
