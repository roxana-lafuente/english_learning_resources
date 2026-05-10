import { expect, test } from "@playwright/test";

const UDEMY_PATTERN = /udemy\.com\/course\/daily-standup-de-0-a-master-ingles-para-programadores/;

test.describe("/course Udemy redirect", () => {
  test("redirects to Udemy and forwards UTM params to gtag", async ({ page }) => {
    const gtagCalls: unknown[][] = [];
    page.on("console", (msg) => {
      const text = msg.text();
      if (text.startsWith("__GTAG__ ")) {
        gtagCalls.push(JSON.parse(text.slice("__GTAG__ ".length)));
      }
    });

    await page.addInitScript(() => {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag = (
        ...args: unknown[]
      ) => {
        console.log("__GTAG__ " + JSON.stringify(args));
        const last = args[args.length - 1] as { event_callback?: () => void };
        if (last && typeof last.event_callback === "function") last.event_callback();
      };
    });

    await page.route(/udemy\.com/, (route) =>
      route.fulfill({ contentType: "text/html", body: "<html><body>udemy stub</body></html>" })
    );

    await page.goto(
      "/course?utm_source=instagram&utm_campaign=spring_promo&utm_content=post_1"
    );
    await page.waitForURL(UDEMY_PATTERN, { timeout: 5000 });

    expect(gtagCalls).toHaveLength(1);
    const [eventType, eventName, params] = gtagCalls[0] as [
      string,
      string,
      Record<string, string>,
    ];
    expect(eventType).toBe("event");
    expect(eventName).toBe("course_redirect");
    expect(params).toMatchObject({
      utm_source: "instagram",
      utm_campaign: "spring_promo",
      utm_content: "post_1",
      destination: "udemy_daily_standup",
    });
  });

  test("preserves referralCode and forwards UTMs to the Udemy URL", async ({ page }) => {
    let landingUrl: string | null = null;
    await page.route(/udemy\.com/, (route) => {
      landingUrl = route.request().url();
      return route.fulfill({ contentType: "text/html", body: "<html><body>udemy stub</body></html>" });
    });

    await page.goto(
      "/course?utm_source=instagram&utm_campaign=spring_promo&utm_medium=social"
    );
    await page.waitForURL(UDEMY_PATTERN, { timeout: 5000 });

    expect(landingUrl).toContain("referralCode=F5C8C6115499A3825A1F");
    expect(landingUrl).toContain("utm_source=instagram");
    expect(landingUrl).toContain("utm_campaign=spring_promo");
    expect(landingUrl).toContain("utm_medium=social");
  });

  test("redirects even when gtag is not available (cookies declined)", async ({ page }) => {
    await page.route(/udemy\.com/, (route) =>
      route.fulfill({ contentType: "text/html", body: "<html><body>udemy stub</body></html>" })
    );

    await page.goto("/course?utm_source=twitter");
    await page.waitForURL(UDEMY_PATTERN, { timeout: 5000 });
  });
});
