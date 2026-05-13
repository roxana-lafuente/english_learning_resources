import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Header from "../Header";

// ---------------------------------------------------------------------------
// Hoisted mock values
// ---------------------------------------------------------------------------

const mockSignOut = vi.hoisted(() => vi.fn());
const mockUseSession = vi.hoisted(() => vi.fn());

vi.mock("next-auth/react", () => ({
  signOut: mockSignOut,
  useSession: mockUseSession,
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

// ---------------------------------------------------------------------------
// matchMedia helper for (hover: hover) / (hover: none) testing
// ---------------------------------------------------------------------------

type MediaListener = (e: MediaQueryListEvent) => void;

function installMatchMedia(canHover: boolean) {
  const listeners = new Set<MediaListener>();
  const mql = {
    matches: canHover,
    media: "(hover: hover)",
    onchange: null,
    addEventListener: (_evt: string, cb: MediaListener) => { listeners.add(cb); },
    removeEventListener: (_evt: string, cb: MediaListener) => { listeners.delete(cb); },
    addListener: (cb: MediaListener) => { listeners.add(cb); },
    removeListener: (cb: MediaListener) => { listeners.delete(cb); },
    dispatchEvent: () => true,
  };
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => {
      if (query === "(hover: hover)") return mql;
      return { ...mql, media: query, matches: false };
    }),
  });
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function setup() {
  const user = userEvent.setup();
  render(<Header />);
  return { user };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("Header", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mockUseSession.mockReturnValue({ data: null, status: "unauthenticated" });
  });

  describe("unauthenticated", () => {
    it("renders the logo image", () => {
      setup();
      expect(screen.getByAltText("Lingua-e")).toBeInTheDocument();
    });

    it("renders the Log in link pointing to /login", () => {
      setup();
      const link = screen.getByRole("link", { name: /log in/i });
      expect(link).toHaveAttribute("href", "/login");
    });

    it("renders the Sign up link pointing to /signup", () => {
      setup();
      const link = screen.getByRole("link", { name: /sign up/i });
      expect(link).toHaveAttribute("href", "/signup");
    });

    it("renders navigation links", () => {
      setup();
      expect(screen.getByRole("link", { name: /^home$/i })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /^about$/i })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /^pricing$/i })).toBeInTheDocument();
    });
  });

  describe("authenticated — logout", () => {
    // Shared assertions for any authenticated session, regardless of provider.
    function itBehavesLikeLogout(
      sessionData: { user: { email: string; name: string } }
    ) {
      it("renders the Log out button", () => {
        mockUseSession.mockReturnValue({ data: sessionData, status: "authenticated" });
        setup();
        expect(screen.getByRole("button", { name: /log out/i })).toBeInTheDocument();
      });

      it("does not render the Log in link", () => {
        mockUseSession.mockReturnValue({ data: sessionData, status: "authenticated" });
        setup();
        expect(screen.queryByRole("link", { name: /log in/i })).not.toBeInTheDocument();
      });

      it("calls signOut with callbackUrl '/' when Log out is clicked", async () => {
        mockUseSession.mockReturnValue({ data: sessionData, status: "authenticated" });
        const { user } = setup();
        await user.click(screen.getByRole("button", { name: /log out/i }));
        expect(mockSignOut).toHaveBeenCalledWith({ callbackUrl: "/" });
      });

      it("calls signOut exactly once per click", async () => {
        mockUseSession.mockReturnValue({ data: sessionData, status: "authenticated" });
        const { user } = setup();
        await user.click(screen.getByRole("button", { name: /log out/i }));
        expect(mockSignOut).toHaveBeenCalledTimes(1);
      });
    }

    describe("email/password session", () => {
      itBehavesLikeLogout({
        user: { email: "user@example.com", name: "Test User" },
      });
    });

    describe("Google OAuth session", () => {
      itBehavesLikeLogout({
        user: { email: "google@example.com", name: "Google User" },
      });
    });

    describe("Microsoft OAuth session", () => {
      itBehavesLikeLogout({
        user: { email: "ms@example.com", name: "Microsoft User" },
      });
    });
  });

  // -------------------------------------------------------------------------
  // BUG-001: streak tooltip must be reachable on hover-less (touch) devices.
  // -------------------------------------------------------------------------

  describe("streak tooltip — touch device (hover: none)", () => {
    const originalFetch = globalThis.fetch;
    const originalMatchMedia = window.matchMedia;

    beforeEach(() => {
      installMatchMedia(false);
      mockUseSession.mockReturnValue({
        data: {
          user: { email: "user@example.com", name: "Test User" },
          accessToken: "tok",
        },
        status: "authenticated",
      });
      globalThis.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          current_streak: 5,
          practiced_today: true,
          week_practiced: [true, true, true, true, true, false, false],
          fl_score: 120,
          rank: 7,
        }),
      }) as unknown as typeof fetch;
    });

    afterEach(() => {
      globalThis.fetch = originalFetch;
      Object.defineProperty(window, "matchMedia", {
        writable: true,
        configurable: true,
        value: originalMatchMedia,
      });
    });

    it("renders the streak badge as a button with aria-expanded", async () => {
      const { user } = setup();
      const badge = await screen.findByTestId("streak-badge");
      expect(badge.tagName).toBe("BUTTON");
      expect(badge).toHaveAttribute("aria-expanded", "false");
      // Tooltip starts hidden.
      expect(screen.queryByText(/this week/i)).not.toBeInTheDocument();
      // Suppress unused warning when badge is captured.
      void user;
    });

    it("opens the tooltip on tap and shows weekday content", async () => {
      const { user } = setup();
      const badge = await screen.findByTestId("streak-badge");
      await user.click(badge);
      await waitFor(() => {
        expect(screen.getByText(/this week/i)).toBeInTheDocument();
      });
      expect(badge).toHaveAttribute("aria-expanded", "true");
    });

    it("closes the tooltip when tapping outside", async () => {
      const { user } = setup();
      const badge = await screen.findByTestId("streak-badge");
      await user.click(badge);
      await waitFor(() => {
        expect(screen.getByText(/this week/i)).toBeInTheDocument();
      });
      // Dispatch a pointerdown on document.body, simulating a tap outside.
      await act(async () => {
        document.body.dispatchEvent(
          new PointerEvent("pointerdown", { bubbles: true })
        );
      });
      await waitFor(() => {
        expect(screen.queryByText(/this week/i)).not.toBeInTheDocument();
      });
    });
  });

  describe("streak tooltip — hover-capable device (hover: hover)", () => {
    const originalFetch = globalThis.fetch;
    const originalMatchMedia = window.matchMedia;

    beforeEach(() => {
      installMatchMedia(true);
      mockUseSession.mockReturnValue({
        data: {
          user: { email: "user@example.com", name: "Test User" },
          accessToken: "tok",
        },
        status: "authenticated",
      });
      globalThis.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          current_streak: 3,
          practiced_today: false,
          week_practiced: [true, true, false, false, false, false, false],
          fl_score: 50,
          rank: 99,
        }),
      }) as unknown as typeof fetch;
    });

    afterEach(() => {
      globalThis.fetch = originalFetch;
      Object.defineProperty(window, "matchMedia", {
        writable: true,
        configurable: true,
        value: originalMatchMedia,
      });
    });

    it("renders the streak badge as a non-button div (hover-only behavior)", async () => {
      setup();
      const badge = await screen.findByTestId("streak-badge");
      expect(badge.tagName).toBe("DIV");
      expect(badge).not.toHaveAttribute("aria-expanded");
    });

    it("opens the tooltip on hover and closes on hover-out", async () => {
      const { user } = setup();
      const badge = await screen.findByTestId("streak-badge");
      const wrapper = badge.parentElement as HTMLElement;
      expect(wrapper).not.toBeNull();
      expect(screen.queryByText(/this week/i)).not.toBeInTheDocument();
      await user.hover(wrapper);
      await waitFor(() => {
        expect(screen.getByText(/this week/i)).toBeInTheDocument();
      });
      await user.unhover(wrapper);
      await waitFor(() => {
        expect(screen.queryByText(/this week/i)).not.toBeInTheDocument();
      });
    });
  });
});
