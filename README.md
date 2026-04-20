# Lingua-e

A Duolingo-style English learning app for software developers who speak Spanish or Italian. Unlike Duolingo's linear tree, Lingua-e uses **topic-based learning paths** (e.g. "Daily Standups", "Code Reviews", "Technical Writing") so learners can focus on what matters to their work.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | Next.js (App Router) + React + TypeScript |
| UI | Tailwind CSS + shadcn/ui |
| Backend | FastAPI (Python) |
| Database | PostgreSQL |
| ORM | SQLAlchemy 2.x |
| Auth | NextAuth — Google + Microsoft OAuth |
| Payments | PayPal |

## Repository structure

```
linguae-v2/
├── frontend/                  # Next.js app
│   ├── app/                   # App Router pages and layouts
│   ├── components/
│   │   ├── landing/           # Landing page sections
│   │   └── layout/            # Header, Footer
│   ├── public/                # Static assets (logo.svg, etc.)
│   ├── __mocks__/             # Vitest stubs for Next.js modules
│   ├── vitest.config.ts
│   └── package.json
├── backend/
│   ├── alembic.ini
│   ├── alembic/
│   │   └── env.py
│   ├── requirements.txt
│   ├── tests/
│   └── app/
│       ├── api/v1/            # FastAPI route handlers
│       ├── models/            # SQLAlchemy models
│       ├── schemas/           # Pydantic schemas
│       ├── services/          # Business logic
│       ├── database.py
│       └── main.py
├── .env.example
└── CLAUDE.md
```

## Prerequisites

- Python 3.11+
- Node.js 20+
- PostgreSQL 15+

## Getting started

### 1. Clone and configure environment variables

This project has **two separate env files** — one for the backend, one for the frontend. Both follow the same pattern: an `.example` file is committed to git as a template; you copy it and fill in the real values locally.

| File | Read by | Committed? |
|---|---|---|
| `.env` | FastAPI backend | No (gitignored) |
| `frontend/.env.local` | Next.js frontend | No (gitignored) |
| `.env.example` | Template for `.env` | Yes (no real secrets) |
| `frontend/.env.local.example` | Template for `frontend/.env.local` | Yes (no real secrets) |

**Setup:**

```bash
git clone https://github.com/roxana-lafuente/linguae-v2.git
cd linguae-v2

# Backend env
cp .env.example .env

# Frontend env
cp frontend/.env.local.example frontend/.env.local
```

Then fill in the real values in both files. After that you only ever edit `.env` and `frontend/.env.local` — never the `.example` files.

---

### 2. Backend setup

```bash
cd backend

# Create and activate a virtual environment
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

#### Run database migrations

Make sure PostgreSQL is running and `.env` is filled in, then:

```bash
# Generate the initial migration (first time only)
alembic revision --autogenerate -m "initial schema"

# Apply migrations
alembic upgrade head
```

To apply future migrations after pulling new changes:

```bash
alembic upgrade head
```

#### Start the backend server

Run this from inside the `backend/` directory:

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.  
Interactive docs: `http://localhost:8000/docs`

---

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:3000`.

#### Available pages

| Route | Description |
|---|---|
| `/` | Landing page |
| `/login` | Log in (to be built) |
| `/signup` | Sign up (to be built) |

#### Frontend environment variables

Copy `frontend/.env.local.example` to `frontend/.env.local` and fill in the values. See the table in step 1 and the [Environment variables](#environment-variables) section below.

#### Replacing the logo

The placeholder logo lives at `frontend/public/logo.svg`. To use a real logo:

1. Add your file as `frontend/public/logo.png`
2. Update the `src` prop in `components/layout/Header.tsx` and `components/layout/Footer.tsx`

---

## Environment variables

Copy `.env.example` to `.env` and fill in:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string, e.g. `postgresql://user:pass@localhost:5432/linguae` |
| `NEXTAUTH_URL` | Public URL of the Next.js app (e.g. `http://localhost:3000`) |
| `NEXTAUTH_SECRET` | Random secret for NextAuth session encryption |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth app credentials |
| `MICROSOFT_CLIENT_ID` / `MICROSOFT_CLIENT_SECRET` | Microsoft OAuth app credentials |
| `PAYPAL_CLIENT_ID` / `PAYPAL_CLIENT_SECRET` | PayPal API credentials |
| `PAYPAL_WEBHOOK_ID` | PayPal webhook ID for payment event verification |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | PayPal client ID exposed to the browser (same value as `PAYPAL_CLIENT_ID`, set in `frontend/.env.local`) |
| `NEXT_PUBLIC_API_URL` | Backend URL as seen by the browser (e.g. `http://localhost:8000`) |

