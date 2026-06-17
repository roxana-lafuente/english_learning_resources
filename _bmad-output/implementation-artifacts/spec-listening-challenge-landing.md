---
title: 'Listening Challenge Landing Page'
type: 'feature'
created: '2026-06-16'
status: 'done'
baseline_commit: 'cabb6f0b6cfc40e19caea46dd361f7a382390303'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** `/listening-challenge` returns 410 despite being the site's top URL by clicks (5 clicks, 43 impressions in 3 months). There is no lead-capture landing page for the 5-day listening challenge funnel.

**Approach:** Add a `/listening-challenge` landing page (hero + form, how-it-works, about, FAQ, footer) and a new public API endpoint `POST /api/v1/challenge/subscribe` that creates a Systeme.io contact with tags `English-Mastery-Listening-Challenge` and `Interested-In-English-For-Developers`. On success, the frontend redirects to `/listening-challenge-thank-you` (built as a separate story).

## Boundaries & Constraints

**Always:**
- Strip all emojis from user-facing copy.
- No em dashes in user-facing text.
- The subscribe endpoint is public (no auth required).
- Both Systeme.io tags must be applied on every submission: `English-Mastery-Listening-Challenge` and `Interested-In-English-For-Developers`.
- Remove `/listening-challenge` from `RETIRED_PATHS` in `proxy.ts`.
- Add `/listening-challenge` to `PUBLIC_FOOTER_PATHS` in `providers.tsx`.
- Systeme.io call runs as a `BackgroundTask` (same pattern as signup); always return 201 to the frontend regardless of Systeme.io result.

**Ask First:**
- If a different redirect destination than `/listening-challenge-thank-you` is needed before that page exists.

**Never:**
- Create a Lingua-e user account or DB record for the lead.
- Build `/listening-challenge-thank-you` in this story.
- Add Spanish translations for this page (English-only content).
- Add rate limiting (no infrastructure exists for it yet).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| New lead | Valid name + email | Contact upserted in Systeme.io (background); 201 returned; browser navigates to `/listening-challenge-thank-you` | N/A |
| Existing contact | Email already in Systeme.io | Tags applied on top of existing contact (upsert); same 201 + redirect | Silent |
| Invalid email | Malformed email string | Frontend blocks submit; shows "Please enter a valid email address" under field | Client-side only |
| Empty name | Blank name field | Frontend blocks submit; shows "Please enter your name" under field | Client-side only |
| Backend error | Unhandled exception in endpoint | 500 returned; form shows "Something went wrong, please try again" | No redirect |

</frozen-after-approval>

## Code Map

- `backend/app/services/systemeio.py` -- add `_TAG_CHALLENGE` constant + `add_challenge_contact(email, name)` function
- `backend/app/api/v1/challenge.py` -- new file: router with `POST /api/v1/challenge/subscribe`
- `backend/app/main.py` -- import and include challenge router
- `frontend/app/listening-challenge/page.tsx` -- page shell: metadata (title, description, OG) + BreadcrumbList JSON-LD
- `frontend/app/listening-challenge/ListeningChallengeContent.tsx` -- "use client"; all 4 sections + form + Footer
- `frontend/proxy.ts` -- remove `/listening-challenge` from `RETIRED_PATHS`
- `frontend/app/providers.tsx` -- add `/listening-challenge` to `PUBLIC_FOOTER_PATHS`
- `frontend/app/sitemap.ts` -- add `["/listening-challenge", "monthly", 0.9]` to `paths`

## Tasks & Acceptance

**Execution:**
- [x] `backend/app/services/systemeio.py` -- add `_TAG_CHALLENGE = "English-Mastery-Listening-Challenge"` constant; add `add_challenge_contact(email: str, name: str) -> None` that creates/upserts contact and applies `_TAG_CHALLENGE` + `_TAG_INTERESTED` (reuse `_get_or_create_tag_id` and the tag-apply loop pattern from `_apply_tag`)
- [x] `backend/app/api/v1/challenge.py` -- new router (`prefix="/api/v1/challenge"`); `ChallengeSubscribeRequest(email: EmailStr, name: str)` Pydantic schema; `POST /subscribe` adds `add_challenge_contact` as a `BackgroundTask` and returns `{"status": "ok"}` with status 201
- [x] `backend/app/main.py` -- import `challenge_router` and call `app.include_router(challenge_router)`
- [x] `frontend/app/listening-challenge/page.tsx` -- `export const metadata` with title `"Better English Listening Skills in Just 5 Days"`, description matching hero subtitle, OG fields; BreadcrumbList JSON-LD (Home > Listening Challenge); render `<ListeningChallengeContent />`
- [x] `frontend/app/listening-challenge/ListeningChallengeContent.tsx` -- "use client"; 4 sections per copy below; controlled form (name + email); on submit POST to `${NEXT_PUBLIC_API_URL}/api/v1/challenge/subscribe`; on 2xx `router.push("/listening-challenge-thank-you")`; on error set inline error state; render `<Footer />` at bottom
- [x] `frontend/proxy.ts` -- remove `"/listening-challenge"` from `RETIRED_PATHS`
- [x] `frontend/app/providers.tsx` -- append `"/listening-challenge"` to `PUBLIC_FOOTER_PATHS`
- [x] `frontend/app/sitemap.ts` -- add `["/listening-challenge", "monthly", 0.9]` to the `paths` array

