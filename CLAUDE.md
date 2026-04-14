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

## Copy and content

- Never use em dashes (—) in any user-facing text. Replace with a colon, comma, or reword the sentence.

---

## Commit hygiene

- Write commits in the imperative mood: "Add feature X", not "Added feature X".
- One logical change per commit.
- Don't commit commented-out code, debug logs, or `.env` files.
