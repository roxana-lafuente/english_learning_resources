import { expect, test, type BrowserContext } from "@playwright/test";
import { mockPayPalSDK } from "./helpers/paypal";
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
    await mockPayPalSDK(page);
    await page.goto("/checkout?billing=monthly");
    await expect(page.getByTestId("paypal-mock-btn")).toBeVisible();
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
  test("Get Pro (monthly) links to /signup?plan=pro_monthly for unauthenticated users", async ({ page }) => {
    await page.goto("/pricing");

    const proLink = page.getByRole("link", { name: /get pro/i });
    await expect(proLink).toHaveAttribute("href", "/signup?plan=pro_monthly");
  });

  test("Get Pro (yearly) links to /signup?plan=pro_yearly for unauthenticated users", async ({ page }) => {
    await page.goto("/pricing");

    await page.getByRole("button", { name: /yearly/i }).click();

    const proLink = page.getByRole("link", { name: /get pro/i });
    await expect(proLink).toHaveAttribute("href", "/signup?plan=pro_yearly");
  });
});

// ---------------------------------------------------------------------------
// Logged-out purchase flow: pricing → signup → checkout
// ---------------------------------------------------------------------------

test.describe("Logged-out purchase flow", () => {
  test("shows plan banner on signup and redirects to checkout; marks user as almost_buyer", async ({
    page,
  }) => {
    // Intercept the intent API so we can assert it is called with the right
    // payload and avoid relying on the mock backend catch-all.
    await page.route("**/api/v1/users/me/intent", (route) =>
      route.fulfill({ status: 204, body: "" })
    );
    const intentPromise = page.waitForRequest(
      (req) =>
        req.url().includes("/api/v1/users/me/intent") &&
        req.method() === "POST",
      { timeout: 8_000 }
    );

    // 1. Visit pricing page while logged out — Get Pro links to signup.
    await page.goto("/pricing");
    const proLink = page.getByRole("link", { name: /get pro/i });
    await expect(proLink).toHaveAttribute("href", "/signup?plan=pro_monthly");

    // 2. Follow the link to signup.
    await proLink.click();
    await page.waitForURL("**/signup?plan=pro_monthly");

    // 3. Plan banner is visible and shows the correct plan.
    await expect(
      page.getByText("You're signing up for: Pro Plan - $25/month")
    ).toBeVisible();

    // 4. Fill in and submit the signup form.
    await page.getByLabel("Name").fill("Buyer User");
    await page.getByLabel("Email").fill("signup-new@example.com");
    await page.getByLabel("Password", { exact: true }).fill("newpassword123");
    await page.getByLabel("Confirm password").fill("newpassword123");
    await page.getByRole("button", { name: /create account/i }).click();

    // 5. Redirected straight to checkout with plan preserved (not /learn).
    await page.waitForURL("**/checkout**", { timeout: 10_000 });
    expect(page.url()).toContain("plan=pro_monthly");

    // 6. Checkout page marks the new user as almost_buyer.
    const intentReq = await intentPromise;
    expect(intentReq.postDataJSON()).toMatchObject({ intent_type: "almost_buyer" });
  });
});
