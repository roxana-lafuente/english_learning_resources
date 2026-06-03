import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("next-auth/react", () => ({
  signOut: vi.fn().mockResolvedValue(undefined),
}));

import { apiFetch } from "../apiFetch";
import { signOut } from "next-auth/react";

describe("apiFetch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calls signOut with callbackUrl /login on 401", async () => {
    global.fetch = vi.fn().mockResolvedValue(new Response(null, { status: 401 }));

    await apiFetch("/api/test");

    expect(signOut).toHaveBeenCalledOnce();
    expect(signOut).toHaveBeenCalledWith({ callbackUrl: "/login" });
  });

  it("does not call signOut on 200", async () => {
    global.fetch = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));

    await apiFetch("/api/test");

    expect(signOut).not.toHaveBeenCalled();
  });

  it("does not call signOut on 403", async () => {
    global.fetch = vi.fn().mockResolvedValue(new Response(null, { status: 403 }));

    await apiFetch("/api/test");

    expect(signOut).not.toHaveBeenCalled();
  });

  it("does not call signOut on 500", async () => {
    global.fetch = vi.fn().mockResolvedValue(new Response(null, { status: 500 }));

    await apiFetch("/api/test");

    expect(signOut).not.toHaveBeenCalled();
  });

  it("returns the original response regardless of status", async () => {
    const mockResponse = new Response(JSON.stringify({ ok: true }), { status: 200 });
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    const result = await apiFetch("/api/test");

    expect(result).toBe(mockResponse);
  });

  it("returns the 401 response after calling signOut", async () => {
    const mockResponse = new Response(null, { status: 401 });
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    const result = await apiFetch("/api/test");

    expect(result).toBe(mockResponse);
    expect(signOut).toHaveBeenCalledOnce();
  });

  it("forwards url and options to the underlying fetch", async () => {
    global.fetch = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    const opts: RequestInit = {
      method: "POST",
      headers: { Authorization: "Bearer token123", "Content-Type": "application/json" },
      body: JSON.stringify({ key: "value" }),
    };

    await apiFetch("/api/v1/something", opts);

    expect(global.fetch).toHaveBeenCalledWith("/api/v1/something", opts);
  });
});
