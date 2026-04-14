# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout.spec.ts >> MercadoPago payment flow >> clicking MercadoPago calls preference API and redirects
- Location: e2e/checkout.spec.ts:75:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.animate-spin')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('.animate-spin')
    - waiting for navigation to finish...

```

# Test source

```ts
  1   | import { expect, test, type BrowserContext, type Page } from "@playwright/test";
  2   | import { sessionCookie } from "./helpers/session";
  3   | 
  4   | // ---------------------------------------------------------------------------
  5   | // Helpers
  6   | // ---------------------------------------------------------------------------
  7   | 
  8   | const MP_INIT_POINT = "https://sandbox.mercadopago.com.ar/checkout/v1/redirect?pref_id=test-pref-123";
  9   | 
  10  | async function injectSession(context: BrowserContext) {
  11  |   await context.addCookies([
  12  |     await sessionCookie({
  13  |       userId: "00000000-0000-0000-0000-000000000001",
  14  |       email: "good@example.com",
  15  |       name: "Good User",
  16  |     }),
  17  |   ]);
  18  | }
  19  | 
  20  | async function mockPreferenceApi(page: Page, initPoint: string = MP_INIT_POINT) {
  21  |   await page.route("**/api/v1/payments/mercadopago/preference", (route) =>
  22  |     route.fulfill({ json: { init_point: initPoint } })
  23  |   );
  24  | }
  25  | 
  26  | // ---------------------------------------------------------------------------
  27  | // Checkout page rendering
  28  | // ---------------------------------------------------------------------------
  29  | 
  30  | test.describe("Checkout page", () => {
  31  |   test.beforeEach(async ({ context }) => {
  32  |     await injectSession(context);
  33  |   });
  34  | 
  35  |   test("renders order summary for monthly billing", async ({ page }) => {
  36  |     await page.goto("/checkout?billing=monthly");
  37  | 
  38  |     await expect(page.getByText("Lingua-e Pro")).toBeVisible();
  39  |     await expect(page.getByText("$25")).toBeVisible();
  40  |     await expect(page.getByText("/ month")).toBeVisible();
  41  |   });
  42  | 
  43  |   test("renders order summary for yearly billing", async ({ page }) => {
  44  |     await page.goto("/checkout?billing=yearly");
  45  | 
  46  |     await expect(page.getByText("Lingua-e Pro")).toBeVisible();
  47  |     await expect(page.getByText("$120")).toBeVisible();
  48  |     await expect(page.getByText("$10 / month")).toBeVisible();
  49  |   });
  50  | 
  51  |   test("defaults to monthly when billing param is missing", async ({ page }) => {
  52  |     await page.goto("/checkout");
  53  | 
  54  |     await expect(page.getByText("$25")).toBeVisible();
  55  |     await expect(page.getByText("/ month")).toBeVisible();
  56  |   });
  57  | 
  58  |   test("shows both payment buttons", async ({ page }) => {
  59  |     await page.goto("/checkout?billing=monthly");
  60  | 
  61  |     await expect(page.getByRole("button", { name: /paypal/i })).toBeVisible();
  62  |     await expect(page.getByRole("button", { name: /mercadopago/i })).toBeVisible();
  63  |   });
  64  | });
  65  | 
  66  | // ---------------------------------------------------------------------------
  67  | // MercadoPago flow
  68  | // ---------------------------------------------------------------------------
  69  | 
  70  | test.describe("MercadoPago payment flow", () => {
  71  |   test.beforeEach(async ({ context }) => {
  72  |     await injectSession(context);
  73  |   });
  74  | 
  75  |   test("clicking MercadoPago calls preference API and redirects", async ({ page }) => {
  76  |     let preferenceRequestBody: Record<string, unknown> = {};
  77  | 
  78  |     await page.route("**/api/v1/payments/mercadopago/preference", async (route) => {
  79  |       const body = route.request().postDataJSON();
  80  |       preferenceRequestBody = body ?? {};
  81  |       await route.fulfill({ json: { init_point: MP_INIT_POINT } });
  82  |     });
  83  | 
  84  |     // Intercept navigation to MercadoPago so we don't actually leave
  85  |     await page.route("https://sandbox.mercadopago.com.ar/**", (route) =>
  86  |       route.abort()
  87  |     );
  88  | 
  89  |     await page.goto("/checkout?billing=monthly");
  90  |     await page.getByRole("button", { name: /mercadopago/i }).click();
  91  | 
  92  |     // Spinner should appear while loading
> 93  |     await expect(page.locator(".animate-spin")).toBeVisible();
      |                                                 ^ Error: expect(locator).toBeVisible() failed
  94  | 
  95  |     // Preference API was called with correct billing type
  96  |     await page.waitForTimeout(500);
  97  |     expect(preferenceRequestBody.billing).toBe("monthly");
  98  |   });
  99  | 
  100 |   test("sends yearly billing to preference API when on yearly plan", async ({ page }) => {
  101 |     let capturedBilling: string | null = null;
  102 | 
  103 |     await page.route("**/api/v1/payments/mercadopago/preference", async (route) => {
  104 |       const body = route.request().postDataJSON();
  105 |       capturedBilling = body?.billing ?? null;
  106 |       await route.fulfill({ json: { init_point: MP_INIT_POINT } });
  107 |     });
  108 | 
  109 |     await page.route("https://sandbox.mercadopago.com.ar/**", (route) =>
  110 |       route.abort()
  111 |     );
  112 | 
  113 |     await page.goto("/checkout?billing=yearly");
  114 |     await page.getByRole("button", { name: /mercadopago/i }).click();
  115 | 
  116 |     await page.waitForTimeout(500);
  117 |     expect(capturedBilling).toBe("yearly");
  118 |   });
  119 | 
  120 |   test("redirects to /checkout/failure when preference API fails", async ({ page }) => {
  121 |     await page.route("**/api/v1/payments/mercadopago/preference", (route) =>
  122 |       route.fulfill({ status: 502, json: { detail: "MP error" } })
  123 |     );
  124 | 
  125 |     await page.goto("/checkout?billing=monthly");
  126 |     await page.getByRole("button", { name: /mercadopago/i }).click();
  127 | 
  128 |     await page.waitForURL("**/checkout/failure");
  129 |     await expect(page.getByText(/payment failed/i)).toBeVisible();
  130 |   });
  131 | 
  132 |   test("both payment buttons are disabled while request is in flight", async ({ page }) => {
  133 |     // Delay the response so we can observe the disabled state
  134 |     await page.route("**/api/v1/payments/mercadopago/preference", async (route) => {
  135 |       await new Promise((r) => setTimeout(r, 800));
  136 |       await route.fulfill({ json: { init_point: MP_INIT_POINT } });
  137 |     });
  138 | 
  139 |     await page.route("https://sandbox.mercadopago.com.ar/**", (route) =>
  140 |       route.abort()
  141 |     );
  142 | 
  143 |     await page.goto("/checkout?billing=monthly");
  144 |     await page.getByRole("button", { name: /mercadopago/i }).click();
  145 | 
  146 |     await expect(page.getByRole("button", { name: /paypal/i })).toBeDisabled();
  147 |     await expect(page.getByRole("button", { name: /mercadopago/i })).toBeDisabled();
  148 |   });
  149 | });
  150 | 
  151 | // ---------------------------------------------------------------------------
  152 | // Result pages
  153 | // ---------------------------------------------------------------------------
  154 | 
  155 | test.describe("Checkout result pages", () => {
  156 |   test.beforeEach(async ({ context }) => {
  157 |     await injectSession(context);
  158 |   });
  159 | 
  160 |   test("success page shows confirmation and link to learn", async ({ page }) => {
  161 |     await page.goto("/checkout/success");
  162 | 
  163 |     await expect(page.getByRole("link", { name: /start learning/i })).toBeVisible();
  164 |     await expect(page.getByRole("link", { name: /start learning/i })).toHaveAttribute("href", "/learn");
  165 |   });
  166 | 
  167 |   test("failure page shows error and link back to pricing", async ({ page }) => {
  168 |     await page.goto("/checkout/failure");
  169 | 
  170 |     await expect(page.getByRole("link", { name: /try again/i })).toBeVisible();
  171 |     await expect(page.getByRole("link", { name: /try again/i })).toHaveAttribute("href", "/pricing");
  172 |   });
  173 | 
  174 |   test("pending page shows pending message and link to dashboard", async ({ page }) => {
  175 |     await page.goto("/checkout/pending");
  176 | 
  177 |     await expect(page.getByText(/payment pending/i)).toBeVisible();
  178 |     await expect(page.getByRole("link", { name: /go to dashboard/i })).toBeVisible();
  179 |   });
  180 | });
  181 | 
  182 | // ---------------------------------------------------------------------------
  183 | // Pricing → Checkout navigation
  184 | // ---------------------------------------------------------------------------
  185 | 
  186 | test.describe("Pricing to checkout navigation", () => {
  187 |   test("Get Pro (monthly) links to /checkout?billing=monthly", async ({ page }) => {
  188 |     await page.goto("/pricing");
  189 | 
  190 |     const proLink = page.getByRole("link", { name: /get pro/i });
  191 |     await expect(proLink).toHaveAttribute("href", "/checkout?billing=monthly");
  192 |   });
  193 | 
```