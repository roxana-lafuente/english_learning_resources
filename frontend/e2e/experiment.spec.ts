/**
 * E2E tests for the A/B experiment system.
 *
 * Uses the /e2e-test page which renders "Text A" for control and "Text B"
 * for treatment. The mock backend controls experiment state and exposes
 * helpers at /e2e/* so tests can reset state and read assignment counts.
 *
 * Variant assignment in the mock is deterministic by anon_id:
 *   anon_id containing "treatment" → treatment
 *   anything else                  → control
 */

import { expect, test } from "@playwright/test";

const BACKEND = "http://localhost:9999";
const TEST_PAGE = "/e2e-test";

test.describe("A/B experiment", () => {
  test.describe.configure({ mode: "serial" });

  test.beforeEach(async ({ page, context }) => {
    // Clear the variant cookie so each test starts with no cached assignment.
    await context.clearCookies();
    // Reset mock backend state.
    await page.request.post(`${BACKEND}/e2e/reset`);
    // Route all experiment API calls to the mock backend regardless of what
    // NEXT_PUBLIC_API_URL the running dev server was started with.
    await page.route("**/api/v1/experiments/**", async (route) => {
      const original = new URL(route.request().url());
      const redirected = `${BACKEND}${original.pathname}${original.search}`;
      await route.continue({ url: redirected });
    });
  });

  // -------------------------------------------------------------------------
  // Experiment OFF
  // -------------------------------------------------------------------------

  test("stopped experiment: always shows control text, nothing counted", async ({
    page,
  }) => {
    // Even with a "treatment" anon_id the stopped experiment must return control.
    await page.addInitScript(() => {
      localStorage.setItem("lingua-e-anon-id", "e2e-treatment-user");
    });

    const [assignRes] = await Promise.all([
      page.waitForResponse((r) => r.url().includes("/api/v1/experiments/assign")),
      page.goto(TEST_PAGE),
    ]);

    expect(assignRes.status()).toBe(200);
    await expect(page.getByTestId("experiment-variant")).toHaveText("Text A");

    const stats = await page.request.get(`${BACKEND}/e2e/stats`);
    const { assignments } = await stats.json();
    expect(assignments.control).toBe(0);
    expect(assignments.treatment).toBe(0);
  });

  // -------------------------------------------------------------------------
  // Experiment ON — control
  // -------------------------------------------------------------------------

  test("running experiment, control: shows Text A and increments control count", async ({
    page,
  }) => {
    await page.request.post(`${BACKEND}/e2e/set-status`, {
      data: { status: "running" },
    });

    await page.addInitScript(() => {
      localStorage.setItem("lingua-e-anon-id", "e2e-control-user");
    });

    const [assignRes] = await Promise.all([
      page.waitForResponse((r) => r.url().includes("/api/v1/experiments/assign")),
      page.goto(TEST_PAGE),
    ]);

    expect(assignRes.status()).toBe(200);
    await expect(page.getByTestId("experiment-variant")).toHaveText("Text A");

    const stats = await page.request.get(`${BACKEND}/e2e/stats`);
    const { assignments } = await stats.json();
    expect(assignments.control).toBe(1);
    expect(assignments.treatment).toBe(0);
  });

  // -------------------------------------------------------------------------
  // Experiment ON — treatment
  // -------------------------------------------------------------------------

  test("running experiment, treatment: shows Text B and increments treatment count", async ({
    page,
  }) => {
    await page.request.post(`${BACKEND}/e2e/set-status`, {
      data: { status: "running" },
    });

    await page.addInitScript(() => {
      localStorage.setItem("lingua-e-anon-id", "e2e-treatment-user");
    });

    const [assignRes] = await Promise.all([
      page.waitForResponse((r) => r.url().includes("/api/v1/experiments/assign")),
      page.goto(TEST_PAGE),
    ]);

    expect(assignRes.status()).toBe(200);
    await expect(page.getByTestId("experiment-variant")).toHaveText("Text B");

    const stats = await page.request.get(`${BACKEND}/e2e/stats`);
    const { assignments } = await stats.json();
    expect(assignments.control).toBe(0);
    expect(assignments.treatment).toBe(1);
  });

  // -------------------------------------------------------------------------
  // Sticky assignment
  // -------------------------------------------------------------------------

  test("same user always gets same variant across page visits", async ({
    page,
  }) => {
    await page.request.post(`${BACKEND}/e2e/set-status`, {
      data: { status: "running" },
    });

    await page.addInitScript(() => {
      localStorage.setItem("lingua-e-anon-id", "e2e-treatment-user");
    });

    // First visit — clears cookie in beforeEach, so API is called.
    await Promise.all([
      page.waitForResponse((r) => r.url().includes("/api/v1/experiments/assign")),
      page.goto(TEST_PAGE),
    ]);
    await expect(page.getByTestId("experiment-variant")).toHaveText("Text B");

    // Second visit — cookie cached, API NOT called, still shows Text B.
    await page.goto(TEST_PAGE);
    // No waitForResponse here: the cached cookie prevents the network call.
    await expect(page.getByTestId("experiment-variant")).toHaveText("Text B");

    // Only one assignment should exist (idempotent).
    const stats = await page.request.get(`${BACKEND}/e2e/stats`);
    const { assignments } = await stats.json();
    expect(assignments.treatment).toBe(1);
  });
});
