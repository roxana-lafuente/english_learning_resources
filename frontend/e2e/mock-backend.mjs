/**
 * Minimal mock of the FastAPI backend for Playwright E2E tests.
 *
 * Credentials treated as valid:
 *   email:    good@example.com
 *   password: goodpassword123
 *
 * Everything else returns 401.
 */

import http from "http";

const GOOD_EMAIL = "good@example.com";
const GOOD_PASSWORD = "goodpassword123";

const server = http.createServer((req, res) => {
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

  if (req.method === "POST" && req.url === "/api/v1/auth/login") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      const { email, password } = JSON.parse(body);

      if (email === GOOD_EMAIL && password === GOOD_PASSWORD) {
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
    });
    return;
  }

  // All other endpoints: return empty 200 so pages don't hard-error.
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({}));
});

server.listen(9999, () => {
  console.log("Mock backend listening on http://localhost:9999");
});
