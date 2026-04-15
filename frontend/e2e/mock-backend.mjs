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
          level: "A1",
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

  // All other endpoints: return empty 200 so pages don't hard-error.
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({}));
});

server.listen(9999, () => {
  console.log("Mock backend listening on http://localhost:9999");
});
