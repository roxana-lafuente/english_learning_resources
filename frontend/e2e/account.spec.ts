import { expect, test, type BrowserContext, type Page } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const BASE_PROFILE = {
  id: "00000000-0000-0000-0000-000000000001",
  email: "good@example.com",
  name: "Good User",
  level: "A1",
  native_language: null,
  subscription_status: "free",
  notifications_enabled: false,
};

async function injectSession(context: BrowserContext) {
  await context.addCookies([
    await sessionCookie({
      userId: BASE_PROFILE.id,
      email: BASE_PROFILE.email,
      name: BASE_PROFILE.name,
    }),
  ]);
}

/** Mock GET /api/v1/auth/me and optionally PATCH/DELETE /api/v1/users/me. */
async function mockApi(
  page: Page,
  opts: {
    profile?: Partial<typeof BASE_PROFILE>;
    onPatch?: (body: Record<string, unknown>) => Record<string, unknown>;
    deleteShouldSucceed?: boolean;
  } = {}
) {
  const current = { ...BASE_PROFILE, ...opts.profile };

  await page.route("**/api/v1/auth/me", (route) =>
    route.fulfill({ json: { ...current } })
  );

  await page.route("**/api/v1/users/me", (route) => {
    if (route.request().method() === "PATCH") {
      const body = JSON.parse(route.request().postData() ?? "{}") as Record<string, unknown>;
      const updated = opts.onPatch ? opts.onPatch(body) : { ...current, ...body };
      Object.assign(current, updated);
      return route.fulfill({ json: { ...current } });
    }
    if (route.request().method() === "DELETE") {
      return route.fulfill({
        status: opts.deleteShouldSucceed === false ? 500 : 204,
        body: "",
      });
    }
    return route.continue();
  });
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

test.describe("Account page", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  // -------------------------------------------------------------------------
  // Name
  // -------------------------------------------------------------------------

  test("user can change their name", async ({ page }) => {
    await mockApi(page);
    await page.goto("/account");
    await expect(page.getByText("Good User")).toBeVisible();

    await page.getByRole("button", { name: /edit/i }).click();
    const nameInput = page.getByRole("textbox");
    await nameInput.clear();
    await nameInput.pressSequentially("Jane Doe");
    await page.getByRole("button", { name: /^save$/i }).click();

    await expect(page.getByText("Jane Doe")).toBeVisible();
  });

  // -------------------------------------------------------------------------
  // Level
  // -------------------------------------------------------------------------

  test("paid user can change their English level", async ({ page }) => {
    await mockApi(page, { profile: { subscription_status: "paid", level: "A1" } });
    await page.goto("/account");

    await page.getByRole("button", { name: /A2 \(Elementary\)/i }).click();

    await expect(page.getByText("Level updated!")).toBeVisible();
  });

  test("free user cannot change their English level", async ({ page }) => {
    await mockApi(page, { profile: { subscription_status: "free", level: "A1" } });
    await page.goto("/account");

    for (const label of ["A1 (Beginner)", "A2 (Elementary)", "B1 (Intermediate)", "B2 (Upper Intermediate)"]) {
      await expect(page.getByRole("button", { name: label })).toBeDisabled();
    }
  });

  // -------------------------------------------------------------------------
  // Notifications
  // -------------------------------------------------------------------------

  test("user can enable email notifications", async ({ page }) => {
    await mockApi(page, {
      profile: { notifications_enabled: false },
      onPatch: (body) => ({ ...BASE_PROFILE, ...body }),
    });
    await page.goto("/account");

    // Locate the toggle by its label text
    const toggle = page.getByRole("button", { name: /email notifications/i });
    await toggle.click();

    // After the PATCH the profile reflects notifications_enabled: true,
    // which moves the knob to the right (translate-x-6).
    await expect(toggle.locator("span > span")).toHaveClass(/translate-x-6/);
  });

  test("user can disable email notifications", async ({ page }) => {
    await mockApi(page, {
      profile: { notifications_enabled: true },
      onPatch: (body) => ({ ...BASE_PROFILE, notifications_enabled: false, ...body }),
    });
    await page.goto("/account");

    const toggle = page.getByRole("button", { name: /email notifications/i });
    await toggle.click();

    await expect(toggle.locator("span > span")).toHaveClass(/translate-x-1/);
  });

  // -------------------------------------------------------------------------
  // Delete account
  // -------------------------------------------------------------------------

  test("user can delete their account successfully", async ({ page }) => {
    await mockApi(page, { deleteShouldSucceed: true });
    await page.goto("/account");

    await page.getByRole("button", { name: /delete my account/i }).click();
    await expect(page.getByText(/are you sure/i)).toBeVisible();

    await page.getByRole("button", { name: /yes, delete everything/i }).click();

    await expect(page).toHaveURL(/\/(en\/?)?$/, { timeout: 10_000 });
  });

  test("cancel delete keeps user on the account page", async ({ page }) => {
    await mockApi(page);
    await page.goto("/account");

    await page.getByRole("button", { name: /delete my account/i }).click();
    await expect(page.getByText(/are you sure/i)).toBeVisible();

    await page.getByRole("button", { name: /^cancel$/i }).click();

    await expect(page.getByText(/are you sure/i)).not.toBeVisible();
    await expect(page).toHaveURL(/\/account$/);
  });

  // -------------------------------------------------------------------------
  // Subscription cancellation
  // -------------------------------------------------------------------------

  test("cancelling subscription keeps user Premium until next billing date", async ({ page }) => {
    // next billing date is 25 days from now
    const accessUntil = new Date(Date.now() + 25 * 24 * 60 * 60 * 1000);

    await mockApi(page, { profile: { subscription_status: "paid" } });
    await page.route("**/api/v1/payments/subscription/info", (route) =>
      route.fulfill({
        json: {
          status: "active",
          next_billing_date: null,
          cancels_at: null,
          amount: "25.00",
          currency: "USD",
        },
      })
    );
    await page.route("**/api/v1/payments/subscription/cancel", (route) =>
      route.fulfill({ json: { status: "cancelled", access_until: accessUntil.toISOString() } })
    );

    await page.goto("/account");

    // Starts as Premium with cancel button visible
    await expect(page.getByText("Premium")).toBeVisible();
    await expect(page.getByText("Cancel subscription")).toBeVisible();

    // Open confirmation dialog and confirm
    await page.getByText("Cancel subscription").click();
    await expect(page.getByText(/cancel your subscription/i)).toBeVisible();
    await page.getByRole("button", { name: /yes, cancel/i }).click();

    // Still shows Premium badge — user was not immediately downgraded
    await expect(page.getByText("Premium")).toBeVisible();
    await expect(page.getByText(/upgrade to pro/i)).not.toBeVisible();

    // Shows "access until" message with the next billing date
    await expect(page.getByText(/your subscription is cancelled/i)).toBeVisible();
    await expect(
      page.getByText(
        accessUntil.toLocaleDateString(undefined, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      )
    ).toBeVisible();

    // Cancel button is gone — cannot cancel twice
    await expect(page.getByText("Cancel subscription")).not.toBeVisible();
  });

  test("already-cancelled premium user sees access-until date on page load", async ({ page }) => {
    const cancelsAt = new Date(Date.now() + 18 * 24 * 60 * 60 * 1000);

    await mockApi(page, { profile: { subscription_status: "paid" } });
    await page.route("**/api/v1/payments/subscription/info", (route) =>
      route.fulfill({
        json: {
          status: "canceling",
          next_billing_date: null,
          cancels_at: cancelsAt.toISOString(),
          amount: null,
          currency: null,
        },
      })
    );

    await page.goto("/account");

    await expect(page.getByText("Premium")).toBeVisible();
    await expect(page.getByText(/your subscription is cancelled/i)).toBeVisible();
    await expect(
      page.getByText(
        cancelsAt.toLocaleDateString(undefined, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      )
    ).toBeVisible();
    await expect(page.getByText("Cancel subscription")).not.toBeVisible();
  });
});
