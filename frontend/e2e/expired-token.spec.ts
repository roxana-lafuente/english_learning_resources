/**
 * Expired backend token recovery tests.
 *
 * Scenario: user has a valid NextAuth session cookie but their backend JWT
 * has expired. Every API call returns 401. Verifies that:
 *   - The user is redirected to /login (never stuck on a broken page)
 *   - The onboarding screen does not silently show the "choose" screen
 *     (the pre-fix behaviour where the 401 body was parsed as user data)
 */

import { expect, test, type BrowserContext } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function injectSession(context: BrowserContext) {
  await context.addCookies([
    await sessionCookie({
      userId: "00000000-0000-0000-0000-000000000099",
      email: "expired@example.com",
      name: "Expired User",
      accessToken: "expired-backend-token",
    }),
  ]);
}

/** Fulfils every backend API route with a 401. */
async function mockAll401(page: import("@playwright/test").Page) {
  await page.route("**/api/v1/**", (route) =>
    route.fulfill({
      status: 401,
      contentType: "application/json",
      body: JSON.stringify({ detail: "Invalid or expired token" }),
    })
  );
}

// ---------------------------------------------------------------------------
// Onboarding — must redirect to /login, not show the choose screen
// ---------------------------------------------------------------------------

test.describe("Expired token: /onboarding", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  test("redirects to /login instead of showing the choose screen", async ({
    page,
  }) => {
    await mockAll401(page);
    await page.goto("/onboarding");

    await expect(page).toHaveURL(/\/login/, { timeout: 10_000 });
  });

  test("does NOT render the start-from-scratch / level-test choice buttons", async ({
    page,
  }) => {
    await mockAll401(page);
    await page.goto("/onboarding");

    // Wait for navigation to settle
    await expect(page).toHaveURL(/\/login/, { timeout: 10_000 });

    // These buttons must never be visible — showing them means the bug is back
    await expect(
      page.getByRole("button", { name: /start from scratch/i })
    ).not.toBeVisible();
    await expect(
      page.getByRole("button", { name: /take.*level test/i })
    ).not.toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// /learn — must redirect to /login
// ---------------------------------------------------------------------------

test.describe("Expired token: /learn", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  test("redirects to /login when topics API returns 401", async ({ page }) => {
    await mockAll401(page);
    await page.goto("/learn");

    await expect(page).toHaveURL(/\/login/, { timeout: 10_000 });
  });
});

// ---------------------------------------------------------------------------
// /learn/[topicSlug]/lessons/[lessonSlug] — must redirect to /login
// ---------------------------------------------------------------------------

test.describe("Expired token: learn lesson page", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  test("redirects to /login when exercises API returns 401", async ({ page }) => {
    await mockAll401(page);
    await page.goto("/learn/daily-standup/lessons/intro");

    await expect(page).toHaveURL(/\/login/, { timeout: 10_000 });
  });
});

// ---------------------------------------------------------------------------
// /progress — must redirect to /login
// ---------------------------------------------------------------------------

test.describe("Expired token: /progress", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  test("redirects to /login when progress API returns 401", async ({ page }) => {
    await mockAll401(page);
    await page.goto("/progress");

    await expect(page).toHaveURL(/\/login/, { timeout: 10_000 });
  });
});

// ---------------------------------------------------------------------------
// /account — must redirect to /login
// ---------------------------------------------------------------------------

test.describe("Expired token: /account", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  test("redirects to /login when auth/me returns 401", async ({ page }) => {
    await mockAll401(page);
    await page.goto("/account");

    await expect(page).toHaveURL(/\/login/, { timeout: 10_000 });
  });
});

// ---------------------------------------------------------------------------
// Onboarding sign-out escape hatch
// ---------------------------------------------------------------------------

test.describe("Onboarding sign-out link", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  test("shows a sign-out link when user has no level", async ({ page }) => {
    // Backend is healthy but user has no level set — ends up on choose screen
    await page.route("**/api/v1/auth/me", (route) =>
      route.fulfill({ json: { id: "99", email: "expired@example.com", level: null } })
    );
    await page.route("**/api/v1/**", (route) =>
      route.fulfill({ json: {} })
    );

    await page.goto("/onboarding");

    await expect(
      page.getByRole("button", { name: /sign out/i })
    ).toBeVisible({ timeout: 8_000 });
  });

  test("clicking sign out navigates to /login", async ({ page }) => {
    await page.route("**/api/v1/auth/me", (route) =>
      route.fulfill({ json: { id: "99", email: "expired@example.com", level: null } })
    );
    await page.route("**/api/v1/**", (route) =>
      route.fulfill({ json: {} })
    );

    await page.goto("/onboarding");
    await page.getByRole("button", { name: /sign out/i }).click();

    await expect(page).toHaveURL(/\/login/, { timeout: 8_000 });
  });
});
