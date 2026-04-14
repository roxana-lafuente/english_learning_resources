import { expect, test } from "@playwright/test";
import { sessionCookie } from "./helpers/session";

const FREE_USER = {
  userId: "00000000-0000-0000-0000-000000000002",
  email: "free@example.com",
  name: "Free User",
  accessToken: "mock-access-token",
};

// PayPal SDK mock — intercepts the SDK script and provides a minimal
// window.paypal with Buttons support. On click, runs createSubscription
// (actions.subscription.create returns a fake ID) then calls onApprove.
const PAYPAL_SDK_MOCK = `
  window.paypal = {
    Buttons: function(config) {
      return {
        isEligible: function() { return true; },
        render: function(container) {
          var el = typeof container === 'string'
            ? document.querySelector(container)
            : container;
          if (!el) return;
          var btn = document.createElement('button');
          btn.textContent = 'Pay with PayPal';
          btn.setAttribute('data-testid', 'paypal-mock-btn');
          btn.style.cssText = 'padding:12px 24px;background:#ffd140;border:none;cursor:pointer;font-size:16px;border-radius:6px;';
          el.appendChild(btn);
          btn.addEventListener('click', function() {
            var actions = {
              subscription: {
                create: function() { return Promise.resolve('I-MOCK-SUB-123'); }
              }
            };
            Promise.resolve(config.createSubscription({}, actions))
              .then(function(subID) {
                return config.onApprove({ subscriptionID: subID, payerID: 'TESTPAYER' });
              })
              .catch(function(err) { if (config.onError) config.onError(err); });
          });
        },
      };
    },
    version: '5.0.5',
  };
`;

// Same mock but the button immediately triggers onError (simulates payment rejection).
const PAYPAL_SDK_MOCK_FAIL = `
  window.paypal = {
    Buttons: function(config) {
      return {
        isEligible: function() { return true; },
        render: function(container) {
          var el = typeof container === 'string'
            ? document.querySelector(container)
            : container;
          if (!el) return;
          var btn = document.createElement('button');
          btn.textContent = 'Pay with PayPal';
          btn.setAttribute('data-testid', 'paypal-mock-btn');
          btn.style.cssText = 'padding:12px 24px;background:#ffd140;border:none;cursor:pointer;font-size:16px;border-radius:6px;';
          el.appendChild(btn);
          btn.addEventListener('click', function() {
            if (config.onError) config.onError(new Error('Insufficient funds'));
          });
        },
      };
    },
    version: '5.0.5',
  };
`;

