"""Submit all Lingua-e sitemap URLs via IndexNow.

IndexNow notifies search engines (Bing, Yandex, and Google via partnership)
about new or updated URLs instantly — no service account or Search Console
ownership required.

Usage:
    # Dry run — prints URLs without submitting
    python3 -m scripts.indexnow --dry-run

    # Live run — submits all sitemap URLs
    python3 -m scripts.indexnow

The key file must be served at:
    https://www.lingua-e.com/1442ed584c2e40f8b6d2162526ef3189.txt
It lives in frontend/public/ and is deployed automatically.
"""

from __future__ import annotations

import argparse
import sys
from xml.etree import ElementTree

import requests

SITEMAP_URL = "https://www.lingua-e.com/sitemap.xml"
INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow"
INDEXNOW_KEY = "1442ed584c2e40f8b6d2162526ef3189"
HOST = "www.lingua-e.com"


def _fetch_urls(sitemap_url: str) -> list[str]:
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

    return [loc.text.strip() for loc in root.findall(".//sm:loc", ns) if loc.text]


def _submit(urls: list[str]) -> None:
    payload = {
        "host": HOST,
        "key": INDEXNOW_KEY,
        "keyLocation": f"https://{HOST}/{INDEXNOW_KEY}.txt",
        "urlList": urls,
    }
    try:
        resp = requests.post(INDEXNOW_ENDPOINT, json=payload, timeout=30)
    except requests.RequestException as exc:
        print(f"ERROR: request failed: {exc}", file=sys.stderr)
        sys.exit(1)

    if resp.status_code in (200, 202):
        print(f"OK  — {len(urls)} URLs submitted (HTTP {resp.status_code})")
    elif resp.status_code == 422:
        print(f"WARN — some URLs were invalid (HTTP 422): {resp.text[:200]}")
    elif resp.status_code == 429:
        print("WARN — rate limited (HTTP 429), try again later")
    else:
        print(f"FAIL — HTTP {resp.status_code}: {resp.text[:200]}", file=sys.stderr)
        sys.exit(1)


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Submit Lingua-e sitemap URLs via IndexNow."
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Print URLs that would be submitted without actually submitting.",
    )
    args = parser.parse_args()

    print(f"Fetching sitemap from {SITEMAP_URL} ...")
    urls = _fetch_urls(SITEMAP_URL)
    print(f"Found {len(urls)} URLs.\n")

    if args.dry_run:
        for url in urls:
            print(f"  {url}")
        print(f"\nDry run complete — {len(urls)} URLs would be submitted.")
        return

    print("Submitting to IndexNow ...")
    _submit(urls)


if __name__ == "__main__":
    main()
