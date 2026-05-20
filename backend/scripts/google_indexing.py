"""Submit all Lingua-e sitemap URLs to the Google Indexing API.

Usage:
    # Dry run — prints URLs without submitting
    python3 -m scripts.google_indexing --dry-run

    # Live run — submits every URL to Google
    python3 -m scripts.google_indexing

Credentials:
    Set GOOGLE_INDEXING_CREDENTIALS to a local service-account JSON key path,
    or GOOGLE_INDEXING_CREDENTIALS_JSON to the raw JSON contents (Railway).
    The service account must be a verified owner in Google Search Console.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import tempfile
from pathlib import Path
from xml.etree import ElementTree

import requests
from dotenv import load_dotenv

load_dotenv()

SITEMAP_URL = "https://www.lingua-e.com/sitemap.xml"
INDEXING_ENDPOINT = "https://indexing.googleapis.com/v3/urlNotifications:publish"
INDEXING_SCOPE = "https://www.googleapis.com/auth/indexing"


def _resolve_credentials() -> str | None:
    """Return a path to a usable service-account JSON key file, or None."""
    raw_json = os.environ.get("GOOGLE_INDEXING_CREDENTIALS_JSON", "").strip()
    if raw_json:
        fd, path = tempfile.mkstemp(suffix=".json", prefix="indexing-creds-")
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                f.write(raw_json)
            return path
        except OSError as exc:
            print(
                f"ERROR: could not write credentials to temp file: {exc}",
                file=sys.stderr,
            )
            return None

    file_path = os.environ.get("GOOGLE_INDEXING_CREDENTIALS", "").strip()
    if file_path and Path(file_path).is_file():
        return file_path

    return None


def _build_session(credentials_path: str) -> requests.Session:
    """Return a requests Session that adds a Bearer token to every request."""
    from google.auth.transport.requests import AuthorizedSession
    from google.oauth2 import service_account

    creds = service_account.Credentials.from_service_account_file(
        credentials_path, scopes=[INDEXING_SCOPE]
    )
    return AuthorizedSession(creds)  # type: ignore[return-value]


def _fetch_urls(sitemap_url: str) -> list[str]:
    """Fetch sitemap XML and return all <loc> URLs."""
    try:
        resp = requests.get(sitemap_url, timeout=15)
        resp.raise_for_status()
    except requests.RequestException as exc:
        print(f"ERROR: could not fetch sitemap: {exc}", file=sys.stderr)
        sys.exit(1)

    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    try:
        root = ElementTree.fromstring(resp.content)
    except ElementTree.ParseError as exc:
        print(f"ERROR: could not parse sitemap XML: {exc}", file=sys.stderr)
        sys.exit(1)

    urls = [loc.text.strip() for loc in root.findall(".//sm:loc", ns) if loc.text]
    return urls


def _submit_urls(
    session: requests.Session,
    urls: list[str],
) -> tuple[list[str], list[str]]:
    """Submit URLs one by one. Returns (succeeded, skipped)."""
    succeeded: list[str] = []
    skipped: list[str] = []

    for url in urls:
        try:
            resp = session.post(
                INDEXING_ENDPOINT,
                json={"url": url, "type": "URL_UPDATED"},
                timeout=15,
            )
        except requests.RequestException as exc:
            print(f"  FAIL  {url}  (network error: {exc})")
            skipped.append(url)
            continue

        if resp.status_code == 429:
            print(f"  QUOTA {url}  (429 — daily quota exceeded, stopping)")
            skipped.extend(urls[len(succeeded) + len(skipped) :])
            break
        elif resp.status_code in (200, 204):
            print(f"  OK    {url}")
            succeeded.append(url)
        else:
            try:
                detail = resp.json().get("error", {}).get("message", resp.text[:120])
            except json.JSONDecodeError:
                detail = resp.text[:120]
            print(f"  FAIL  {url}  ({resp.status_code}: {detail})")
            skipped.append(url)

    return succeeded, skipped


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Submit Lingua-e sitemap URLs to the Google Indexing API."
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Print URLs that would be submitted without actually submitting.",
    )
    args = parser.parse_args()

    # Resolve credentials
    credentials_path = _resolve_credentials()
    if not credentials_path and not args.dry_run:
        print(
            "ERROR: no credentials found.\n"
            "Set GOOGLE_INDEXING_CREDENTIALS to the path of your service-account\n"
            "JSON key file, or GOOGLE_INDEXING_CREDENTIALS_JSON to its contents.",
            file=sys.stderr,
        )
        sys.exit(1)

    # Fetch sitemap
    print(f"Fetching sitemap from {SITEMAP_URL} ...")
    urls = _fetch_urls(SITEMAP_URL)
    print(f"Found {len(urls)} URLs.\n")

    if args.dry_run:
        for url in urls:
            print(f"  {url}")
        print(f"\nDry run complete — {len(urls)} URLs would be submitted.")
        return

    # Submit
    session = _build_session(credentials_path)  # type: ignore[arg-type]
    print("Submitting URLs...\n")
    succeeded, skipped = _submit_urls(session, urls)

    print(f"\nSubmitted {len(succeeded)}/{len(urls)} URLs.")
    if skipped:
        print(f"Skipped {len(skipped)} URLs:")
        for url in skipped:
            print(f"  {url}")
        sys.exit(1)


if __name__ == "__main__":
    main()
