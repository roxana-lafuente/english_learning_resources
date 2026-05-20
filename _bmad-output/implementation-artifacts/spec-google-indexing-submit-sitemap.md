---
title: 'Google Indexing API - Submit sitemap URLs'
type: 'feature'
created: '2026-05-20'
status: 'done'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Only 51 of Lingua-e's pages are indexed by Google; the rest wait in the crawl queue with no guaranteed timeline.

**Approach:** A standalone Python script reads all URLs from the live sitemap, authenticates with a dedicated service account for the new Google project, and submits each URL via `POST /v3/urlNotifications:publish`. Uses its own env vars (`GOOGLE_INDEXING_CREDENTIALS` / `GOOGLE_INDEXING_CREDENTIALS_JSON`) separate from the GA4 credentials.

## Boundaries & Constraints

**Always:**
- Use dedicated env vars `GOOGLE_INDEXING_CREDENTIALS` (path to JSON key file) and `GOOGLE_INDEXING_CREDENTIALS_JSON` (raw JSON contents) — separate from the GA4 credentials; do not touch `GOOGLE_APPLICATION_CREDENTIALS`.
- Parse URLs from the live sitemap at `https://www.lingua-e.com/sitemap.xml`.
- Submit type `URL_UPDATED` for every URL.
- Print per-URL result (success / HTTP error) and a final summary.
- Handle 429 (quota exceeded) gracefully: stop and report how many were submitted vs. skipped.

**Ask First:**
- If the sitemap is unreachable and no fallback URL list exists, halt and ask before exiting.

**Never:**
- Modify any existing application code or services.
- Hardcode credentials or URLs.
- Add a dependency heavier than `google-auth` + `requests`.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Happy path | Sitemap returns N URLs, quota available | All N URLs submitted, summary printed | N/A |
| 429 quota hit | Google returns 429 mid-run | Print how many succeeded, list skipped URLs | Stop early, exit non-zero |
| URL submission fails (4xx/5xx) | Single URL returns error | Print URL + status code, continue with rest | Log and continue |
| Sitemap unreachable | Network error or non-200 | Halt with clear error message | Exit non-zero |
| Credentials missing | Neither env var is set | Print setup instructions, exit non-zero | Exit non-zero |

</frozen-after-approval>

## Code Map

- `backend/scripts/google_indexing.py` -- new script; entry point
- `backend/app/services/google_analytics.py` -- reference for credential resolution pattern (adapted for new env var names)
- `.env.example` -- document `GOOGLE_INDEXING_CREDENTIALS` and `GOOGLE_INDEXING_CREDENTIALS_JSON`
- `backend/requirements.txt` -- add `google-auth` and `requests`

## Tasks & Acceptance

**Execution:**
- [ ] `backend/requirements.txt` -- add `google-auth>=2.0.0` and `requests>=2.28.0`
- [ ] `backend/scripts/google_indexing.py` -- create script: resolve credentials from `GOOGLE_INDEXING_CREDENTIALS` / `GOOGLE_INDEXING_CREDENTIALS_JSON`, fetch sitemap XML, parse `<loc>` URLs, submit each to Indexing API with scope `https://www.googleapis.com/auth/indexing`, print per-URL result, print summary
- [ ] `.env.example` -- add `GOOGLE_INDEXING_CREDENTIALS` and `GOOGLE_INDEXING_CREDENTIALS_JSON` entries with explanatory comments

**Acceptance Criteria:**
- Given valid credentials and a reachable sitemap, when the script runs, then all sitemap URLs are submitted and a summary line is printed (e.g. `Submitted 84/84 URLs`).
- Given a 429 response mid-run, when quota is hit, then the script prints submitted count, lists skipped URLs, and exits with code 1.
- Given missing credentials (neither `GOOGLE_INDEXING_CREDENTIALS` nor `GOOGLE_INDEXING_CREDENTIALS_JSON` is set), when the script starts, then it prints a human-readable setup message and exits with code 1.

## Design Notes

Auth uses `google.oauth2.service_account.Credentials` with scope `https://www.googleapis.com/auth/indexing`, then `google.auth.transport.requests.AuthorizedSession` to make authenticated requests. Credentials come from `GOOGLE_INDEXING_CREDENTIALS_JSON` (raw JSON, used in Railway) or `GOOGLE_INDEXING_CREDENTIALS` (file path, used locally) — completely independent of the GA4 credentials.

The service account must be added as a **verified owner** in Google Search Console before the API will accept submissions (GSC > Settings > Users and permissions > Add owner).

## Verification

**Commands:**
- `cd backend && .venv/bin/python3 -m scripts.google_indexing --dry-run` -- expected: prints all URLs that would be submitted, exits 0
- `cd backend && ruff check scripts/google_indexing.py` -- expected: no errors
