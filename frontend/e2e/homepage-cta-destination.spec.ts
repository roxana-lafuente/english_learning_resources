/**
 * Regression test for BUG-003: the homepage "Try Lingua-e for free" CTA must
 * route unauthenticated users straight into the free A1 exercises (no signup
 * gate), and authenticated users to a sensible destination.
 *
 * The copy used by the primary free-CTA on the hero is `T.hero.startFree`
 * ("Start FREE Trial") — that is the prominent button promising a free try.
 * Per BUG-003 acceptance criteria, this CTA must point at `/a1`, not `/signup`.
 *
 * This spec is INTENTIONALLY failing on `main`; the developer agent will make
 * it green by changing the link target. Do not weaken the assertions to make
 * it pass.
 */

import { expect, test, type BrowserContext } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

// Matches the visible button text rendered by Hero.tsx via T.hero.startFree.
// Case-insensitive and tolerant of copy tweaks (e.g. "Start FREE Trial",
// "Start for FREE", "Start free") — the routing behavior is what we're guarding.
const FREE_CTA_NAME = /start[\s\w]*free|try\s+lingua-?e\s+for\s+free/i;

async function injectSession(context: BrowserContext) {
  await context.addCookies([
    await sessionCookie({
      userId: "00000000-0000-0000-0000-000000000042",
      email: "cta-test@example.com",
      name: "CTA Tester",
    }),
  ]);
}

async function mockBackendApis(page: import("@playwright/test").Page) {
  await page.route("**/api/v1/streaks/me", (route) =>
    route.fulfill({
      json: {
        current_streak: 0,
        practiced_today: false,
        week_practiced: Array(7).fill(false),
        fl_score: 0,
        rank: 1,
      },
    })
  );
  await page.route("**/api/v1/topics", (route) =>
    route.fulfill({ json: { topics: [], upcoming_topics: [], user_level: "A1" } })
  );
  await page.route("**/api/v1/users/me", (route) =>
    route.fulfill({
      json: {
        id: "00000000-0000-0000-0000-000000000042",
        email: "cta-test@example.com",
        name: "CTA Tester",
        level: "A1",
        plan: "free",
        email_notifications: true,
      },
    })
  );
}

test.describe("BUG-003: Homepage free-trial CTA routes to /a1, not /signup", () => {
  test("unauthenticated user clicking the hero free CTA lands on /a1 with no auth gate", async ({
    page,
  }) => {
    await page.goto("/");

    // Locate the prominent free-trial CTA by its visible label, scoped to the
    // hero (which is the first matching link on the page). We deliberately do
    // NOT match by class / id / data-testid so the test survives styling
    // changes and only asserts user-visible behavior.
    const cta = page.getByRole("link", { name: FREE_CTA_NAME }).first();
    await expect(cta).toBeVisible();

    // Acceptance criterion 1: the CTA's target href is the free A1 entry point.
    // This is the primary failing assertion on `main`: the link currently
    // points at "/signup".
    await expect(cta).toHaveAttribute("href", "/a1");

    // Click and follow through. Use Promise.all so we capture the navigation
    // even if the link triggers a client-side route.
    await Promise.all([
      page.waitForURL(/\/a1(?:\/|\?|$)/, { timeout: 10_000 }),
      cta.click(),
    ]);

    // Acceptance criterion 1 (URL): we are on /a1, not on /signup or /login.
    await expect(page).toHaveURL(/\/a1(?:\/|\?|$)/);
    await expect(page).not.toHaveURL(/\/signup/);
    await expect(page).not.toHaveURL(/\/login/);

    // Acceptance criterion 2: no signup or login modal is rendered before the
    // user reaches the exercises. Heading "Sign up" / "Log in" should be
    // absent from the page chrome.
    await expect(
      page.getByRole("heading", { name: /sign\s*up/i })
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: /log\s*in/i })
    ).toHaveCount(0);

    // The A1 index UI is visible — at least one of the known free topic cards
    // is rendered. Mirrors the assertions in a1.spec.ts.
    await expect(
      page.getByText("Talking About Code")
    ).toBeVisible({ timeout: 5_000 });
  });

  test("authenticated user clicking the hero free CTA does not get sent to /signup", async ({
    browser,
  }) => {
    // Authenticated users hitting "/" are redirected to /learn by the page
    // server component, so the CTA is not actually reachable from "/" once
    // signed in. This test asserts the redirect-to-/learn behavior holds and
    // the user never lands on /signup or /login from the homepage entry path.
    //
    // If product later decides authenticated users should see the homepage,
    // replace this with a click-the-CTA assertion that lands on /learn or
    // resumes the user's current path (per BUG-003 AC #3).
    const context = await browser.newContext();
    await injectSession(context);
    const page = await context.newPage();
    await mockBackendApis(page);

    await page.goto("/");

    // Acceptance criterion 3: authenticated users get a sensible destination,
    // not the signup gate.
    await expect(page).toHaveURL(/\/learn(?:\/|\?|$)/, { timeout: 10_000 });
    await expect(page).not.toHaveURL(/\/signup/);
    await expect(page).not.toHaveURL(/\/login/);

    await context.close();
  });

  // TODO: once authenticated users can view "/" (e.g. behind a feature flag
  // or if the homepage redirect is removed), add a direct click-the-CTA
  // assertion here that lands on /learn or resumes their last path. Stubbing
  // "no redirect" requires monkey-patching the auth() server call, which is
  // non-trivial and out of scope for this regression test.
  test.fixme(
    "authenticated user clicking the hero free CTA from / lands on /learn (todo)",
    () => {}
  );
});
