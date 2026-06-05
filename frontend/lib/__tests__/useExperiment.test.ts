import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";

vi.mock("next-auth/react", () => ({
  useSession: vi.fn(),
}));

vi.mock("../anon-session", () => ({
  useAnonSessionId: vi.fn(),
}));

import { useSession } from "next-auth/react";
import { useAnonSessionId } from "../anon-session";
import { useExperiment } from "../useExperiment";

const mockUseSession = useSession as ReturnType<typeof vi.fn>;
const mockUseAnonSessionId = useAnonSessionId as ReturnType<typeof vi.fn>;

// Minimal sessionStorage stub that lives on globalThis for the test run.
const sessionStorageStore: Record<string, string> = {};
const mockSessionStorage = {
  getItem: vi.fn((key: string) => sessionStorageStore[key] ?? null),
  setItem: vi.fn((key: string, value: string) => {
    sessionStorageStore[key] = value;
  }),
  removeItem: vi.fn((key: string) => {
    delete sessionStorageStore[key];
  }),
  clear: vi.fn(() => {
    Object.keys(sessionStorageStore).forEach((k) => delete sessionStorageStore[k]);
  }),
};

vi.stubGlobal("sessionStorage", mockSessionStorage);

beforeEach(() => {
  vi.clearAllMocks();
  mockSessionStorage.clear();
  // Clear all cookies to prevent contamination between tests.
  document.cookie.split("; ").forEach((c) => {
    const key = c.split("=")[0];
    if (key) {
      document.cookie = `${key}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    }
  });
  // Default: no session, no anon id.
  mockUseSession.mockReturnValue({ data: null });
  mockUseAnonSessionId.mockReturnValue("");
});

describe("useExperiment", () => {
  it("returns 'control' before fetch resolves", () => {
    mockUseSession.mockReturnValue({
      data: { accessToken: "tok123" },
    });
    // Fetch never resolves within this test.
    global.fetch = vi.fn(() => new Promise<Response>(() => {}));

    const { result } = renderHook(() => useExperiment("test-exp"));

    expect(result.current.variant).toBe("control");
  });

  it("returns the assigned variant after fetch resolves", async () => {
    mockUseSession.mockReturnValue({
      data: { accessToken: "tok123" },
    });
    global.fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ variant_name: "variant_a" }), {
        status: 200,
      })
    );

    const { result } = renderHook(() => useExperiment("test-exp"));

    await waitFor(() => {
      expect(result.current.variant).toBe("variant_a");
    });
  });

  it("uses the cached cookie value without calling fetch", async () => {
    // The hook caches via cookie (not sessionStorage).
    document.cookie = "exp_assign_cached-exp=cached_variant; path=/";
    mockUseSession.mockReturnValue({
      data: { accessToken: "tok123" },
    });
    global.fetch = vi.fn();

    const { result } = renderHook(() => useExperiment("cached-exp"));

    await waitFor(() => {
      expect(result.current.variant).toBe("cached_variant");
    });
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("does not call fetch when both identity sources are empty", () => {
    // Both are already empty by default (set in beforeEach).
    global.fetch = vi.fn();

    const { result } = renderHook(() => useExperiment("no-identity-exp"));

    expect(result.current.variant).toBe("control");
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("track() fires POST to /api/v1/experiments/event", async () => {
    mockUseSession.mockReturnValue({
      data: { accessToken: "tok123" },
    });
    // The assign call + event call both resolve to a valid response.
    global.fetch = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ variant_name: "control" }), {
          status: 200,
        })
      )
      .mockResolvedValueOnce(new Response(null, { status: 204 }));

    const { result } = renderHook(() => useExperiment("track-exp"));

    // Wait for assign to complete.
    await waitFor(() => {
      expect(result.current.variant).toBe("control");
    });

    act(() => {
      result.current.track("signup");
    });

    // The second fetch call should be to the event endpoint.
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2);
    });

    const [eventUrl, eventOpts] = (global.fetch as ReturnType<typeof vi.fn>).mock.calls[1] as [
      string,
      RequestInit,
    ];
    expect(eventUrl).toContain("/api/v1/experiments/event");
    expect(eventOpts.method).toBe("POST");
    const body = JSON.parse(eventOpts.body as string) as {
      experiment_slug: string;
      event_type: string;
    };
    expect(body.experiment_slug).toBe("track-exp");
    expect(body.event_type).toBe("signup");
  });

  it("fetch failure stays at 'control'", async () => {
    mockUseSession.mockReturnValue({
      data: { accessToken: "tok123" },
    });
    global.fetch = vi.fn().mockRejectedValue(new Error("network error"));

    const { result } = renderHook(() => useExperiment("test-exp"));

    await waitFor(() => {
      // After the rejected fetch settles, variant must remain "control".
      expect(result.current.variant).toBe("control");
    });
  });

  it("anon-only path assigns variant without Authorization header", async () => {
    mockUseSession.mockReturnValue({ data: null, status: "unauthenticated" });
    mockUseAnonSessionId.mockReturnValue("anon-123");
    global.fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ variant_name: "variant_a" }), {
        status: 200,
      })
    );

    const { result } = renderHook(() => useExperiment("anon-exp"));

    await waitFor(() => {
      expect(result.current.variant).toBe("variant_a");
    });

    const [, opts] = (global.fetch as ReturnType<typeof vi.fn>).mock.calls[0] as [
      string,
      RequestInit,
    ];
    const headers = opts.headers as Record<string, string>;
    expect(headers["Authorization"]).toBeUndefined();
    const body = JSON.parse(opts.body as string) as { anon_id: string };
    expect(body.anon_id).toBe("anon-123");
  });

  it("non-2xx response does not poison the cookie cache", async () => {
    mockUseSession.mockReturnValue({
      data: { accessToken: "tok123" },
    });
    global.fetch = vi.fn().mockResolvedValue(
      new Response('{"detail": "error"}', { status: 500 })
    );

    const { result } = renderHook(() => useExperiment("test-exp"));

    await waitFor(() => {
      expect(result.current.variant).toBe("control");
    });

    // Cookie must not have been set on a failed response.
    const cookieValue = document.cookie
      .split("; ")
      .find((c) => c.startsWith("exp_assign_test-exp="));
    expect(cookieValue).toBeUndefined();
  });
});