---

## API reference

Interactive docs (Swagger UI) are available at `http://localhost:8000/docs` when the backend is running.

### Exercises

#### `GET /api/v1/lessons/{lesson_id}/exercises`

List all exercises for a lesson, ordered by difficulty. `correct_answer` is never included.

```json
// Response 200
{
  "total": 2,
  "exercises": [
    {
      "id": "uuid",
      "lesson_id": "uuid",
      "type": "fill_gap",
      "question": "She is ___ to the office.",
      "content": null,
      "options": null,
      "hint": "Think present continuous.",
      "difficulty_level": 1
    }
  ]
}
```

#### `GET /api/v1/exercises/{exercise_id}`

Fetch a single exercise by ID. Same shape as above.

```
404  — exercise not found
```

#### `POST /api/v1/exercises/{exercise_id}/submit`

Submit an answer and receive feedback.

**Request**
```json
{ "user_answer": "going" }
```

**`user_answer` format by exercise type**

| Type | Expected value |
|---|---|
| `fill_gap` | The missing word/phrase, e.g. `"going"` |
| `multiple_choice` | The option key, e.g. `"b"` |
| `reading` | Short written answer to the comprehension question |
| `listen_and_type` | Verbatim transcription of the audio |
| `reorder_words` | Words joined as a sentence, e.g. `"The pull request is ready for review"` |
| `odd_one_out` | The word the user believes is the odd one out, e.g. `"standup"` |

**Response 200 — correct answer**
```json
{
  "is_correct": true,
  "correct_answer": "going",
  "explanation": "We use present continuous for ongoing actions.",
  "hint": null
}
```

**Response 200 — wrong answer**
```json
{
  "is_correct": false,
  "correct_answer": "going",
  "explanation": "We use present continuous for ongoing actions.",
  "hint": "Think present continuous."
}
```

```
404  — exercise not found
```

---

## Running tests

### Backend

Tests use a dedicated `linguae_test` database (separate from the dev database) so they never touch real data. Each test runs inside a rolled-back transaction for isolation.

**One-time setup** — create the test database:

```bash
psql -U $(whoami) -d postgres -c "CREATE DATABASE linguae_test;"
```

**Run tests:**

```bash
cd backend
source .venv/bin/activate
pytest tests/ -v
```

**Run with coverage:**

```bash
pytest tests/ -v --cov=app --cov-report=term-missing
```

### Frontend

Tests use [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/). Next.js modules (`next/image`, `next/link`) are stubbed via `__mocks__/` so components render in jsdom without a Next.js server.

Tests are colocated with their components in `__tests__/` subdirectories.

```bash
cd frontend

# Run all tests once
npm test

# Run in watch mode (re-runs on file change)
npm run test:watch
```

#### What is tested

| File | Tests |
|---|---|
| `components/layout/__tests__/Header.test.tsx` | Logo, nav links, login/signup buttons |
| `components/landing/__tests__/Hero.test.tsx` | Headline, CTAs, stat strip |
| `components/landing/__tests__/Features.test.tsx` | All 6 feature cards |
| `components/landing/__tests__/HowItWorks.test.tsx` | All 4 steps |
| `components/landing/__tests__/Topics.test.tsx` | All 6 topic cards, CEFR badges |
| `components/landing/__tests__/Testimonials.test.tsx` | All 3 testimonials |
| `components/landing/__tests__/CTA.test.tsx` | Headline, sign-up link |

---

## Code quality

### Backend

```bash
ruff check .
ruff format --check .
mypy .
```

### Frontend

```bash
cd frontend
npm run lint
npm run type-check
```

---

## Database schema overview

| Table | Description |
|---|---|
| `users` | Accounts — password or OAuth (Google/Microsoft) |
| `subscriptions` | PayPal subscription records per user |
| `payments` | Individual payment transactions |
| `topics` | Learning path topics (e.g. "Daily Standup") |
| `lessons` | Lessons within a topic, ordered by difficulty |
| `exercises` | Individual exercises within a lesson |
| `translations` | Spanish/Italian translations of exercise content |
| `user_progress` | Completion and score per user per lesson |
| `attempts` | Every answer a user submits to an exercise |

To inspect or reset the schema locally:

