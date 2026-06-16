# CLAUDE.md

## Project: Lingua-e

Lingua-e is a Duolingo-style English learning app targeted at software developers who speak **Spanish**. Key differentiator: **topic-based learning paths** (not just a linear tree like Duolingo) — users can explore paths organized by topic (e.g. "Code Reviews", "Stand-ups", "Technical Writing").

### Tech stack

| Layer | Technology |
|---|---|
| Frontend | Next.js (App Router) + React |
| UI | Tailwind CSS + shadcn/ui |
| Backend | FastAPI (Python) |
| Database | PostgreSQL |
| ORM | SQLAlchemy (Python side) |
| Auth | NextAuth — OAuth only: Google + Microsoft |

### Monorepo structure

```
linguae-v2/
├── frontend/        # Next.js app
│   ├── app/         # App Router pages and layouts
│   ├── components/  # Shared React components
│   ├── lib/         # Utilities, API client, auth config
│   └── e2e/         # Playwright tests
├── backend/         # FastAPI app
│   ├── app/
│   │   ├── api/     # Route handlers
│   │   ├── models/  # SQLAlchemy models
│   │   ├── schemas/ # Pydantic schemas
│   │   └── services/
│   └── tests/
├── .env.example
└── CLAUDE.md
```

### API communication

- The Next.js frontend calls the FastAPI backend via a base URL configured in `NEXT_PUBLIC_API_URL`.
- All backend routes are prefixed with `/api/v1/`.
- Use server components or Next.js route handlers to proxy sensitive requests; avoid exposing the backend directly to the browser where possible.

### Environment variables

- Never commit `.env` files. Use `.env.example` as the template.
- Frontend env vars exposed to the browser must be prefixed `NEXT_PUBLIC_`.

### Development approach

- Build skeleton first, then add features one by one.
- Each feature = one focused PR with tests.

---

## General guidelines for all code changes

- Write tests for every new feature or bug fix — no exceptions.
- Keep changes focused; don't refactor or clean up code outside the scope of the task.
- Prefer editing existing files over creating new ones.

---

## Python

### Style

- Follow PEP 8 strictly.
- Use `ruff` for linting and formatting (replaces flake8 + isort + black).
- Max line length: 88 characters (ruff/black default).
- Use type annotations on all function signatures.

### Checks to run before committing

```bash
ruff check .
ruff format --check .
mypy .
pytest
```

### Testing

- Use `pytest`. Place tests in a `tests/` directory mirroring the source layout.
- Aim for unit tests that don't hit the network or database unless integration tests are explicitly needed.
- Use `pytest-cov` to track coverage; don't let coverage drop.

### Conventions

- Use `pathlib.Path` instead of `os.path`.
- Prefer dataclasses or Pydantic models over plain dicts for structured data.
- Raise specific exceptions, not bare `Exception`.

---

## React / Next.js

### Language

- TypeScript only — no plain `.js` files in `src/`.
- Enable strict mode in `tsconfig.json` (`"strict": true`).
- Avoid `any`; use `unknown` and narrow types instead.

### Style

- Use ESLint with the Next.js config (`eslint-config-next`).
- Use Prettier for formatting. Config lives in `.prettierrc`.
- Run before committing:

```bash
npm run lint
npm run type-check  # tsc --noEmit
```

### Testing

- Use Vitest (or Jest) + React Testing Library for component and unit tests.
- Test behavior, not implementation — query by role/label, not by class names or IDs.
- For page-level or critical user flows, add Playwright e2e tests under `e2e/`.
- Run tests with: `npm test`

### Conventions

- Colocate component tests next to the component (`Button.test.tsx` beside `Button.tsx`).
- Use server components by default in Next.js App Router; opt into `"use client"` only when necessary.
- Fetch data in server components or route handlers, not in client components.
- Use `next/image` for images and `next/link` for navigation.
- Keep API route handlers in `app/api/` and co-locate their types.

---

## Exercise content rules

- Theory exercise examples (`options.examples[].sentence`) must always be in English — never translate them into the native language. Only `question`, `content`, and table annotation columns may be translated.
- The `note` field on examples must also always be in English — never translated.
- **No exceptions**: examples are English-only regardless of the user's native language or CEFR level.
- If the user provides exercise content that contains a grammar mistake, spelling error, or any other mistake, correct it silently before saving — do not ask for confirmation, just fix it and note the correction in your reply.

---

## Generating exercises (seed files)

Exercise data lives in `backend/scripts/exercises/<level>.py`. When adding exercises to a lesson:

