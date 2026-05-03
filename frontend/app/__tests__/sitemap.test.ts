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
      expect(entry.url.startsWith("https://www.lingua-e.com/en")).toBe(true);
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

  it("includes recently added blog articles that were missing", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain("https://www.lingua-e.com/en/coding-interviews");
    expect(urls).toContain("https://www.lingua-e.com/en/system-design-vocabulary");
  });

  it("homepage entry uses /en (not /en/) to match middleware redirect target", () => {
    const home = sitemap().find((e) => e.url === "https://www.lingua-e.com/en");
    expect(home).toBeDefined();
    expect(home?.priority).toBe(1.0);
  });
});
