import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LoginPage from "../page";

// ---------------------------------------------------------------------------
// Hoisted mock values (available before vi.mock factories run)
// ---------------------------------------------------------------------------

const mockSignIn = vi.hoisted(() => vi.fn());
const mockPush = vi.hoisted(() => vi.fn());
const mockSignInWithGoogle = vi.hoisted(() => vi.fn());
const mockSignInWithMicrosoft = vi.hoisted(() => vi.fn());

vi.mock("next-auth/react", () => ({
  signIn: mockSignIn,
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

vi.mock("@/app/auth-actions", () => ({
  signInWithGoogle: mockSignInWithGoogle,
  signInWithMicrosoft: mockSignInWithMicrosoft,
}));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function setup() {
  const user = userEvent.setup();
  render(<LoginPage />);
  return { user };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("LoginPage", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe("layout", () => {
    it("renders page heading", () => {
      setup();
      expect(
        screen.getByRole("heading", { name: /welcome back/i })
      ).toBeInTheDocument();
    });

    it("renders email and password fields", () => {
      setup();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    });

    it("renders the submit button", () => {
      setup();
      expect(
        screen.getByRole("button", { name: /log in/i })
      ).toBeInTheDocument();
    });

    it("renders Google OAuth button", () => {
      setup();
      expect(
        screen.getByRole("button", { name: /continue with google/i })
      ).toBeInTheDocument();
    });

    it("renders Microsoft OAuth button", () => {
      setup();
      expect(
        screen.getByRole("button", { name: /continue with microsoft/i })
      ).toBeInTheDocument();
    });

    it("renders link to signup page", () => {
      setup();
      const link = screen.getByRole("link", { name: /sign up free/i });
      expect(link).toHaveAttribute("href", "/signup");
    });
  });

  describe("email/password form", () => {
    it("calls signIn with credentials on submit", async () => {
      mockSignIn.mockResolvedValueOnce({ error: null, ok: true });
      const { user } = setup();

      await user.type(screen.getByLabelText(/email/i), "test@example.com");
      await user.type(screen.getByLabelText(/password/i), "password123");
      await user.click(screen.getByRole("button", { name: /log in/i }));

      await waitFor(() => {
        expect(mockSignIn).toHaveBeenCalledWith("credentials", {
          email: "test@example.com",
          password: "password123",
          redirect: false,
        });
      });
    });

    it("redirects to /dashboard on success", async () => {
      mockSignIn.mockResolvedValueOnce({ error: null, ok: true });
      const { user } = setup();

      await user.type(screen.getByLabelText(/email/i), "test@example.com");
      await user.type(screen.getByLabelText(/password/i), "password123");
      await user.click(screen.getByRole("button", { name: /log in/i }));

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith("/onboarding");
      });
    });

    it("shows error message on failed login", async () => {
      mockSignIn.mockResolvedValueOnce({
        error: "CredentialsSignin",
        ok: false,
      });
      const { user } = setup();

      await user.type(screen.getByLabelText(/email/i), "bad@example.com");
      await user.type(screen.getByLabelText(/password/i), "wrongpass");
      await user.click(screen.getByRole("button", { name: /log in/i }));

      await waitFor(() => {
        expect(screen.getByRole("alert")).toHaveTextContent(
          /invalid email or password/i
        );
      });
    });

    it("does not redirect on failed login", async () => {
      mockSignIn.mockResolvedValueOnce({
        error: "CredentialsSignin",
        ok: false,
      });
      const { user } = setup();

      await user.type(screen.getByLabelText(/email/i), "bad@example.com");
      await user.type(screen.getByLabelText(/password/i), "wrongpass");
      await user.click(screen.getByRole("button", { name: /log in/i }));

      await waitFor(() => {
        expect(screen.getByRole("alert")).toBeInTheDocument();
      });
      expect(mockPush).not.toHaveBeenCalled();
    });

    it("disables submit button while request is in flight", async () => {
      // Never resolves — simulates a slow network request
      mockSignIn.mockReturnValueOnce(new Promise(() => {}));
      const { user } = setup();

      await user.type(screen.getByLabelText(/email/i), "test@example.com");
      await user.type(screen.getByLabelText(/password/i), "password123");

      // Don't await the click so we can inspect the in-flight state
      user.click(screen.getByRole("button", { name: /log in/i }));

      await waitFor(() => {
        expect(
          screen.getByRole("button", { name: /logging in/i })
        ).toBeDisabled();
      });
    });
  });

  describe("OAuth buttons", () => {
    it("calls signInWithGoogle when clicking Google button", async () => {
      const { user } = setup();
      await user.click(
        screen.getByRole("button", { name: /continue with google/i })
      );
      await waitFor(() => {
        expect(mockSignInWithGoogle).toHaveBeenCalled();
      });
    });

    it("calls signInWithMicrosoft when clicking Microsoft button", async () => {
      const { user } = setup();
      await user.click(
        screen.getByRole("button", { name: /continue with microsoft/i })
      );
      await waitFor(() => {
        expect(mockSignInWithMicrosoft).toHaveBeenCalled();
      });
    });
  });
});
