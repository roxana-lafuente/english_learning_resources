/**
 * E2E tests for the /a1 free pages.
 *
 * No authentication required. Tests run in a fresh browser context without
 * any session cookie so the pages are genuinely unauthenticated.
 */

import { expect, test } from "@playwright/test";

const ANON_KEY = "lingua-e-anon-id";
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TOPIC_SLUG = "talking-about-code";
const LESSON_SLUG = "intro";
const TOPIC_URL = `/a1/${TOPIC_SLUG}`;
const LESSON_URL = `/a1/${TOPIC_SLUG}/${LESSON_SLUG}`;

// ---------------------------------------------------------------------------
// /a1 index page
// ---------------------------------------------------------------------------

test.describe("/a1 index page", () => {
  test("loads and shows all topic cards", async ({ page }) => {
    await page.goto("/a1");
    await expect(page).toHaveURL(/\/a1$/);
    await expect(page.getByText("Greetings and Introductions")).toBeVisible({ timeout: 5000 });
    await expect(page.getByText("Talking About Code")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Daily Standup" })).toBeVisible();
  });

  test("topic card links to the correct topic URL", async ({ page }) => {
    await page.goto("/a1");
    const link = page.getByRole("link", { name: "Talking About Code" });
    await expect(link).toHaveAttribute("href", TOPIC_URL);
  });

  test("page contains signup CTA link", async ({ page }) => {
    await page.goto("/a1");
    const cta = page.getByRole("link", { name: /sign up/i }).first();
    await expect(cta).toHaveAttribute("href", "/signup");
  });
});

// ---------------------------------------------------------------------------
// /a1/[topicSlug] lesson listing page
// ---------------------------------------------------------------------------

test.describe("/a1/[topicSlug] lesson listing page", () => {
  test("loads and shows lessons", async ({ page }) => {
    await page.goto(TOPIC_URL);
    await expect(page).toHaveURL(new RegExp(TOPIC_SLUG));
    await expect(page.getByText("Introduction")).toBeVisible({ timeout: 5000 });
  });
});

// ---------------------------------------------------------------------------
// /a1/[topicSlug]/[lessonSlug] exercise page
// ---------------------------------------------------------------------------

test.describe("/a1/[topicSlug] exercise page", () => {
  test("loads without redirect and shows signup banner", async ({ page }) => {
    await page.goto(LESSON_URL);
    await expect(page).toHaveURL(new RegExp(LESSON_SLUG));
    await expect(page.getByText("Sign up free to track your progress")).toBeVisible();
  });

  test("signup banner links to /signup", async ({ page }) => {
    await page.goto(LESSON_URL);
    const link = page.getByRole("link", { name: "Create free account" }).first();
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "/signup");
  });

  // ---------------------------------------------------------------------------
  // Session ID
  // ---------------------------------------------------------------------------

  test("creates a valid UUID in localStorage on first visit", async ({ page }) => {
    await page.goto(LESSON_URL);
    await page.waitForSelector(".rounded-3xl", { timeout: 5000 });
    const id = await page.evaluate((key) => localStorage.getItem(key), ANON_KEY);
    expect(id).not.toBeNull();
    expect(id).toMatch(UUID_RE);
  });

  test("session ID persists across page reloads", async ({ page }) => {
    await page.goto(LESSON_URL);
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

  test("vocabulary exercise shows Next button and advances", async ({ page }) => {
    await page.goto(LESSON_URL);
    const main = page.getByRole("main");
    await expect(main.getByText("to debug")).toBeVisible({ timeout: 5000 });

    const nextBtn = page.getByRole("button", { name: /next|finish/i });
    await expect(nextBtn).toBeVisible();
    await nextBtn.click();

    // Should advance to the fill_gap exercise
    await expect(main.getByText("She is")).toBeVisible({ timeout: 3000 });
  });

  // ---------------------------------------------------------------------------
  // Fill-gap exercise flow
  // ---------------------------------------------------------------------------

  test("fill-gap: correct answer shows feedback then finishes", async ({ page }) => {
    await page.goto(LESSON_URL);

    // Skip vocabulary exercise
    await expect(page.getByRole("main").getByText("to debug")).toBeVisible({ timeout: 5000 });
    await page.getByRole("button", { name: /next|finish/i }).click();

    // Fill-gap exercise
    await expect(page.getByPlaceholder(/type your answer/i)).toBeVisible({ timeout: 3000 });
    await page.getByPlaceholder(/type your answer/i).fill("fixing");
    await page.getByRole("button", { name: /check answer/i }).click();

    await expect(page.getByText("Correct!")).toBeVisible({ timeout: 3000 });

    // Finish
    await page.getByRole("button", { name: /finish/i }).click();
    await expect(page.getByText("Session complete!")).toBeVisible({ timeout: 3000 });
  });

  test("fill-gap: wrong answer shows correct answer", async ({ page }) => {
    await page.goto(LESSON_URL);
    const main = page.getByRole("main");

    await expect(main.getByText("to debug")).toBeVisible({ timeout: 5000 });
    await page.getByRole("button", { name: /next|finish/i }).click();

    await page.getByPlaceholder(/type your answer/i).fill("breaking");
    await page.getByRole("button", { name: /check answer/i }).click();

    await expect(page.getByText("Not quite right")).toBeVisible({ timeout: 3000 });
    await expect(main.getByText("fixing")).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // Finished screen + confetti
  // ---------------------------------------------------------------------------

  test("confetti canvas appears on lesson completion", async ({ page }) => {
    await page.goto(LESSON_URL);

    await expect(page.getByRole("main").getByText("to debug")).toBeVisible({ timeout: 5000 });
    await page.getByRole("button", { name: /next|finish/i }).click();

    await page.getByPlaceholder(/type your answer/i).fill("fixing");
    await page.getByRole("button", { name: /check answer/i }).click();
    await page.getByRole("button", { name: /finish/i }).click();

    await expect(page.getByText("Session complete!")).toBeVisible({ timeout: 3000 });

    // LessonCelebration sets data-confetti-fired on document.body when it fires.
    // This is more reliable than checking for the canvas element, which disappears
    // after the animation ends.
    await expect(page.locator("body[data-confetti-fired]")).toBeAttached({ timeout: 3000 });
  });

  test("finished screen shows signup CTA linking to /signup", async ({ page }) => {
    await page.goto(LESSON_URL);

    await expect(page.getByRole("main").getByText("to debug")).toBeVisible({ timeout: 5000 });
    await page.getByRole("button", { name: /next|finish/i }).click();

    await page.getByPlaceholder(/type your answer/i).fill("fixing");
    await page.getByRole("button", { name: /check answer/i }).click();
    await page.getByRole("button", { name: /finish/i }).click();

    await expect(page.getByText("Session complete!")).toBeVisible({ timeout: 3000 });

    const ctaLink = page.getByRole("main").getByRole("link", { name: /create free account/i });
    await expect(ctaLink).toBeVisible();
    await expect(ctaLink).toHaveAttribute("href", "/signup");
  });

  test("Choose another topic links to /a1 and lands on the topic chooser", async ({ page }) => {
    await page.goto(LESSON_URL);
    const main = page.getByRole("main");

    await expect(main.getByText("to debug")).toBeVisible({ timeout: 5000 });
    await page.getByRole("button", { name: /next|finish/i }).click();

    await page.getByPlaceholder(/type your answer/i).fill("fixing");
    await page.getByRole("button", { name: /check answer/i }).click();
    await page.getByRole("button", { name: /finish/i }).click();

    await expect(page.getByText("Session complete!")).toBeVisible({ timeout: 3000 });

    const chooseTopicLink = page.getByRole("link", { name: /choose another topic/i });
    await expect(chooseTopicLink).toBeVisible();
    await expect(chooseTopicLink).toHaveAttribute("href", "/a1");

    await chooseTopicLink.click();
    await expect(page).toHaveURL(/\/a1$/);
    await expect(page.getByText("Talking About Code")).toBeVisible({ timeout: 5000 });
  });

  // ---------------------------------------------------------------------------
  // Submit body includes correct session_id
  // ---------------------------------------------------------------------------

  test("POST submit body includes session_id matching localStorage", async ({ page }) => {
    let capturedBody: Record<string, unknown> | null = null;

    await page.route("**/api/v1/a1/submit", async (route) => {
      capturedBody = route.request().postDataJSON() as Record<string, unknown>;
      await route.continue();
    });

    await page.goto(LESSON_URL);
    await expect(page.getByRole("main").getByText("to debug")).toBeVisible({ timeout: 5000 });
    await page.getByRole("button", { name: /next|finish/i }).click();

    await page.waitForTimeout(300);

    const storedId = await page.evaluate((key) => localStorage.getItem(key), ANON_KEY);
    expect(capturedBody).not.toBeNull();
    expect(capturedBody!["session_id"]).toBe(storedId);
  });
});
