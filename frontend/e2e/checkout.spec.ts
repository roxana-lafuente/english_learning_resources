import { expect, test, type BrowserContext } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function injectSession(context: BrowserContext) {
  await context.addCookies([
    await sessionCookie({
      userId: "00000000-0000-0000-0000-000000000001",
      email: "good@example.com",
      name: "Good User",
    }),
  ]);
}

// ---------------------------------------------------------------------------
// Checkout page rendering
// ---------------------------------------------------------------------------

test.describe("Checkout page", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  test("renders order summary for monthly billing", async ({ page }) => {
    await page.goto("/checkout?billing=monthly");

    await expect(page.getByText("Lingua-e Pro")).toBeVisible();
    await expect(page.getByText("$25")).toBeVisible();
    await expect(page.getByText("/ month")).toBeVisible();
  });

  test("renders order summary for yearly billing", async ({ page }) => {
    await page.goto("/checkout?billing=yearly");

    await expect(page.getByText("Lingua-e Pro")).toBeVisible();
    await expect(page.getByText("$120")).toBeVisible();
    await expect(page.getByText("$10 / month")).toBeVisible();
  });

  test("defaults to monthly when billing param is missing", async ({ page }) => {
    await page.goto("/checkout");

    await expect(page.getByText("$25")).toBeVisible();
    await expect(page.getByText("/ month")).toBeVisible();
  });

  test("shows PayPal button", async ({ page }) => {
    await page.route("https://www.paypal.com/sdk/js*", (route) =>
      route.fulfill({
        contentType: "application/javascript",
        body: `window.paypal = { Buttons: function(c) { return { isEligible: function(){ return true; }, render: function(el){ var b=document.createElement('button'); b.textContent='Pay with PayPal'; (typeof el==='string'?document.querySelector(el):el).appendChild(b); } }; }, version: '5.0.5' };`,
      })
    );

    await page.goto("/checkout?billing=monthly");

    await expect(page.getByRole("button", { name: /pay with paypal/i })).toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// Result pages
// ---------------------------------------------------------------------------

test.describe("Checkout result pages", () => {
  test.beforeEach(async ({ context }) => {
    await injectSession(context);
  });

  test("success page shows confirmation and link to learn", async ({ page }) => {
    await page.goto("/checkout/success");

    await expect(page.getByRole("link", { name: /start learning/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /start learning/i })).toHaveAttribute("href", "/learn");
  });

  test("failure page shows error and link back to pricing", async ({ page }) => {
    await page.goto("/checkout/failure");

    await expect(page.getByRole("link", { name: /try again/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /try again/i })).toHaveAttribute("href", "/pricing");
  });

  test("pending page shows pending message and link to dashboard", async ({ page }) => {
    await page.goto("/checkout/pending");

    await expect(page.getByText(/payment pending/i)).toBeVisible();
    await expect(page.getByRole("link", { name: /go to dashboard/i })).toBeVisible();
  });
});

// ---------------------------------------------------------------------------
// Pricing → Checkout navigation
// ---------------------------------------------------------------------------

test.describe("Pricing to checkout navigation", () => {
  test("Get Pro (monthly) links to /checkout?billing=monthly", async ({ page }) => {
    await page.goto("/pricing");

    const proLink = page.getByRole("link", { name: /get pro/i });
    await expect(proLink).toHaveAttribute("href", "/checkout?billing=monthly");
  });

  test("Get Pro (yearly) links to /checkout?billing=yearly", async ({ page }) => {
    await page.goto("/pricing");

    await page.getByRole("button", { name: /yearly/i }).click();

    const proLink = page.getByRole("link", { name: /get pro/i });
    await expect(proLink).toHaveAttribute("href", "/checkout?billing=yearly");
  });
});
