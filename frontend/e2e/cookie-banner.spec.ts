import { expect, test } from "@playwright/test";

const STORAGE_KEY = "lingua-e-cookie-consent";

// These tests need to see the banner, so clear the pre-seeded consent that
// playwright.config.ts injects for all other tests.
test.use({ storageState: { cookies: [], origins: [] } });

// Helper: read the stored consent object from localStorage.
async function getConsent(page: import("@playwright/test").Page) {
  const raw = await page.evaluate(
    (key) => localStorage.getItem(key),
    STORAGE_KEY
  );
  return raw ? (JSON.parse(raw) as Record<string, unknown>) : null;
}

test.describe("Cookie consent banner", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("banner is visible when no consent has been given", async ({ page }) => {
    await expect(page.getByRole("dialog", { name: /cookie preferences/i })).toBeVisible();
  });

  test("banner is hidden after the page is reloaded with consent already stored", async ({ page }) => {
    // Pre-seed consent then reload — banner should not appear.
    await page.evaluate(
      ([key, value]) => localStorage.setItem(key, value),
      [STORAGE_KEY, JSON.stringify({ version: 1, essential: true, analytics: false })]
    );
    await page.reload();

    await expect(page.getByRole("dialog", { name: /cookie preferences/i })).not.toBeVisible();
  });

  test("Accept all hides the banner and stores analytics=true", async ({ page }) => {
    await page.getByRole("button", { name: /accept all/i }).first().click();

    await expect(page.getByRole("dialog", { name: /cookie preferences/i })).not.toBeVisible();

    const consent = await getConsent(page);
    expect(consent).toMatchObject({ essential: true, analytics: true, version: 1 });
  });

  test("Reject optional hides the banner and stores analytics=false", async ({ page }) => {
    await page.getByRole("button", { name: /reject optional/i }).click();

    await expect(page.getByRole("dialog", { name: /cookie preferences/i })).not.toBeVisible();

    const consent = await getConsent(page);
    expect(consent).toMatchObject({ essential: true, analytics: false, version: 1 });
  });

  test("Customize opens the detail view", async ({ page }) => {
    await page.getByRole("button", { name: /customize/i }).click();

    await expect(page.getByRole("dialog", { name: /cookie preferences/i })).toBeVisible();
    // Detail view shows the category labels
    await expect(page.getByText(/essential cookies/i)).toBeVisible();
    await expect(page.getByText(/analytics cookies/i)).toBeVisible();
  });

  test("back button in detail view returns to the simple view", async ({ page }) => {
    await page.getByRole("button", { name: /customize/i }).click();
    await page.getByRole("button", { name: /back/i }).click();

    // Simple view has "Customize" button again
    await expect(page.getByRole("button", { name: /customize/i })).toBeVisible();
  });

  test("essential cookies toggle is always on and disabled", async ({ page }) => {
    await page.getByRole("button", { name: /customize/i }).click();

    const essentialToggle = page.getByRole("switch", { name: "" }).first();
    await expect(essentialToggle).toBeDisabled();
    await expect(essentialToggle).toHaveAttribute("aria-checked", "true");
  });

  test("Save preferences with analytics off stores analytics=false", async ({ page }) => {
    await page.getByRole("button", { name: /customize/i }).click();

    // Analytics toggle starts off — just save without enabling it.
    await page.getByRole("button", { name: /save preferences/i }).click();

    await expect(page.getByRole("dialog", { name: /cookie preferences/i })).not.toBeVisible();

    const consent = await getConsent(page);
    expect(consent).toMatchObject({ essential: true, analytics: false, version: 1 });
  });

  test("Save preferences with analytics on stores analytics=true", async ({ page }) => {
    await page.getByRole("button", { name: /customize/i }).click();

    // Enable analytics toggle.
    const analyticsToggle = page.getByRole("switch", { name: "" }).last();
    await analyticsToggle.click();
    await expect(analyticsToggle).toHaveAttribute("aria-checked", "true");

    await page.getByRole("button", { name: /save preferences/i }).click();

    await expect(page.getByRole("dialog", { name: /cookie preferences/i })).not.toBeVisible();

    const consent = await getConsent(page);
    expect(consent).toMatchObject({ essential: true, analytics: true, version: 1 });
  });

  test("Accept all in detail view stores analytics=true", async ({ page }) => {
    await page.getByRole("button", { name: /customize/i }).click();
    await page.getByRole("button", { name: /accept all/i }).click();

    await expect(page.getByRole("dialog", { name: /cookie preferences/i })).not.toBeVisible();

    const consent = await getConsent(page);
    expect(consent).toMatchObject({ essential: true, analytics: true, version: 1 });
  });

  test("Reject optional in detail view stores analytics=false", async ({ page }) => {
    await page.getByRole("button", { name: /customize/i }).click();
    await page.getByRole("button", { name: /reject optional/i }).click();

    await expect(page.getByRole("dialog", { name: /cookie preferences/i })).not.toBeVisible();

    const consent = await getConsent(page);
    expect(consent).toMatchObject({ essential: true, analytics: false, version: 1 });
  });
});
