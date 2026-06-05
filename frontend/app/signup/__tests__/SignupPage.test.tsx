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
    vi.fn()
      .mockResolvedValueOnce({
        ok: status >= 200 && status < 300,
        status,
        json: () => Promise.resolve(body),
      })
      // experiments/track fire-and-forget called on successful signup
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({}) })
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

    it("includes anon_session_id in the register payload when localStorage has the key", async () => {
      const anonId = "11111111-1111-4111-8111-111111111111";
      localStorage.setItem("lingua-e-anon-id", anonId);
      try {
        const fetchSpy = vi.fn()
          .mockResolvedValueOnce({
            ok: true,
            status: 201,
            json: () => Promise.resolve({
              access_token: "tok",
              user: { id: "1", email: "anon@example.com", subscription_status: "free" },
            }),
          })
          // experiments/track fire-and-forget
          .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({}) });
        vi.stubGlobal("fetch", fetchSpy);
        mockSignIn.mockResolvedValueOnce({ error: null, ok: true });
        const { user } = setup();
        await submitForm(user, {
          name: "Anon User",
          email: "anon@example.com",
          password: "password123",
          confirm: "password123",
        });

        await waitFor(() => expect(fetchSpy).toHaveBeenCalled());
        const body = JSON.parse(fetchSpy.mock.calls[0][1].body as string);
        expect(body.anon_session_id).toBe(anonId);
      } finally {
        localStorage.removeItem("lingua-e-anon-id");
      }
    });

    it("includes a generated anon_session_id in the register payload even when localStorage had no prior key", async () => {
      // Make sure no leftover value from a previous test is around.
      localStorage.removeItem("lingua-e-anon-id");
      const fetchSpy = vi.fn()
        .mockResolvedValueOnce({
          ok: true,
          status: 201,
          json: () => Promise.resolve({
            access_token: "tok",
            user: { id: "1", email: "noanon@example.com", subscription_status: "free" },
          }),
        })
        // experiments/track fire-and-forget
        .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({}) });
      vi.stubGlobal("fetch", fetchSpy);
      mockSignIn.mockResolvedValueOnce({ error: null, ok: true });
      const { user } = setup();
      await submitForm(user, {
        name: "No Anon",
        email: "noanon@example.com",
        password: "password123",
        confirm: "password123",
      });

      await waitFor(() => expect(fetchSpy).toHaveBeenCalled());
      const body = JSON.parse(fetchSpy.mock.calls[0][1].body as string);
      // useAnonSessionId auto-generates a UUID when localStorage has no prior key
      expect(typeof body.anon_session_id).toBe("string");
      expect(body.anon_session_id).toMatch(/^[0-9a-f-]{36}$/);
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

    it("OAuth forms include the anon_session_id from localStorage as a hidden field", async () => {
      const anonId = "22222222-2222-4222-8222-222222222222";
      localStorage.setItem("lingua-e-anon-id", anonId);
      try {
        setup();
        await waitFor(() => {
          const hiddenInputs = document.querySelectorAll<HTMLInputElement>(
            'input[name="anonSessionId"]'
          );
          expect(hiddenInputs).toHaveLength(2);
          hiddenInputs.forEach((input) => {
            expect(input.value).toBe(anonId);
          });
        });
      } finally {
        localStorage.removeItem("lingua-e-anon-id");
      }
    });

    it("OAuth forms always have a non-empty anon_session_id hidden field (auto-generated when localStorage has no prior key)", async () => {
      localStorage.removeItem("lingua-e-anon-id");
      setup();
      await waitFor(() => {
        const hiddenInputs = document.querySelectorAll<HTMLInputElement>(
          'input[name="anonSessionId"]'
        );
        expect(hiddenInputs).toHaveLength(2);
        hiddenInputs.forEach((input) => {
          // useAnonSessionId auto-generates a UUID so this is always non-empty
          expect(input.value).toMatch(/^[0-9a-f-]{36}$/);
        });
      });
    });
  });
});
