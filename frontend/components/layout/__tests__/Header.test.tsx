import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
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
      const link = screen.getByRole("link", { name: /sign up free/i });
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
});
