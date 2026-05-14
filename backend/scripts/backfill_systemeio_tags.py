"""Re-apply the Lingua-App tag to all contacts in Systeme.io.

Contacts created during a window where the tag application was broken
will be missing the tag. This script iterates over every user in the DB
and calls resubscribe_contact (find contact + apply tag) for each one.

Usage (from backend/):
    python scripts/backfill_systemeio_tags.py            # dry run
    python scripts/backfill_systemeio_tags.py --write    # actually tag
"""

import argparse
import os
import sys

sys.path.append(os.path.join(os.getcwd()))

from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models.user import User
from app.services import systemeio


def run(write: bool) -> None:
    db: Session = SessionLocal()
    try:
        users = db.query(User).filter(User.email.isnot(None)).all()
        print(f"Found {len(users)} users.")

        if not write:
            print("Dry run — pass --write to actually apply tags.")
            return

        ok = 0
        skipped = 0
        for user in users:
            if not user.email:
                skipped += 1
                continue
            try:
                systemeio.resubscribe_contact(user.email)
                ok += 1
            except Exception:
                import logging

                logging.getLogger(__name__).exception("Failed to tag %s", user.email)
                skipped += 1

        print(f"Tagged {ok} contacts, skipped {skipped}.")
    finally:
        db.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    run(args.write)
