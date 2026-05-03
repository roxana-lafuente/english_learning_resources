import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "../proxy";

function makeReq(url: string, headers: Record<string, string> = {}): NextRequest {
  return new NextRequest(new Request(url, { headers }));
}

describe("proxy", () => {
  it("redirects www host to bare host with permanent 308", () => {
    const res = proxy(makeReq("https://www.lingua-e.com/en/pricing"));
    expect(res.status).toBe(308);
    expect(res.headers.get("location")).toBe("https://lingua-e.com/en/pricing");
  });

  it("returns 410 Gone for retired routes (so Google stops re-checking)", () => {
    expect(proxy(makeReq("https://lingua-e.com/freebie")).status).toBe(410);
    expect(proxy(makeReq("https://lingua-e.com/python-cheatsheet")).status).toBe(410);
    expect(proxy(makeReq("https://lingua-e.com/listening-challenge")).status).toBe(410);
  });

  it("rewrites locale-prefixed URLs and exposes locale via header", () => {
    const res = proxy(makeReq("https://lingua-e.com/en/pricing"));
    expect(res.status).toBe(200);
    expect(res.headers.get("x-locale")).toBe("en");
    expect(res.headers.get("x-pathname")).toBe("/pricing");
  });

  it("redirects unprefixed URLs with permanent 308 (not temporary 307)", () => {
    const res = proxy(makeReq("https://lingua-e.com/pricing"));
    expect(res.status).toBe(308);
    expect(res.headers.get("location")).toBe("https://lingua-e.com/en/pricing");
  });

  it("redirects to /es when Accept-Language indicates Spanish", () => {
    const res = proxy(
      makeReq("https://lingua-e.com/pricing", { "accept-language": "es-ES,es;q=0.9" })
    );
    expect(res.status).toBe(308);
    expect(res.headers.get("location")).toBe("https://lingua-e.com/es/pricing");
  });

  it("redirects bare root to locale-prefixed root without double slash", () => {
    const res = proxy(makeReq("https://lingua-e.com/"));
    expect(res.status).toBe(308);
    expect(res.headers.get("location")).toBe("https://lingua-e.com/en");
  });
});
