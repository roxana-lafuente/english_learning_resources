import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SignupPage from "../page";

// ---------------------------------------------------------------------------
// Hoisted mock values
// ---------------------------------------------------------------------------

const mockSignIn = vi.hoisted(() => vi.fn());
const mockPush = vi.hoisted(() => vi.fn());
const mockSignInWithGoogle = vi.hoisted(() => vi.fn());
const mockSignInWithMicrosoft = vi.hoisted(() => vi.fn());

vi.mock("next-auth/react", () => ({ signIn: mockSignIn }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: () => ({ get: () => null }),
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
  render(<SignupPage />);
  return { user };
}

/** Fill only the fields provided; omitting a field leaves it empty. */
async function fillForm(
  user: ReturnType<typeof userEvent.setup>,
  opts: { name?: string; email?: string; password?: string; confirm?: string }
) {
  if (opts.name !== undefined)
    await user.type(screen.getByLabelText(/^name$/i), opts.name);
  if (opts.email !== undefined)
    await user.type(screen.getByLabelText(/^email$/i), opts.email);
  if (opts.password !== undefined)
    await user.type(screen.getByLabelText(/^password$/i), opts.password);
  if (opts.confirm !== undefined)
    await user.type(screen.getByLabelText(/confirm password/i), opts.confirm);
}

/** Convenience: fill every field and click submit. */
async function submitForm(
  user: ReturnType<typeof userEvent.setup>,
  opts: { name?: string; email?: string; password?: string; confirm?: string }
) {
  await fillForm(user, opts);
  await user.click(screen.getByRole("button", { name: /create account/i }));
}

// ---------------------------------------------------------------------------
// Fetch mock helpers
// ---------------------------------------------------------------------------

function mockRegisterResponse(status: number, body: object) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValueOnce({
      ok: status >= 200 && status < 300,
      status,
      json: () => Promise.resolve(body),
    })
  );
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("SignupPage", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  // -------------------------------------------------------------------------
  // Layout
  // -------------------------------------------------------------------------

  describe("layout", () => {
    it("renders the page heading", () => {
      setup();
      expect(
        screen.getByRole("heading", { name: /create your account/i })
      ).toBeInTheDocument();
    });

    it("renders name, email, password, and confirm password fields", () => {
      setup();
      expect(screen.getByLabelText(/^name$/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
    });

    it("renders the Create account button", () => {
      setup();
      expect(
        screen.getByRole("button", { name: /create account/i })
      ).toBeInTheDocument();
    });

    it("renders Google and Microsoft OAuth buttons", () => {
      setup();
      expect(
        screen.getByRole("button", { name: /continue with google/i })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /continue with microsoft/i })
      ).toBeInTheDocument();
    });

    it("renders a link to the login page", () => {
      setup();
      expect(screen.getByRole("link", { name: /log in/i })).toHaveAttribute(
        "href",
        "/login"
      );
    });

    // These attributes are the mechanism that makes browser-level validation
    // work; the E2E tests cover the actual browser behaviour.
    it("email field has type=email so browsers reject non-email values", () => {
      setup();
      expect(screen.getByLabelText(/^email$/i)).toHaveAttribute("type", "email");
    });

    it("password field is required so browsers reject empty submissions", () => {
      setup();
      expect(screen.getByLabelText(/^password$/i)).toHaveAttribute("required");
    });
  });

  // -------------------------------------------------------------------------
  // Email / password form
  // -------------------------------------------------------------------------

  describe("email/password form", () => {
    it("mismatched passwords show an error without calling the API", async () => {
      vi.stubGlobal("fetch", vi.fn());
      const { user } = setup();
      await submitForm(user, {
        name: "Test",
        email: "test@example.com",
        password: "password123",
        confirm: "different456",
      });

      await waitFor(() =>
        expect(screen.getByRole("alert")).toHaveTextContent(/do not match/i)
      );
      expect(vi.mocked(fetch)).not.toHaveBeenCalled();
    });

    it("duplicate email shows an error", async () => {
      mockRegisterResponse(409, { detail: "Email already registered" });
      const { user } = setup();
      await submitForm(user, {
        name: "Test",
        email: "taken@example.com",
        password: "password123",
        confirm: "password123",
      });

      await waitFor(() =>
        expect(screen.getByRole("alert")).toHaveTextContent(/already exists/i)
      );
    });

    it("weak password is rejected by the API and shows an error", async () => {
      mockRegisterResponse(422, {
        detail: "Password must be at least 8 characters.",
      });
      const { user } = setup();
      await submitForm(user, {
        name: "Test",
        email: "test@example.com",
        password: "abc",
        confirm: "abc",
      });

      await waitFor(() =>
        expect(screen.getByRole("alert")).toBeInTheDocument()
      );
    });

    it("successful signup signs in automatically and redirects to /onboarding", async () => {
      mockRegisterResponse(201, {
        access_token: "tok",
        user: { id: "1", email: "new@example.com", subscription_status: "free" },
      });
      mockSignIn.mockResolvedValueOnce({ error: null, ok: true });
      const { user } = setup();
      await submitForm(user, {
        name: "New User",
        email: "new@example.com",
        password: "password123",
        confirm: "password123",
      });

      await waitFor(() => {
        expect(mockSignIn).toHaveBeenCalledWith("credentials", {
          email: "new@example.com",
          password: "password123",
          redirect: false,
        });
        expect(mockPush).toHaveBeenCalledWith("/onboarding");
      });
    });

    it("submit button is disabled while the request is in flight", async () => {
      // Never resolves — simulates a slow network request.
      vi.stubGlobal("fetch", vi.fn().mockReturnValueOnce(new Promise(() => {})));
      const { user } = setup();
      await fillForm(user, {
        name: "Test",
        email: "test@example.com",
        password: "password123",
        confirm: "password123",
      });

      // Don't await — inspect in-flight state.
      user.click(screen.getByRole("button", { name: /create account/i }));

      await waitFor(() =>
        expect(
          screen.getByRole("button", { name: /creating account/i })
        ).toBeDisabled()
      );
    });
  });

  // -------------------------------------------------------------------------
  // OAuth buttons
  // -------------------------------------------------------------------------

  describe("OAuth buttons", () => {
    it("Google button calls signInWithGoogle", async () => {
      const { user } = setup();
      await user.click(
        screen.getByRole("button", { name: /continue with google/i })
      );
      await waitFor(() => {
        expect(mockSignInWithGoogle).toHaveBeenCalled();
      });
    });

    it("Microsoft button calls signInWithMicrosoft", async () => {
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
