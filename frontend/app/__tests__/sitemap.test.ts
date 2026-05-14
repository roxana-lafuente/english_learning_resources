import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import sitemap from "../sitemap";

// Stub the live A1 catalogue with two topics and one lesson each so the
// dynamic part of the sitemap is deterministic in tests. The "help!" entry
// covers the punctuated-slug case the previous hardcoded list missed.
const FAKE_TOPICS = { topics: [{ slug: "daily-standup" }, { slug: "sprint-review" }] };
const FAKE_LESSONS_BY_TOPIC: Record<string, { lessons: { slug: string }[] }> = {
  "daily-standup": { lessons: [{ slug: "blockers" }, { slug: "help!" }] },
  "sprint-review": { lessons: [{ slug: "the-demo" }] },
};

function mockFetch(url: string): Promise<Response> {
  if (url.endsWith("/api/v1/a1/topics")) {
    return Promise.resolve(new Response(JSON.stringify(FAKE_TOPICS), { status: 200 }));
  }
  const m = url.match(/\/api\/v1\/a1\/topics\/([^/]+)\/lessons$/);
  if (m) {
    const body = FAKE_LESSONS_BY_TOPIC[m[1]] ?? { lessons: [] };
    return Promise.resolve(new Response(JSON.stringify(body), { status: 200 }));
  }
  return Promise.resolve(new Response("not found", { status: 404 }));
}

describe("sitemap", () => {
  const originalEnv = process.env.NEXT_PUBLIC_SITE_URL;

  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.NEXTAUTH_URL;
    vi.stubGlobal("fetch", vi.fn((u: string) => mockFetch(u)));
  });

  afterEach(() => {
    if (originalEnv !== undefined) process.env.NEXT_PUBLIC_SITE_URL = originalEnv;
    vi.unstubAllGlobals();
  });

  it("emits locale-prefixed URLs as the canonical, never bare paths that redirect", async () => {
    const entries = await sitemap();
    for (const entry of entries) {
      expect(
        entry.url.startsWith("https://www.lingua-e.com/en") ||
          entry.url.startsWith("https://www.lingua-e.com/es"),
      ).toBe(true);
    }
  });

  it("emits reciprocal /en and /es entries for every path", async () => {
    const urls = (await sitemap()).map((e) => e.url);
    const enUrls = urls.filter((u) => u.startsWith("https://www.lingua-e.com/en"));
    expect(enUrls.length).toBeGreaterThan(0);
    for (const enUrl of enUrls) {
      const esUrl =
        "https://www.lingua-e.com/es" + enUrl.slice("https://www.lingua-e.com/en".length);
      expect(urls).toContain(esUrl);
    }
  });

  it("includes en, es, and x-default hreflang alternates on every entry", async () => {
    const entries = await sitemap();
    for (const entry of entries) {
      const langs = entry.alternates?.languages;
      expect(langs).toBeDefined();
      expect(langs?.en).toMatch(/^https:\/\/www\.lingua-e\.com\/en/);
      expect(langs?.es).toMatch(/^https:\/\/www\.lingua-e\.com\/es/);
      expect(langs?.["x-default"]).toMatch(/^https:\/\/www\.lingua-e\.com\/en/);
    }
  });

  it("sets lastModified on every entry so Google has a freshness signal", async () => {
    for (const entry of await sitemap()) {
      expect(entry.lastModified).toBeInstanceOf(Date);
    }
  });

  it("includes every blog article and the new vocabulary guides", async () => {
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls).toContain("https://www.lingua-e.com/en/coding-interviews");
    expect(urls).toContain("https://www.lingua-e.com/en/system-design-vocabulary");
    expect(urls).toContain("https://www.lingua-e.com/en/job-ad-vocabulary");
    expect(urls).toContain("https://www.lingua-e.com/es/job-ad-vocabulary");
  });

  it("homepage entries use /en and /es (not trailing slash) and have priority 1.0", async () => {
    const entries = await sitemap();
    const en = entries.find((e) => e.url === "https://www.lingua-e.com/en");
    const es = entries.find((e) => e.url === "https://www.lingua-e.com/es");
    expect(en?.priority).toBe(1.0);
    expect(es?.priority).toBe(1.0);
  });

  it("emits the live A1 lessons returned by the API, including punctuated slugs like 'help!'", async () => {
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls).toContain("https://www.lingua-e.com/en/a1/daily-standup/help!");
    expect(urls).toContain("https://www.lingua-e.com/es/a1/daily-standup/help!");
    expect(urls).toContain("https://www.lingua-e.com/en/a1/daily-standup/blockers");
    expect(urls).toContain("https://www.lingua-e.com/en/a1/sprint-review/the-demo");
    expect(urls).toContain("https://www.lingua-e.com/en/a1/daily-standup");
    expect(urls).toContain("https://www.lingua-e.com/en/a1/sprint-review");
  });

  it("falls back to static-only entries if the A1 API is unreachable", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.reject(new Error("network down"))),
    );
    const urls = (await sitemap()).map((e) => e.url);
    // Static entries still present
    expect(urls).toContain("https://www.lingua-e.com/en/a1");
    expect(urls).toContain("https://www.lingua-e.com/en/blog");
    expect(urls).toContain("https://www.lingua-e.com/en");
    // Dynamic A1 entries omitted
    expect(urls).not.toContain("https://www.lingua-e.com/en/a1/daily-standup");
  });
});
