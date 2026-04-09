# CLAUDE.md

Guidelines for working in this repository. Follow these rules for all code changes.

## General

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

## Commit hygiene

- Write commits in the imperative mood: "Add feature X", not "Added feature X".
- One logical change per commit.
- Don't commit commented-out code, debug logs, or `.env` files.