test.describe("Upgrade flow", () => {
  test("free user upgrades to Pro via PayPal and sees success page", async ({
    page,
    context,
  }) => {
    await context.addCookies([await sessionCookie(FREE_USER)]);

    await page.route("**/api/v1/auth/me", (route) =>
      route.fulfill({
        json: {
          id: FREE_USER.userId,
          email: FREE_USER.email,
          name: FREE_USER.name,
          level: "A1",
          native_language: "es",
          subscription_status: "free",
          notifications_enabled: true,
        },
      })
    );

    await page.route("https://www.paypal.com/sdk/js*", (route) =>
      route.fulfill({ contentType: "application/javascript", body: PAYPAL_SDK_MOCK })
    );

    await page.route("**/api/v1/payments/paypal/subscription/activate", (route) =>
      route.fulfill({ json: { status: "ok" } })
    );

    // 1. Start on account page — verify free badge and upgrade button
    await page.goto("/account");
    await expect(page.getByText("Free")).toBeVisible();
    await expect(page.getByRole("link", { name: /upgrade to pro/i })).toBeVisible();

    // 2. Click upgrade → pricing page
    await page.getByRole("link", { name: /upgrade to pro/i }).click();
    await page.waitForURL("**/pricing");

    // 3. Click Get Pro (monthly) → checkout
    await page.getByRole("link", { name: /get pro/i }).first().click();
    await page.waitForURL("**/checkout**");

    // 4. Wait for mocked PayPal button and click it
    await expect(page.getByTestId("paypal-mock-btn")).toBeVisible();
    await page.getByTestId("paypal-mock-btn").click();

    // 5. Should redirect to success page
    await page.waitForURL("**/checkout/success");
    await expect(page.getByRole("link", { name: /start learning/i })).toBeVisible();
  });

  test("free user whose payment is rejected stays free", async ({
    page,
    context,
  }) => {
    await context.addCookies([await sessionCookie(FREE_USER)]);

    await page.route("**/api/v1/auth/me", (route) =>
      route.fulfill({
        json: {
          id: FREE_USER.userId,
          email: FREE_USER.email,
          name: FREE_USER.name,
          level: "A1",
          native_language: "es",
          subscription_status: "free",
          notifications_enabled: true,
        },
      })
    );

    // PayPal rejects the payment (e.g. insufficient funds)
    await page.route("https://www.paypal.com/sdk/js*", (route) =>
      route.fulfill({ contentType: "application/javascript", body: PAYPAL_SDK_MOCK_FAIL })
    );

    await page.goto("/checkout?billing=monthly");
    await expect(page.getByTestId("paypal-mock-btn")).toBeVisible();
    await page.getByTestId("paypal-mock-btn").click();

    // Should land on failure page
    await page.waitForURL("**/checkout/failure");
    await expect(page.getByRole("link", { name: /try again/i })).toBeVisible();

    // Account still shows Free badge
    await page.goto("/account");
    await expect(page.getByText("Free")).toBeVisible();
    await expect(page.getByRole("link", { name: /upgrade to pro/i })).toBeVisible();
  });

  test("free user completes payment and becomes premium", async ({
    page,
    context,
  }) => {
    await context.addCookies([await sessionCookie(FREE_USER)]);

    await page.route("**/api/v1/auth/me", (route) =>
      route.fulfill({
        json: {
          id: FREE_USER.userId,
          email: FREE_USER.email,
          name: FREE_USER.name,
          level: "A1",
          native_language: "es",
          subscription_status: "free",
          notifications_enabled: true,
        },
      })
    );

    await page.route("https://www.paypal.com/sdk/js*", (route) =>
      route.fulfill({ contentType: "application/javascript", body: PAYPAL_SDK_MOCK })
    );

    await page.route("**/api/v1/payments/paypal/subscription/activate", (route) =>
      route.fulfill({ json: { status: "ok" } })
    );

    await page.goto("/checkout?billing=monthly");
    await expect(page.getByTestId("paypal-mock-btn")).toBeVisible();
    await page.getByTestId("paypal-mock-btn").click();

    // Should land on success page
    await page.waitForURL("**/checkout/success");
    await expect(page.getByRole("link", { name: /start learning/i })).toBeVisible();

    // Account now shows Premium badge
    await page.route("**/api/v1/auth/me", (route) =>
      route.fulfill({
        json: {
          id: FREE_USER.userId,
          email: FREE_USER.email,
          name: FREE_USER.name,
          level: "A1",
          native_language: "es",
          subscription_status: "paid",
          notifications_enabled: true,
        },
      })
    );
    await page.route("**/api/v1/payments/subscription/info", (route) =>
      route.fulfill({
        json: {
          status: "active",
          next_billing_date: null,
          amount: "25.00",
          currency: "USD",
        },
      })
    );
    await page.goto("/account");
    await expect(page.getByText("Premium")).toBeVisible();
    await expect(page.getByText("Cancel subscription")).toBeVisible();
  });

  test("account page shows Premium badge after upgrade", async ({
    page,
    context,
  }) => {
    await context.addCookies([await sessionCookie(FREE_USER)]);

    await page.route("**/api/v1/auth/me", (route) =>
      route.fulfill({
        json: {
          id: FREE_USER.userId,
          email: FREE_USER.email,
          name: FREE_USER.name,
          level: "A1",
          native_language: "es",
          subscription_status: "paid",
          notifications_enabled: true,
        },
      })
    );

    await page.goto("/account");
    await expect(page.getByText("Premium")).toBeVisible();
    await expect(page.getByText("Cancel subscription")).toBeVisible();
    await expect(page.getByRole("link", { name: /upgrade to pro/i })).not.toBeVisible();
  });
});
