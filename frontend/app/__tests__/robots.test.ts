import { describe, expect, it, beforeEach, afterEach } from "vitest";
import robots from "../robots";

describe("robots", () => {
  const originalEnv = process.env.NEXT_PUBLIC_SITE_URL;

  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.NEXTAUTH_URL;
  });

  afterEach(() => {
    if (originalEnv !== undefined) process.env.NEXT_PUBLIC_SITE_URL = originalEnv;
  });

  it("disallows authenticated/private routes for the wildcard agent", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
    const wildcard = rules.find((r) => r.userAgent === "*");
    expect(wildcard).toBeDefined();
    const disallow = wildcard?.disallow as string[];
    expect(disallow).toContain("/login");
    expect(disallow).toContain("/account");
    expect(disallow).toContain("/learn");
    expect(disallow).toContain("/admin");
    expect(disallow).toContain("/api/");
  });

  it("also disallows locale-prefixed variants of private routes", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
    const wildcard = rules.find((r) => r.userAgent === "*");
    const disallow = wildcard?.disallow as string[];
    expect(disallow).toContain("/en/login");
    expect(disallow).toContain("/es/login");
    expect(disallow).toContain("/en/account");
    expect(disallow).toContain("/es/account");
  });

  it("explicitly allows AI training bots so they don't fall back to wildcard rules", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
    const aiAgents = rules.map((r) => r.userAgent).filter((a) => a !== "*");
    expect(aiAgents).toContain("GPTBot");
    expect(aiAgents).toContain("Google-Extended");
    expect(aiAgents).toContain("PerplexityBot");
    expect(aiAgents).toContain("anthropic-ai");
    expect(aiAgents).toContain("ChatGPT-User");
  });

  it("points to the canonical sitemap URL on the www host", () => {
    const result = robots();
    expect(result.sitemap).toBe("https://www.lingua-e.com/sitemap.xml");
  });
});