**Page copy (implementation reference):**

*Hero:* Title: "Better English Listening Skills in Just 5 Days". Subtitle: "Open doors to international projects and bigger paychecks". Body: "Learn the English you need to work confidently in international dev teams." CTA button: "Join the challenge". Form fields: Name (required), Email (required).

*How it works (bullet list, no emojis):*
1. We begin this challenge the Monday following your sign-up.
2. The challenge lasts for 5 days. Each day, you will receive an email with a new English listening exercise.
3. The exercises vary daily and increase in difficulty as the challenge progresses.
4. The listenings are tech-related, presenting scenarios typical for software developers in their work.
5. Throughout the challenge, you will listen to both native speakers with different accents and non-native speakers. This mirrors the international nature of teamwork, where developers collaborate globally.
6. You will benefit from this challenge if you have an upper intermediate level of English or above.
7. Don't get discouraged if this is too difficult; practice makes perfect.

*About:* "I am a Software Developer with 8 years of experience working in three different countries: Argentina, Germany, and The Netherlands. I have worked for prominent companies such as Intel, Electronic Arts, Booking.com, and Yelp. After a successful career as a Software Developer, I am now pursuing my entrepreneurial dreams of being my own boss. I would love to share what I have learned during my engineering career to help make your international software career a success." Stats: 5 companies, 3 countries, 8+ years of experience, 4 languages, 2 continents.

*FAQ section title:* "What you need to know before signing up"
- Is this challenge for me? / This challenge is for Software Developers with an upper intermediate (B2) level of English or above. It will elevate your listening skills to the level needed to work in an international development team.
- Is it free? / Yes, it is completely free. With your improved English, you can aim for a higher-paying job.
- Why is it only for developers? / This listening challenge is exclusively for Software Developers due to the highly technical nature of the audios.
- How can I participate? / Fill out the form at the top of the page to join the challenge.

**Acceptance Criteria:**
- Given a visitor submits valid name + email, when the form posts, then Systeme.io receives the contact (both tags applied) and the browser navigates to `/listening-challenge-thank-you`
- Given a visitor submits an invalid email or empty name, when the form validates, then submission is blocked and a field-level error message is shown
- Given an authenticated user visits `/listening-challenge`, when the page renders, then only one footer is visible (no double footer)
- Given Googlebot crawls `/listening-challenge`, when it reads `<head>`, then it finds the title, description, and BreadcrumbList JSON-LD
- Given a request hits `/listening-challenge` (no locale prefix), when the proxy runs, then it redirects 308 to `/en/listening-challenge` (not 410)

## Design Notes

`add_challenge_contact` is structurally identical to `add_contact` but applies `_TAG_CHALLENGE` and `_TAG_INTERESTED` instead of `_TAG_LINGUAE_APP` and `_TAG_INTERESTED`. Rather than making `_apply_tag` generic (scope creep), write a separate function that loops over the two challenge tag names.

The form POST target is the backend API URL (not a Next.js route handler) to keep the Systeme.io API key server-side only. Use `process.env.NEXT_PUBLIC_API_URL` in the client component, same as other forms in the codebase.

## Verification

**Commands:**
- `cd backend && ruff check . && ruff format --check . && pytest tests/ -q` -- expected: 0 errors, all tests pass
- `cd frontend && npm run lint && npm run type-check` -- expected: 0 errors

**Manual checks:**
- Submit form with valid data: contact appears in Systeme.io dashboard with both tags
- Visit as logged-in user: one footer only
- GET `/listening-challenge` (no prefix): 308 to `/en/listening-challenge`, not 410

## Suggested Review Order

1. `backend/app/services/systemeio.py` — `add_challenge_contact` + `_apply_challenge_tags` (new functions, core logic)
2. `backend/app/api/v1/challenge.py` — new router + request schema + endpoint
3. `backend/tests/test_challenge.py` — 7 tests covering all edge cases
4. `backend/app/main.py` — router registration (one-liner)
5. `frontend/app/listening-challenge/page.tsx` — metadata + BreadcrumbList JSON-LD
6. `frontend/app/listening-challenge/ListeningChallengeContent.tsx` — "use client" form + 4 sections
7. `frontend/proxy.ts` — removal of `/listening-challenge` from RETIRED_PATHS
8. `frontend/app/providers.tsx` — PUBLIC_FOOTER_PATHS addition
9. `frontend/app/sitemap.ts` — sitemap entry
