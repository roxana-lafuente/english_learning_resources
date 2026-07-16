/**
 * Regression test: no page should render more than one <footer> element.
 *
 * The double-footer bug occurs when a Content component includes <Footer />
 * AND the AppShell in providers.tsx also injects one because the page path is
 * missing from PUBLIC_FOOTER_PATHS. This test catches that for both logged-out
 * and logged-in states.
 */

import { expect, test, type BrowserContext } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

// Public pages (logged-out) that render their own footer.
const PUBLIC_PAGES = [
  "/",
  "/about",
  "/pricing",
  "/blog",
  "/cefr",
  "/scrum",
  "/verb-tenses",
  "/coding-acronyms",
  "/phrasal-verbs",
  "/idioms",
  "/ai-vocabulary",
  "/talking-about-code",
  "/coding-interviews",
  "/system-design-vocabulary",
  "/job-ad-vocabulary",
  "/privacy",
  "/terms",
  "/solid-principles",
  "/ingles-para-programadores",
  "/como-explicar-un-bug",
  "/one-on-one-en-ingles",
  "/duolingo-ingles-tecnico",
  "/negotiating-deadlines-in-english",
  "/behavioral-interview-questions",
  "/technical-interview-questions",
  "/ingles-para-el-standup",
  "/emails-de-trabajo-de-programadores-en-ingles",
  "/expresiones-tecnicas-programacion-en-ingles",
  "/entrevistas-tecnicas-programacion-en-ingles",
];

// Authenticated pages that render their own footer.
const AUTHED_PAGES = [
  "/practice",
  "/practice/verb-tenses",
];

async function injectSession(context: BrowserContext) {
  await context.addCookies([
    await sessionCookie({
      userId: "00000000-0000-0000-0000-000000000001",
      email: "test@example.com",
      name: "Test User",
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
  await page.route("**/api/v1/progress/me", (route) =>
    route.fulfill({
      json: {
        skills: [],
        streak: { current_streak: 0, practiced_today: false, week_practiced: Array(7).fill(false), fl_score: 0, rank: 1 },
        leaderboard: { all_time_rank: null, weekly_rank: null },
      },
    })
  );
  await page.route("**/api/v1/leaderboard**", (route) =>
    route.fulfill({ json: { entries: [], user_rank: null } })
  );
  await page.route("**/api/v1/users/me", (route) =>
    route.fulfill({
      json: {
        id: "00000000-0000-0000-0000-000000000001",
        email: "test@example.com",
        name: "Test User",
        level: "A1",
        plan: "free",
        email_notifications: true,
      },
    })
  );
  await page.route("**/api/v1/practice/**", (route) =>
    route.fulfill({ json: { exercises: [] } })
  );
}

test.describe("No double footer — logged out", () => {
  for (const path of PUBLIC_PAGES) {
    test(`${path} has exactly one footer`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("footer")).toHaveCount(1);
    });
  }
});

test.describe("No double footer — logged in", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  // Public pages should also be fine when authenticated.
  for (const path of PUBLIC_PAGES) {
    test(`${path} has exactly one footer (authenticated)`, async ({ page }) => {
      await mockBackendApis(page);
      await page.goto(path);
      await expect(page.locator("footer")).toHaveCount(1);
    });
  }

  for (const path of AUTHED_PAGES) {
    test(`${path} has exactly one footer`, async ({ page }) => {
      await mockBackendApis(page);
      await page.goto(path);
      await expect(page.locator("footer")).toHaveCount(1);
    });
  }
});
