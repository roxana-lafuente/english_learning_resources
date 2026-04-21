import type { Page } from "@playwright/test";

/**
 * Set up a minimal PayPal SDK mock for E2E tests.
 *
 * Two-pronged approach:
 * 1. addInitScript: sets window.paypal before any page JS runs, so the
 *    @paypal/paypal-js library finds it already available after the script
 *    tag loads.
 * 2. page.route: intercepts the SDK URL so the <script> tag loads without
 *    a network error (the onload fires, the library checks window.paypal,
 *    finds our mock, and resolves successfully).
 */
export async function mockPayPalSDK(page: Page): Promise<void> {
  await page.addInitScript(() => {
    (window as unknown as Record<string, unknown>)["paypal"] = {
      Buttons: function (config: {
        createSubscription?: (
          data: unknown,
          actions: { subscription: { create: (opts: unknown) => Promise<string> } }
        ) => Promise<string>;
        onApprove?: (data: { subscriptionID: string; payerID: string }) => void;
        onError?: (err: unknown) => void;
      }) {
        return {
          isEligible: function () {
            return true;
          },
          close: function () {
            return Promise.resolve();
          },
          render: function (container: string | HTMLElement) {
            const el =
              typeof container === "string"
                ? document.querySelector(container)
                : container;
            if (!el) return Promise.resolve();
            (el as HTMLElement).innerHTML = "";
            const btn = document.createElement("button");
            btn.textContent = "Pay with PayPal";
            btn.setAttribute("data-testid", "paypal-mock-btn");
            btn.style.cssText =
              "padding:12px 24px;background:#ffd140;border:none;cursor:pointer;font-size:16px;border-radius:6px;";
            (el as HTMLElement).appendChild(btn);
            btn.addEventListener("click", function () {
              const actions = {
                subscription: {
                  create: function () {
                    return Promise.resolve("I-MOCK-SUB-123");
                  },
                },
              };
              Promise.resolve(
                config.createSubscription
                  ? config.createSubscription({}, actions)
                  : Promise.resolve("I-MOCK-SUB-123")
              )
                .then(function (subID) {
                  if (config.onApprove) {
                    config.onApprove({
                      subscriptionID: subID as string,
                      payerID: "TESTPAYER",
                    });
                  }
                })
                .catch(function (err) {
                  if (config.onError) config.onError(err);
                });
            });
            return Promise.resolve();
          },
        };
      },
      version: "5.0.5",
    };
  });

  await page.route("https://www.paypal.com/sdk/js*", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: "// paypal sdk mock — window.paypal already set via addInitScript",
    })
  );
}

/**
 * Variant that immediately triggers onError when clicked (payment rejection).
 */
export async function mockPayPalSDKFail(page: Page): Promise<void> {
  await page.addInitScript(() => {
    (window as unknown as Record<string, unknown>)["paypal"] = {
      Buttons: function (config: { onError?: (err: unknown) => void }) {
        return {
          isEligible: function () {
            return true;
          },
          close: function () {
            return Promise.resolve();
          },
          render: function (container: string | HTMLElement) {
            const el =
              typeof container === "string"
                ? document.querySelector(container)
                : container;
            if (!el) return Promise.resolve();
            (el as HTMLElement).innerHTML = "";
            const btn = document.createElement("button");
            btn.textContent = "Pay with PayPal";
            btn.setAttribute("data-testid", "paypal-mock-btn");
            btn.style.cssText =
              "padding:12px 24px;background:#ffd140;border:none;cursor:pointer;font-size:16px;border-radius:6px;";
            (el as HTMLElement).appendChild(btn);
            btn.addEventListener("click", function () {
              if (config.onError) config.onError(new Error("Insufficient funds"));
            });
            return Promise.resolve();
          },
        };
      },
      version: "5.0.5",
    };
  });

  await page.route("https://www.paypal.com/sdk/js*", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: "// paypal sdk mock (fail) — window.paypal already set via addInitScript",
    })
  );
}
