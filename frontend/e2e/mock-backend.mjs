/**
 * Minimal mock of the FastAPI backend for Playwright E2E tests.
 *
 * Login credentials treated as valid:
 *   email:    good@example.com        password: goodpassword123
 *   email:    signup-new@example.com  password: newpassword123  (auto-login after register)
 *
 * Register:
 *   signup-existing@example.com  →  409 Conflict
 *   password shorter than 8 chars  →  422 Unprocessable Entity
 *   anything else  →  201 Created
 */

import http from "http";

const GOOD_EMAIL = "good@example.com";
const GOOD_PASSWORD = "goodpassword123";

const SIGNUP_EMAIL = "signup-new@example.com";
const SIGNUP_PASSWORD = "newpassword123";
const EXISTING_EMAIL = "signup-existing@example.com";

function readBody(req) {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => resolve(body));
  });
}

// ---------------------------------------------------------------------------
// Mutable experiment state (reset between tests via POST /e2e/reset)
// ---------------------------------------------------------------------------
let expStatus = "stopped";
let expAssignments = { control: 0, treatment: 0 };
let expAnonAssignments = {}; // anon_id -> variant_name

const server = http.createServer(async (req, res) => {
  // Add CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  // GET /api/v1/auth/me
  if (req.method === "GET" && req.url === "/api/v1/auth/me") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        id: "00000000-0000-0000-0000-000000000001",
        email: GOOD_EMAIL,
        name: "Good User",
        native_language: null,
        provider: null,
        subscription_status: "free",
        level: "A1",
        notifications_enabled: false,
      })
    );
    return;
  }

  // POST /api/v1/auth/login
  if (req.method === "POST" && req.url === "/api/v1/auth/login") {
    const { email, password } = JSON.parse(await readBody(req));
    const valid =
      (email === GOOD_EMAIL && password === GOOD_PASSWORD) ||
      (email === SIGNUP_EMAIL && password === SIGNUP_PASSWORD);

    if (valid) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          access_token: "mock-access-token",
          user: {
            id: "00000000-0000-0000-0000-000000000001",
            email,
            name: "Good User",
            native_language: null,
            provider: null,
            subscription_status: "free",
            level: "A1",
          },
        })
      );
    } else {
      res.writeHead(401, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ detail: "Invalid credentials" }));
    }
    return;
  }

  // POST /api/v1/auth/forgot-password
  if (req.method === "POST" && req.url === "/api/v1/auth/forgot-password") {
    // Always 200 regardless of whether the email is registered.
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "ok" }));
    return;
  }

  // POST /api/v1/auth/reset-password
  if (req.method === "POST" && req.url === "/api/v1/auth/reset-password") {
    const { token, new_password } = JSON.parse(await readBody(req));

    if (token === "expired-reset-token") {
      res.writeHead(422, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ detail: "Reset link has expired." }));
      return;
    }

    if (token !== "valid-reset-token") {
      res.writeHead(422, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ detail: "Invalid reset link." }));
      return;
    }

    if (!new_password || new_password.length < 8) {
      res.writeHead(422, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ detail: [{ type: "value_error", loc: ["body", "new_password"], msg: "Password must be at least 8 characters." }] }));
      return;
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "ok" }));
    return;
  }

  // POST /api/v1/auth/register
  if (req.method === "POST" && req.url === "/api/v1/auth/register") {
    const { email, password, name } = JSON.parse(await readBody(req));

    if (password.length < 8) {
      res.writeHead(422, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ detail: [{ type: "value_error", loc: ["body", "password"], msg: "Password must be at least 8 characters." }] }));
      return;
    }

    if (/^\d+$/.test(password)) {
      res.writeHead(422, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ detail: [{ type: "value_error", loc: ["body", "password"], msg: "Password must contain at least one letter." }] }));
      return;
    }

    if (email === EXISTING_EMAIL) {
      res.writeHead(409, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ detail: "Email already registered" }));
      return;
    }

    res.writeHead(201, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        access_token: "mock-register-token",
        user: {
          id: "00000000-0000-0000-0000-000000000020",
          email,
          name: name ?? "New User",
          native_language: null,
          provider: null,
          subscription_status: "free",
          level: null,
        },
      })
    );
    return;
  }

  // GET /api/v1/referrals/me — no referral data by default (null keeps the
  // referral section hidden so it doesn't inject an extra textbox)
  if (req.method === "GET" && req.url === "/api/v1/referrals/me") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(null));
    return;
  }

  // GET /api/v1/testimonials/published — no published testimonials by default
  if (req.method === "GET" && req.url === "/api/v1/testimonials/published") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify([]));
    return;
  }

  // GET /api/v1/a1/topics — returns all A1 topics (mirrors real DB)
  if (req.method === "GET" && req.url === "/api/v1/a1/topics") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        topics: [
          {
            slug: "greetings-and-introductions",
            title: "Greetings and Introductions",
            description: "Introduce yourself and greet colleagues.",
            description_es: "Preséntate y saluda a tus colegas.",
          },
          {
            slug: "asking-basic-information",
            title: "Asking Basic Information",
            description: "Ask and answer basic questions.",
            description_es: "Haz y responde preguntas básicas.",
          },
          {
            slug: "talking-about-your-work",
            title: "Talking About Your Work",
            description: "Describe your role and daily tasks.",
            description_es: "Describe tu rol y tareas diarias.",
          },
          {
            slug: "talking-about-code",
            title: "Talking About Code",
            description: "Discuss code, bugs, and technical concepts.",
            description_es: "Habla sobre código, errores y conceptos técnicos.",
          },
          {
            slug: "daily-standup",
            title: "Daily Standup",
            description: "Participate in daily standup meetings.",
            description_es: "Participa en reuniones de standup diario.",
          },
          {
            slug: "sprint-review",
            title: "Sprint Review",
            description: "Present and discuss sprint results.",
            description_es: "Presenta y discute los resultados del sprint.",
          },
        ],
      })
    );
    return;
  }

  // GET /api/v1/a1/topics/:slug/lessons — returns lessons for a specific topic
  if (req.method === "GET" && req.url?.match(/^\/api\/v1\/a1\/topics\/[^/]+\/lessons$/)) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        topic_title: "Talking About Code",
        lessons: [
          { slug: "intro", title: "Introduction", difficulty_level: 1, exercise_count: 2 },
          { slug: "option-labels-lesson", title: "Option Labels Lesson", difficulty_level: 1, exercise_count: 1 },
        ],
      })
    );
    return;
  }

  // GET /api/v1/a1/topics/:slug/lessons/:lessonSlug/exercises — returns exercises for a lesson
  if (req.method === "GET" && req.url?.match(/^\/api\/v1\/a1\/topics\/[^/]+\/lessons\/[^/]+\/exercises$/)) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        exercises: [
          {
            id: "a1000000-0000-0000-0000-000000000001",
            type: "vocabulary",
            question: "to debug",
            options: {
              word_type: "verb",
              meaning: "To find and fix errors in code.",
              example: "She spent the morning debugging the authentication flow.",
            },
            translation: { word: "depurar" },
          },
          {
            id: "a1000000-0000-0000-0000-000000000002",
            type: "fill_gap",
            question: "She is ___ the bug.",
            correct_answer: "fixing",
            hint: "Think present continuous.",
            explanation: "Present continuous for actions happening now.",
          },
        ],
        total: 2,
        exercises_attempted: 0,
        lesson_complete: false,
        language: "es",
        level: "A1",
      })
    );
    return;
  }

  // GET /api/v1/a1/topics/:slug/exercises — returns exercises for a specific topic
  if (req.method === "GET" && req.url?.match(/^\/api\/v1\/a1\/topics\/[^/]+\/exercises$/)) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        exercises: [
          {
            id: "a1000000-0000-0000-0000-000000000001",
            type: "vocabulary",
            question: "to debug",
            options: {
              word_type: "verb",
              meaning: "To find and fix errors in code.",
              example: "She spent the morning debugging the authentication flow.",
            },
            translation: { word: "depurar" },
          },
          {
            id: "a1000000-0000-0000-0000-000000000002",
            type: "fill_gap",
            question: "She is ___ the bug.",
            correct_answer: "fixing",
            hint: "Think present continuous.",
            explanation: "Present continuous for actions happening now.",
          },
        ],
        total: 2,
        exercises_attempted: 0,
        lesson_complete: false,
        language: "es",
        level: "A1",
      })
    );
    return;
  }

  // GET /api/v1/a1/exercises — returns 2 sample A1 exercises (vocabulary + fill_gap)
  if (req.method === "GET" && req.url === "/api/v1/a1/exercises") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        exercises: [
          {
            id: "a1000000-0000-0000-0000-000000000001",
            type: "vocabulary",
            question: "to debug",
            options: {
              word_type: "verb",
              meaning: "To find and fix errors in code.",
              example: "She spent the morning debugging the authentication flow.",
            },
            translation: { word: "depurar" },
          },
          {
            id: "a1000000-0000-0000-0000-000000000002",
            type: "fill_gap",
            question: "She is ___ the bug.",
            correct_answer: "fixing",
            hint: "Think present continuous.",
            explanation: "Present continuous for actions happening now.",
          },
        ],
        total: 2,
        exercises_attempted: 0,
        lesson_complete: false,
        language: "es",
        level: "A1",
      })
    );
    return;
  }

  // POST /api/v1/a1/submit — validates user_answer against correct_answer
  if (req.method === "POST" && req.url === "/api/v1/a1/submit") {
    const body = JSON.parse(await readBody(req));
    const { exercise_id, user_answer } = body;

    // Vocabulary exercises are always correct
    if (exercise_id === "a1000000-0000-0000-0000-000000000001") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ is_correct: true, correct_answer: null, explanation: null, hint: null }));
      return;
    }

    // Fill-gap exercise: correct answer is "fixing"
    if (exercise_id === "a1000000-0000-0000-0000-000000000002") {
      const isCorrect = user_answer.trim().toLowerCase() === "fixing";
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          is_correct: isCorrect,
          correct_answer: isCorrect ? null : "fixing",
          explanation: "Present continuous for actions happening now.",
          hint: isCorrect ? null : "Think present continuous.",
        })
      );
      return;
    }

    // Unknown exercise
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ detail: "Exercise not found" }));
    return;
  }

  // ---------------------------------------------------------------------------
  // A/B experiment endpoints
  // ---------------------------------------------------------------------------

  // POST /e2e/reset — reset experiment state between tests
  if (req.method === "POST" && req.url === "/e2e/reset") {
    expStatus = "stopped";
    expAssignments = { control: 0, treatment: 0 };
    expAnonAssignments = {};
    res.writeHead(200);
    res.end("ok");
    return;
  }

  // POST /e2e/set-status — set experiment running/stopped
  if (req.method === "POST" && req.url === "/e2e/set-status") {
    const body = JSON.parse(await readBody(req));
    expStatus = body.status;
    res.writeHead(200);
    res.end("ok");
    return;
  }

  // GET /e2e/stats — return assignment counts for assertions
  if (req.method === "GET" && req.url === "/e2e/stats") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ assignments: expAssignments }));
    return;
  }

  // POST /api/v1/experiments/assign
  if (req.method === "POST" && req.url === "/api/v1/experiments/assign") {
    const body = JSON.parse(await readBody(req));
    const { anon_id } = body;

    if (expStatus !== "running") {
      // Stopped: return control but do not record an assignment.
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ variant_name: "control" }));
      return;
    }

    // Idempotent: return the same variant if already assigned.
    if (expAnonAssignments[anon_id]) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ variant_name: expAnonAssignments[anon_id] }));
      return;
    }

    // Assign: anon_ids containing "treatment" get treatment, everything else control.
    const variant = anon_id && anon_id.includes("treatment") ? "treatment" : "control";
    expAnonAssignments[anon_id] = variant;
    expAssignments[variant] = (expAssignments[variant] ?? 0) + 1;

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ variant_name: variant }));
    return;
  }

  // POST /api/v1/experiments/event
  if (req.method === "POST" && req.url === "/api/v1/experiments/event") {
    res.writeHead(204);
    res.end();
    return;
  }

  // All other endpoints: return empty 200 so pages don't hard-error.
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({}));
});

server.listen(9999, () => {
  console.log("Mock backend listening on http://localhost:9999");
});