### Upsert key — avoid duplicates

The seed upserts on `(lesson_id, type, question)`. If two exercises share the same type and question text, only the last one survives. This means:

- Every exercise in a lesson must have a unique `(type, question)` pair.
- Generic instruction questions like `"Listen and repeat."` or `"Put the words in order:"` will collide if used more than once per lesson. Make them unique by including the target phrase: `"Listen and repeat: 'Bye bye.'"`, or by varying the wording: `"Put the farewell words in order:"`.
- `order_index` is a `float`. Use fractional values (e.g. `10.5`, `13.7`) to insert exercises between existing ones without renumbering everything.

### Lesson structure and pacing

- **Introduce, then practise immediately.** Put the active exercise (listen_and_repeat, listen_and_fill_gap, error_correction) right after the vocabulary card it targets — not all at the end.
- **Mix exercise types throughout.** Never group all exercises of the same type together; it makes the lesson feel repetitive.
- A good pattern for each new word: vocab card → listen_and_repeat → fill_gap or listen_and_fill_gap → error_correction (if there is a common spelling mistake for that word).
- Save consolidation exercises (matching, odd_one_out, theory, reorder_words) for after several words have been introduced.

### Zero-knowledge assumption

For A1 lessons, the learner only knows the words explicitly listed in the lesson. Do not use any other content words in examples or exercises.

### Translations

- `translations.es` holds Spanish translations of `question`, `content`, and `options` fields.
- The `options.examples[].sentence` field is always English — never translate it.
- For `listen_and_fill_gap`, the `question` translation is the same gapped text as the English question.
- For `error_correction`, `translations` is typically `{}` — the misspelled word is the same in any language.
- For `matching`, include a translation for `question` but the pair values stay in English unless the exercise is explicitly about translation.

### Running the seed

```bash
# From backend/
.venv/bin/python3 -m scripts.seed_exercises
```

---

## Adding a blog article

Blog articles live at top-level routes (e.g. `/code-review-comments`), not under `/blog/`. Every new article requires updating **four places** — do not skip any:

1. `frontend/app/<slug>/page.tsx` — page shell with SEO `metadata` and JSON-LD schemas (Article + BreadcrumbList).
2. `frontend/app/<slug>/<SlugName>Content.tsx` — the bilingual `content` object (`en` + `es`) with the full article text. The title and description are defined **here** (as `content.en.title` etc.) AND again in i18n.tsx — both must stay in sync.
3. `frontend/lib/i18n.tsx` — add `<slugCamelCase>Title` and `<slugCamelCase>Description` in **both** the `en` and `es` `blog` blocks. These power the blog listing card.
4. `frontend/app/blog/BlogContent.tsx` — add an entry to the `POSTS` array with `slug`, `title: T.blog.<key>Title`, `description: T.blog.<key>Description`, `tag`, and `date`.
5. `frontend/app/sitemap.ts` — add `["/<slug>", "monthly", 0.8]` and update `lastModified`.
6. `frontend/app/providers.tsx` — add `"/<slug>"` to the `PUBLIC_FOOTER_PATHS` array. **This is the double-footer bug**: authenticated users see two footers if this is missing, because `AppShell` renders a Footer for any path not in this list, and the article's `Content.tsx` already renders its own Footer.

The title/description duplication between `Content.tsx` and `i18n.tsx` is intentional: `i18n.tsx` drives the blog listing, `Content.tsx` drives the article page itself.

---

## Double-footer bug (read this before creating any new page)

`AppShell` in `frontend/app/providers.tsx` renders a `<Footer />` for **every authenticated user on every route**, EXCEPT routes listed in `PUBLIC_FOOTER_PATHS`. Public pages (blog articles, landing pages, etc.) render their own `<Footer />` inside their `Content.tsx`. If the route is missing from `PUBLIC_FOOTER_PATHS`, authenticated users see two footers.

**The rule:** any page whose `Content.tsx` renders `<Footer />` must be in `PUBLIC_FOOTER_PATHS`.

Whenever you create a new page that includes `<Footer />` in its component tree, add its path to `PUBLIC_FOOTER_PATHS` in `frontend/app/providers.tsx` immediately. Do not wait until it is reported as a bug.

---

## Copy and content

- Never use em dashes (—) in any user-facing text. Replace with a colon, comma, or reword the sentence.

---

## Commit hygiene

- Write commits in the imperative mood: "Add feature X", not "Added feature X".
- One logical change per commit.
- Don't commit commented-out code, debug logs, or `.env` files.
