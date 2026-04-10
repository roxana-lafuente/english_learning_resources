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
├── frontend/          # Next.js app (to be scaffolded)
├── backend/
│   ├── alembic.ini
│   ├── alembic/
│   │   └── env.py
│   ├── requirements.txt
│   └── app/
│       ├── database.py
│       └── models/    # SQLAlchemy models
├── .env.example
└── CLAUDE.md
```

## Prerequisites

- Python 3.11+
- Node.js 20+
- PostgreSQL 15+

## Getting started

### 1. Clone and configure environment variables

```bash
git clone https://github.com/roxana-lafuente/linguae-v2.git
cd linguae-v2
cp .env.example .env
```

Edit `.env` and fill in all required values (see [Environment variables](#environment-variables) below).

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

```bash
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
| `NEXT_PUBLIC_API_URL` | Backend URL as seen by the browser (e.g. `http://localhost:8000`) |

---

## Running tests

### Backend

```bash
cd backend
source .venv/bin/activate
pytest --cov=app
```

### Frontend

```bash
cd frontend
npm test
```

### End-to-end (Playwright)

```bash
cd frontend
npx playwright test
```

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
