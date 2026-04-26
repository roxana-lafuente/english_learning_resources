/**
 * E2E tests for the /a1 free page.
 *
 * No authentication required. Tests run in a fresh browser context without
 * any session cookie so the page is genuinely unauthenticated.
 */

import { expect, test } from "@playwright/test";

const ANON_KEY = "lingua-e-anon-id";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// ---------------------------------------------------------------------------
// Page load
// ---------------------------------------------------------------------------

test.describe("/a1 page", () => {
  test("loads without redirect and shows signup banner", async ({ page }) => {
    await page.goto("/a1");
    // Should stay on /a1 (no login redirect)
    await expect(page).toHaveURL(/\/a1$/);
    // Signup banner visible
    await expect(page.getByText("Sign up free to track your progress")).toBeVisible();
  });

  test("signup banner links to /signup", async ({ page }) => {
    await page.goto("/a1");
    const link = page.getByRole("link", { name: "Create free account" }).first();
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "/signup");
  });

  // ---------------------------------------------------------------------------
  // Session ID
  // ---------------------------------------------------------------------------

  test("creates a valid UUID in localStorage on first visit", async ({ page }) => {
    await page.goto("/a1");
    // Wait for exercises to load
    await page.waitForSelector("[data-testid='exercise-card'], .rounded-3xl", { timeout: 5000 });
    const id = await page.evaluate((key) => localStorage.getItem(key), ANON_KEY);
    expect(id).not.toBeNull();
    expect(id).toMatch(UUID_RE);
  });

  test("session ID persists across page reloads", async ({ page }) => {
    await page.goto("/a1");
    await page.waitForSelector(".rounded-3xl", { timeout: 5000 });
    const id1 = await page.evaluate((key) => localStorage.getItem(key), ANON_KEY);

    await page.reload();
    await page.waitForSelector(".rounded-3xl", { timeout: 5000 });
    const id2 = await page.evaluate((key) => localStorage.getItem(key), ANON_KEY);

    expect(id1).toBe(id2);
  });

  // ---------------------------------------------------------------------------
  // Vocabulary exercise
  // ---------------------------------------------------------------------------

  test("vocabulary exercise shows Got it / Next button and advances", async ({ page }) => {
    await page.goto("/a1");
    // Wait for the vocabulary card to appear (first exercise in mock)
    await expect(page.getByText("to debug")).toBeVisible({ timeout: 5000 });

    // Should show a Next/Got it button (theory/vocab always-correct type)
    const gotItBtn = page.getByRole("button", { name: /next|finish/i });
    await expect(gotItBtn).toBeVisible();
    await gotItBtn.click();

    // Should advance to the fill_gap exercise
    await expect(page.getByText("She is")).toBeVisible({ timeout: 3000 });
  });

  // ---------------------------------------------------------------------------
  // Fill-gap exercise flow
  // ---------------------------------------------------------------------------

  test("fill-gap: correct answer shows feedback then finishes", async ({ page }) => {
    await page.goto("/a1");

    // Skip vocabulary exercise
    await expect(page.getByText("to debug")).toBeVisible({ timeout: 5000 });
    await page.getByRole("button", { name: /next|finish/i }).click();

    // Now on fill_gap exercise
    await expect(page.getByPlaceholder(/type your answer/i)).toBeVisible({ timeout: 3000 });
    await page.getByPlaceholder(/type your answer/i).fill("fixing");
    await page.getByRole("button", { name: /check answer/i }).click();

    // Feedback: correct
    await expect(page.getByText("Correct!")).toBeVisible({ timeout: 3000 });

    // Click Finish (last exercise)
    await page.getByRole("button", { name: /finish/i }).click();

    // Finished screen
    await expect(page.getByText("Session complete!")).toBeVisible({ timeout: 3000 });
  });

  test("fill-gap: wrong answer shows correct answer in feedback", async ({ page }) => {
    await page.goto("/a1");

    // Skip vocabulary exercise
    await expect(page.getByText("to debug")).toBeVisible({ timeout: 5000 });
    await page.getByRole("button", { name: /next|finish/i }).click();

    // Wrong answer
    await page.getByPlaceholder(/type your answer/i).fill("breaking");
    await page.getByRole("button", { name: /check answer/i }).click();

    await expect(page.getByText("Not quite right")).toBeVisible({ timeout: 3000 });
    await expect(page.getByText("fixing")).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // Finished screen
  // ---------------------------------------------------------------------------

  test("finished screen shows signup CTA linking to /signup", async ({ page }) => {
    await page.goto("/a1");

    // Complete both exercises
    await expect(page.getByText("to debug")).toBeVisible({ timeout: 5000 });
    await page.getByRole("button", { name: /next|finish/i }).click();

    await page.getByPlaceholder(/type your answer/i).fill("fixing");
    await page.getByRole("button", { name: /check answer/i }).click();
    await page.getByRole("button", { name: /finish/i }).click();

    await expect(page.getByText("Session complete!")).toBeVisible({ timeout: 3000 });

    const ctaLink = page.getByRole("main").getByRole("link", { name: /create free account/i });
    await expect(ctaLink).toBeVisible();
    await expect(ctaLink).toHaveAttribute("href", "/signup");
  });

  test("Keep practising reloads exercises and returns to exercise view", async ({ page }) => {
    await page.goto("/a1");

    // Complete both exercises
    await expect(page.getByText("to debug")).toBeVisible({ timeout: 5000 });
    await page.getByRole("button", { name: /next|finish/i }).click();

    await page.getByPlaceholder(/type your answer/i).fill("fixing");
    await page.getByRole("button", { name: /check answer/i }).click();
    await page.getByRole("button", { name: /finish/i }).click();

    await expect(page.getByText("Session complete!")).toBeVisible({ timeout: 3000 });

    await page.getByRole("button", { name: /keep practis/i }).click();

    // Should be back on exercise view (vocabulary card again)
    await expect(page.getByText("to debug")).toBeVisible({ timeout: 5000 });
  });

  // ---------------------------------------------------------------------------
  // Submit body includes session_id matching localStorage
  // ---------------------------------------------------------------------------

  test("POST submit body includes session_id matching localStorage", async ({ page }) => {
    let capturedBody: Record<string, unknown> | null = null;

    await page.route("**/api/v1/a1/submit", async (route) => {
      const body = route.request().postDataJSON() as Record<string, unknown>;
      capturedBody = body;
      // Forward to mock backend
      await route.continue();
    });

    await page.goto("/a1");

    // Skip vocabulary exercise (triggers a submit)
    await expect(page.getByText("to debug")).toBeVisible({ timeout: 5000 });
    await page.getByRole("button", { name: /next|finish/i }).click();

    // Wait a tick for the network call
    await page.waitForTimeout(300);

    const storedId = await page.evaluate((key) => localStorage.getItem(key), ANON_KEY);
    expect(capturedBody).not.toBeNull();
    expect(capturedBody!["session_id"]).toBe(storedId);
  });
});
