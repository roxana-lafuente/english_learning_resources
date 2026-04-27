import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function injectSession(context: BrowserContext) {
  await context.addCookies([
    await sessionCookie({
      userId: "00000000-0000-0000-0000-000000000001",
      email: "test@example.com",
      name: "Test User",
    }),
  ]);
}

/** Returns the nav link element that wraps the given label. */
function navLink(page: Page, name: string | RegExp) {
  return page.locator("nav").getByRole("link", { name });
}

/** Asserts that the given nav link has the active triangle indicator. */
async function expectActive(page: Page, name: string | RegExp) {
  await expect(
    navLink(page, name).getByTestId("nav-active-indicator")
  ).toBeVisible();
}

/** Asserts that the given nav link does NOT have the active triangle indicator. */
async function expectInactive(page: Page, name: string | RegExp) {
  await expect(
    navLink(page, name).getByTestId("nav-active-indicator")
  ).not.toBeVisible();
}

/** Broad API mock so logged-in pages don't error out. */
async function mockLoggedInApis(page: Page) {
  await page.route("**/api/v1/streaks/me", (route) =>
    route.fulfill({
      json: {
        current_streak: 3,
        practiced_today: true,
        week_practiced: [true, true, true, false, false, false, false],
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
        streak: { current_streak: 0, practiced_today: false, week_practiced: Array(7).fill(false) },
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
}

// ---------------------------------------------------------------------------
// Logged-out navigation
// ---------------------------------------------------------------------------

test.describe("Header navigation - logged out", () => {
  const navItems = [
    { label: /home/i, href: /\/(en\/?)?$/ },
    { label: /about/i, href: /\/about$/ },
    { label: /pricing/i, href: /\/pricing$/ },
  ];

  for (const { label, href } of navItems) {
    test(`clicking "${String(label)}" shows the active triangle and no triangle on others`, async ({ page }) => {
      await page.goto("/");
      await navLink(page, label).click();
      await expect(page).toHaveURL(href);

      await expectActive(page, label);
      for (const other of navItems.filter((item) => item.label !== label)) {
        await expectInactive(page, other.label);
      }
    });
  }

  test("clicking the logo navigates to home and the logo has no triangle", async ({ page }) => {
    await page.goto("/about");
    await page.locator("header").getByRole("link", { name: "Lingua-e" }).click();
    await expect(page).toHaveURL(/\/(en\/?)?$/);
    await expect(
      page.locator("header").getByRole("link", { name: "Lingua-e" }).getByTestId("nav-active-indicator")
    ).not.toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// Logged-in navigation
// ---------------------------------------------------------------------------

test.describe("Header navigation - logged in", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  const navItems = [
    { label: /^learn$/i, href: /\/learn$/ },
    { label: /^progress$/i, href: /\/progress$/ },
    { label: /^leaderboard$/i, href: /\/leaderboard$/ },
    { label: /^account$/i, href: /\/account$/ },
  ];

  for (const { label, href } of navItems) {
    test(`clicking "${String(label)}" shows the active triangle and no triangle on others`, async ({ page }) => {
      await mockLoggedInApis(page);
      await page.goto("/learn");
      await navLink(page, label).click();
      await expect(page).toHaveURL(href);

      await expectActive(page, label);
      for (const other of navItems.filter((item) => item.label !== label)) {
        await expectInactive(page, other.label);
      }
    });
  }

  test("clicking the logo navigates to home and the logo has no triangle", async ({ page }) => {
    await mockLoggedInApis(page);
    await page.goto("/account");
    await page.locator("header").getByRole("link", { name: "Lingua-e" }).click();
    await expect(page).toHaveURL(/\/learn$/);
    await expect(
      page.locator("header").getByRole("link", { name: "Lingua-e" }).getByTestId("nav-active-indicator")
    ).not.toBeVisible();
  });
});
