import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import OnboardingPage from "../page";

// ---------------------------------------------------------------------------
// Hoisted mocks
// ---------------------------------------------------------------------------

const mockPush = vi.hoisted(() => vi.fn());
const mockReplace = vi.hoisted(() => vi.fn());
// Stable reference so the useEffect dep on `router` never changes between renders
const mockRouter = vi.hoisted(() => ({ push: mockPush, replace: mockReplace }));
const mockUseSession = vi.hoisted(() => vi.fn());
const mockLevelTestContent = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({
  useRouter: () => mockRouter,
}));

vi.mock("next-auth/react", () => ({
  useSession: mockUseSession,
}));

vi.mock(
  "@/app/english-for-developers-level-test/LevelTestContent",
  () => ({ default: mockLevelTestContent })
);

vi.mock("@/components/IconBadge", () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function setSession(opts: {
  status: "authenticated" | "unauthenticated" | "loading";
  name?: string;
}) {
  mockUseSession.mockReturnValue({
    status: opts.status,
    data:
      opts.status === "authenticated"
        ? { accessToken: "tok", user: { name: opts.name ?? "Alice Smith" } }
        : null,
  });
}

/**
 * Route fetch calls by URL so that strict-mode double-invocations of the
 * useEffect (which calls /auth/me) don't accidentally consume the /users/me
 * mock slot.
 */
function mockFetch({
  level,
  patchOk = true,
}: {
  level: string | null;
  patchOk?: boolean;
}) {
  global.fetch = vi.fn().mockImplementation((url: string) => {
    if (url.includes("/auth/me")) {
      return Promise.resolve({
        ok: true,
        json: async () => ({ level }),
      } as Response);
    }
    if (url.includes("/users/me")) {
      return Promise.resolve({ ok: patchOk, json: async () => ({}) } as Response);
    }
    return Promise.resolve({ ok: false, json: async () => ({}) } as Response);
  });
}

// ---------------------------------------------------------------------------
// Setup
// ---------------------------------------------------------------------------

beforeEach(() => {
  mockPush.mockClear();
  mockReplace.mockClear();
  mockLevelTestContent.mockClear();
  mockLevelTestContent.mockReturnValue(null);
});

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("OnboardingPage — unauthenticated", () => {
  it("redirects to /login when not logged in", async () => {
    setSession({ status: "unauthenticated" });
    render(<OnboardingPage />);
    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith("/login"));
  });
});

describe("OnboardingPage — user already has a level", () => {
  it("redirects to /learn without showing the choose screen", async () => {
    setSession({ status: "authenticated" });
    mockFetch({ level: "A1" });
    render(<OnboardingPage />);

    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith("/learn"));
    expect(screen.queryByText(/start from scratch/i)).not.toBeInTheDocument();
  });
});

describe("OnboardingPage — new user (level is null)", () => {
  it("shows the welcome screen with the user's first name", async () => {
    setSession({ status: "authenticated", name: "Carlos Mendez" });
    mockFetch({ level: null });
    render(<OnboardingPage />);

    await screen.findByText(/welcome, carlos/i);
  });

  it("shows both onboarding choices", async () => {
    setSession({ status: "authenticated" });
    mockFetch({ level: null });
    render(<OnboardingPage />);

    expect(await screen.findByText(/start from scratch/i)).toBeInTheDocument();
    expect(await screen.findByText(/i already know some english/i)).toBeInTheDocument();
  });

  it("does not redirect to /learn", async () => {
    setSession({ status: "authenticated" });
    mockFetch({ level: null });
    render(<OnboardingPage />);

    await screen.findByText(/start from scratch/i);
    expect(mockReplace).not.toHaveBeenCalledWith("/learn");
  });
});

describe("OnboardingPage — Start from scratch", () => {
  it("calls PATCH /users/me with level A1 and redirects to /learn", async () => {
    setSession({ status: "authenticated" });
    mockFetch({ level: null, patchOk: true });
    const user = userEvent.setup();
    render(<OnboardingPage />);

    await user.click(await screen.findByText(/start from scratch/i));

    await waitFor(() => {
      const calls = (global.fetch as ReturnType<typeof vi.fn>).mock.calls;
      const patch = calls.find((c: unknown[]) =>
        String(c[0]).includes("/users/me")
      );
      expect(patch).toBeDefined();
      expect(JSON.parse(patch![1].body)).toEqual({ level: "A1" });
    });

    await waitFor(() => expect(mockPush).toHaveBeenCalledWith("/learn"));
  });

  it("shows an error and stays on the page when the PATCH fails", async () => {
    setSession({ status: "authenticated" });
    mockFetch({ level: null, patchOk: false });
    const user = userEvent.setup();
    render(<OnboardingPage />);

    await user.click(await screen.findByText(/start from scratch/i));

    await screen.findByText(/something went wrong/i);
    expect(mockPush).not.toHaveBeenCalledWith("/learn");
  });
});

describe("OnboardingPage — I already know some English (level test)", () => {
  it("renders the level test when the button is clicked", async () => {
    setSession({ status: "authenticated" });
    mockFetch({ level: null });
    mockLevelTestContent.mockReturnValue(<div data-testid="level-test" />);
    const user = userEvent.setup();
    render(<OnboardingPage />);

    // Wait for choose screen, then click the "I know English" button by role
    await screen.findByText(/i already know some english/i);
    await user.click(screen.getByRole("button", { name: /i already know some english/i }));

    expect(await screen.findByTestId("level-test")).toBeInTheDocument();
    expect(screen.queryByText(/start from scratch/i)).not.toBeInTheDocument();
  });

  it("passes skipIntro=true and an onComplete callback to the level test", async () => {
    setSession({ status: "authenticated" });
    mockFetch({ level: null });
    mockLevelTestContent.mockReturnValue(<div data-testid="level-test" />);
    const user = userEvent.setup();
    render(<OnboardingPage />);

    await screen.findByText(/i already know some english/i);
    await user.click(screen.getByRole("button", { name: /i already know some english/i }));

    await screen.findByTestId("level-test");
    expect(mockLevelTestContent).toHaveBeenCalledWith(
      expect.objectContaining({ skipIntro: true, onComplete: expect.any(Function) }),
      undefined
    );
  });

  it("redirects to /learn when the level test completes", async () => {
    setSession({ status: "authenticated" });
    mockFetch({ level: null });

    // Simulate LevelTestContent calling onComplete when rendered
    mockLevelTestContent.mockImplementation(
      ({ onComplete }: { onComplete: (level: string) => void }) => {
        onComplete("B1");
        return null;
      }
    );

    const user = userEvent.setup();
    render(<OnboardingPage />);

    await screen.findByText(/i already know some english/i);
    await user.click(screen.getByRole("button", { name: /i already know some english/i }));

    await waitFor(() => expect(mockPush).toHaveBeenCalledWith("/learn"));
  });
});