```bash
# Reset to a clean state (destructive — dev only)
alembic downgrade base
alembic upgrade head
```

---

## Production deployment (Railway)

The app runs as two services on [Railway](https://railway.app): **Frontend** (Next.js) and **Backend** (FastAPI), plus a managed **Postgres** database.

### Railway service setup

1. Create a new Railway project
2. Add three services: GitHub repo (root dir `frontend`), GitHub repo (root dir `backend`), and a Postgres database
3. Link the Postgres service to the Backend service so `DATABASE_URL` is auto-injected

### Environment variables

**Backend service:**

| Variable | Value |
|---|---|
| `DATABASE_URL` | Auto-set by Railway Postgres |
| `SECRET_KEY` | Random string (`openssl rand -base64 32`) |
| `ALLOWED_ORIGINS` | `https://www.lingua-e.com,https://lingua-e.com` |
| `PAYPAL_CLIENT_ID` | Live PayPal client ID |
| `PAYPAL_CLIENT_SECRET` | Live PayPal client secret |
| `PAYPAL_SANDBOX` | `false` |

**Frontend service:**

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend public Railway URL, e.g. `https://backend-production-xxxx.up.railway.app` |
| `API_URL` | Same as `NEXT_PUBLIC_API_URL` (used server-side by NextAuth) |
| `AUTH_SECRET` | Random string (`openssl rand -base64 32`) |
| `AUTH_URL` | `https://www.lingua-e.com` |
| `GOOGLE_CLIENT_ID` | Live Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Live Google OAuth client secret |
| `MICROSOFT_CLIENT_ID` | Microsoft app client ID |
| `MICROSOFT_CLIENT_SECRET` | Microsoft app client secret |
| `MICROSOFT_TENANT_ID` | `common` |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | Live PayPal client ID |
| `NEXT_PUBLIC_PAYPAL_PLAN_ID_MONTHLY` | Live PayPal monthly plan ID |
| `NEXT_PUBLIC_PAYPAL_PLAN_ID_YEARLY` | Live PayPal yearly plan ID |

### OAuth redirect URIs

Add these to your Google Cloud Console and Azure app registrations:

```
https://www.lingua-e.com/api/auth/callback/google
https://lingua-e.com/api/auth/callback/google
https://www.lingua-e.com/api/auth/callback/microsoft-entra-id
https://lingua-e.com/api/auth/callback/microsoft-entra-id
```

### Migrations

Migrations run automatically on every backend deploy via the start command in `backend/railway.toml`. No manual step needed.

### Seeding exercises in production

Exercises are seeded by temporarily adding the seed script to the backend start command:

1. Edit `backend/railway.toml`:
   ```toml
   [deploy]
   startCommand = "alembic upgrade head && python -m scripts.seed_exercises && uvicorn app.main:app --host 0.0.0.0 --port $PORT"
   ```
2. Commit and push — Railway will redeploy and run the seed
3. Watch logs: `railway logs --service <service-id> --tail`
4. Once uvicorn starts, the seed is complete
5. Revert the start command back to:
   ```toml
   [deploy]
   startCommand = "alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT"
   ```
6. Commit and push

---

# OAuth Instructions

## Google
You need to create OAuth credentials in Google Cloud Console:
  1. Go to https://console.cloud.google.com → APIs & Services → Credentials
  2. Click Create Credentials → OAuth client ID → Application type: Web application
  3. Add to Authorised redirect URIs:                             
  http://localhost:3000/api/auth/callback/google            
  4. Copy the client ID and secret into your .env file:                     
  GOOGLE_CLIENT_ID=your-client-id-here              
  GOOGLE_CLIENT_SECRET=your-client-secret-here

## Microsoft
For Microsoft, the same pattern applies.
1. Go to https://portal.azure.com
2. App Services → Manage Microsoft Entra ID
3. Click on + → App registrations
4. Choose redirect URI:
http://localhost:3000/api/auth/callback/microsoft-entra-id
5. Set up a secret

Then fill in:
MICROSOFT_CLIENT_ID=your-client-id-here
MICROSOFT_CLIENT_SECRET=your-client-secret-here

### Running the checkout E2E tests

The E2E tests mock the PayPal SDK and backend endpoints — no real network calls are made. You only need the app running locally.

```bash
cd frontend
npx playwright test e2e/checkout.spec.ts
npx playwright test e2e/upgrade.spec.ts
```

To run with the Playwright UI for debugging:

```bash
npx playwright test --ui
```