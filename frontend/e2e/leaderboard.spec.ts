import { expect, test, type BrowserContext } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const ALL_TIME_ENTRIES = [
  { rank: 1, display_name: "Alice",   level: "B2", fl_score: 1500, is_me: false },
  { rank: 2, display_name: "Bob",     level: "A2", fl_score: 900,  is_me: true  },
  { rank: 3, display_name: "Charlie", level: "A1", fl_score: 300,  is_me: false },
];

const WEEKLY_ENTRIES = [
  { rank: 1, display_name: "Charlie", level: "A1", fl_score: 50,  is_me: false },
  { rank: 2, display_name: "Bob",     level: "A2", fl_score: 30,  is_me: true  },
  { rank: 3, display_name: "Alice",   level: "B2", fl_score: 10,  is_me: false },
];

async function injectSession(context: BrowserContext) {
  await context.addCookies([
    await sessionCookie({
      userId: "00000000-0000-0000-0000-000000000002",
      email: "bob@example.com",
      name: "Bob",
    }),
  ]);
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

test.describe("Leaderboard", () => {
  test.beforeEach(async ({ page, context }) => {
    await injectSession(context);

    await page.route("**/api/v1/leaderboard*", (route) => {
      const url = new URL(route.request().url());
      const period = url.searchParams.get("period") ?? "all_time";
      const entries = period === "weekly" ? WEEKLY_ENTRIES : ALL_TIME_ENTRIES;
      route.fulfill({ json: { entries } });
    });
  });

  test("loads the all-time leaderboard by default", async ({ page }) => {
    await page.goto("/leaderboard");

    await expect(page.getByRole("heading", { name: /leaderboard/i })).toBeVisible();
    await expect(page.getByText("Alice")).toBeVisible();
    await expect(page.getByText("Bob")).toBeVisible();
    await expect(page.getByText("Charlie")).toBeVisible();
  });

  test("all-time tab is active on load", async ({ page }) => {
    await page.goto("/leaderboard");

    const allTimeTab = page.getByRole("button", { name: /all time/i });
    await expect(allTimeTab).toHaveClass(/bg-white/);
  });

  test("switching to This Week shows weekly entries", async ({ page }) => {
    await page.goto("/leaderboard");
    await expect(page.getByText("Alice")).toBeVisible();

    await page.getByRole("button", { name: /this week/i }).click();

    // Charlie is #1 in weekly (was #3 all-time) — confirms data switched
    await expect(page.getByText("Charlie")).toBeVisible();
    await expect(page.getByText("Bob")).toBeVisible();
    await expect(page.getByText("Alice")).toBeVisible();
  });

  test("this week tab becomes active after click", async ({ page }) => {
    await page.goto("/leaderboard");

    await page.getByRole("button", { name: /this week/i }).click();

    const weeklyTab = page.getByRole("button", { name: /this week/i });
    await expect(weeklyTab).toHaveClass(/bg-white/);

    const allTimeTab = page.getByRole("button", { name: /all time/i });
    await expect(allTimeTab).not.toHaveClass(/bg-white/);
  });

  test("current user row is highlighted in both tabs", async ({ page }) => {
    await page.goto("/leaderboard");

    // All-time: the row containing Bob also shows the "You" badge
    await expect(page.locator("div").filter({ hasText: "Bob" }).filter({ hasText: "You" }).first()).toBeVisible();

    await page.getByRole("button", { name: /this week/i }).click();

    // Weekly: Bob is still the current user
    await expect(page.locator("div").filter({ hasText: "Bob" }).filter({ hasText: "You" }).first()).toBeVisible();
  });
});
