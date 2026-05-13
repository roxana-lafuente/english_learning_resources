import { describe, expect, it, beforeEach, afterEach } from "vitest";
import sitemap from "../sitemap";

describe("sitemap", () => {
  const originalEnv = process.env.NEXT_PUBLIC_SITE_URL;

  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.NEXTAUTH_URL;
  });

  afterEach(() => {
    if (originalEnv !== undefined) process.env.NEXT_PUBLIC_SITE_URL = originalEnv;
  });

  it("emits locale-prefixed URLs as the canonical, never bare paths that redirect", () => {
    const entries = sitemap();
    for (const entry of entries) {
      expect(
        entry.url.startsWith("https://www.lingua-e.com/en") ||
          entry.url.startsWith("https://www.lingua-e.com/es")
      ).toBe(true);
    }
  });

  it("emits reciprocal /en and /es entries for every path so Google indexes both locales", () => {
    const urls = sitemap().map((e) => e.url);
    const enUrls = urls.filter((u) => u.startsWith("https://www.lingua-e.com/en"));
    expect(enUrls.length).toBeGreaterThan(0);
    for (const enUrl of enUrls) {
      const esUrl =
        "https://www.lingua-e.com/es" + enUrl.slice("https://www.lingua-e.com/en".length);
      expect(urls).toContain(esUrl);
    }
  });

  it("includes en, es, and x-default hreflang alternates on every entry", () => {
    const entries = sitemap();
    for (const entry of entries) {
      const langs = entry.alternates?.languages;
      expect(langs).toBeDefined();
      expect(langs?.en).toMatch(/^https:\/\/www\.lingua-e\.com\/en/);
      expect(langs?.es).toMatch(/^https:\/\/www\.lingua-e\.com\/es/);
      expect(langs?.["x-default"]).toMatch(/^https:\/\/www\.lingua-e\.com\/en/);
    }
  });

  it("sets lastModified on every entry so Google has a freshness signal", () => {
    for (const entry of sitemap()) {
      expect(entry.lastModified).toBeInstanceOf(Date);
    }
  });

  it("includes recently added blog articles that were missing", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain("https://www.lingua-e.com/en/coding-interviews");
    expect(urls).toContain("https://www.lingua-e.com/en/system-design-vocabulary");
    expect(urls).toContain("https://www.lingua-e.com/en/job-ad-vocabulary");
    expect(urls).toContain("https://www.lingua-e.com/es/job-ad-vocabulary");
  });

  it("homepage entry uses /en (not /en/) to match middleware redirect target", () => {
    const home = sitemap().find((e) => e.url === "https://www.lingua-e.com/en");
    expect(home).toBeDefined();
    expect(home?.priority).toBe(1.0);
  });

  it("Spanish homepage entry uses /es (not /es/) to match middleware redirect target", () => {
    const home = sitemap().find((e) => e.url === "https://www.lingua-e.com/es");
    expect(home).toBeDefined();
    expect(home?.priority).toBe(1.0);
  });
});
