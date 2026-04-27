import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

async function injectSession(context: BrowserContext) {
  await context.addCookies([
    await sessionCookie({
      userId: "00000000-0000-0000-0000-000000000001",
      email: "test@example.com",
      name: "Test User",
    }),
  ]);
}

async function mockLoggedInApis(page: Page) {
  await page.route("**/api/v1/streaks/me", (route) =>
    route.fulfill({
      json: {
        current_streak: 0,
        practiced_today: false,
        week_practiced: Array(7).fill(false),
      },
    })
  );
  await page.route("**/api/v1/topics", (route) =>
    route.fulfill({ json: { topics: [], upcoming_topics: [], user_level: "A1" } })
  );
}

// ---------------------------------------------------------------------------
// Header language selector — logged out
// ---------------------------------------------------------------------------

test.describe("Language selector - header (logged out)", () => {
  test("globe button opens dropdown with English and Español options", async ({ page }) => {
    await page.goto("/");
    const trigger = page.locator("header").getByRole("button", { name: "Select language" });
    await expect(trigger).toBeVisible();
    await trigger.click();
    await expect(page.getByRole("button", { name: "English" }).first()).toBeVisible();
    await expect(page.getByRole("button", { name: "Español" }).first()).toBeVisible();
  });

  test("selecting Español persists the language choice", async ({ page }) => {
    await page.goto("/");
    await page.locator("header").getByRole("button", { name: "Select language" }).click();
    await page.getByRole("button", { name: "Español" }).first().click();

    // Dropdown closes (scope to the dropdown container to avoid matching footer buttons)
    await expect(page.locator("[data-lang-dropdown]").getByRole("button", { name: "English" })).not.toBeVisible();

    // Language is persisted in localStorage
    const lang = await page.evaluate(() => localStorage.getItem("ui-lang"));
    expect(lang).toBe("es");
  });

  test("selecting English persists the language choice", async ({ page }) => {
    // Pre-set to Spanish by navigating to the Spanish locale
    await page.goto("/es");

    await page.locator("header").getByRole("button", { name: "Select language" }).click();
    await page.getByRole("button", { name: "English" }).first().click();

    const lang = await page.evaluate(() => localStorage.getItem("ui-lang"));
    expect(lang).toBe("en");
  });

  test("dropdown closes when clicking outside", async ({ page }) => {
    await page.goto("/");
    await page.locator("header").getByRole("button", { name: "Select language" }).click();
    await expect(page.getByRole("button", { name: "English" }).first()).toBeVisible();
    await page.mouse.click(10, 10);
    // Scope to dropdown container to avoid matching footer buttons
    await expect(page.locator("[data-lang-dropdown]").getByRole("button", { name: "English" })).not.toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// Header language selector — logged in
// ---------------------------------------------------------------------------

test.describe("Language selector - header (logged in)", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  test("globe button is visible and opens dropdown", async ({ page }) => {
    await mockLoggedInApis(page);
    await page.goto("/learn");
    const trigger = page.locator("header").getByRole("button", { name: "Select language" });
    await expect(trigger).toBeVisible();
    await trigger.click();
    await expect(page.getByRole("button", { name: "English" }).first()).toBeVisible();
    await expect(page.getByRole("button", { name: "Español" }).first()).toBeVisible();
  });

  test("selecting Español persists when logged in", async ({ page }) => {
    await mockLoggedInApis(page);
    await page.goto("/learn");
    await page.locator("header").getByRole("button", { name: "Select language" }).click();
    await page.getByRole("button", { name: "Español" }).first().click();

    const lang = await page.evaluate(() => localStorage.getItem("ui-lang"));
    expect(lang).toBe("es");
  });
});

// ---------------------------------------------------------------------------
// Footer language selector
// ---------------------------------------------------------------------------

test.describe("Language selector - footer", () => {
  test("footer shows English and Español buttons", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer");
    await expect(footer.getByRole("button", { name: "English" })).toBeVisible();
    await expect(footer.getByRole("button", { name: "Español" })).toBeVisible();
  });

  test("selecting Español from footer persists the language", async ({ page }) => {
    await page.goto("/");
    await page.locator("footer").getByRole("button", { name: "Español" }).click();

    const lang = await page.evaluate(() => localStorage.getItem("ui-lang"));
    expect(lang).toBe("es");
  });

  test("selecting English from footer persists the language", async ({ page }) => {
    // Pre-set to Spanish by navigating to the Spanish locale
    await page.goto("/es");

    await page.locator("footer").getByRole("button", { name: "English" }).click();

    const lang = await page.evaluate(() => localStorage.getItem("ui-lang"));
    expect(lang).toBe("en");
  });

  test("active language button is visually highlighted in footer", async ({ page }) => {
    // Navigate to Spanish locale directly
    await page.goto("/es");

    const espanol = page.locator("footer").getByRole("button", { name: "Español" });
    await expect(espanol).toHaveClass(/bg-\[rgb\(255,55,1\)\]/);
  });
});

// ---------------------------------------------------------------------------
// Header and footer stay in sync
// ---------------------------------------------------------------------------

test.describe("Language selector - header and footer in sync", () => {
  test("changing language in header updates the active state in footer", async ({ page }) => {
    await page.goto("/");
    // Switch to Español via header
    await page.locator("header").getByRole("button", { name: "Select language" }).click();
    await page.getByRole("button", { name: "Español" }).first().click();

    // Footer Español button should now be highlighted
    const footerEspanol = page.locator("footer").getByRole("button", { name: "Español" });
    await expect(footerEspanol).toHaveClass(/bg-\[rgb\(255,55,1\)\]/);

    const footerEnglish = page.locator("footer").getByRole("button", { name: "English" });
    await expect(footerEnglish).not.toHaveClass(/bg-\[rgb\(255,55,1\)\]/);
  });

  test("changing language in footer updates the active state in header dropdown", async ({ page }) => {
    await page.goto("/");
    // Switch to Español via footer
    await page.locator("footer").getByRole("button", { name: "Español" }).click();

    // Header dropdown should now show Español as selected
    await page.locator("header").getByRole("button", { name: "Select language" }).click();
    const headerEspanol = page.getByRole("button", { name: "Español" }).first();
    await expect(headerEspanol).toHaveClass(/text-\[rgb\(255,55,1\)\]/);
  });
});
