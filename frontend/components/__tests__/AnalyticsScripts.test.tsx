import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AnalyticsScripts from "../AnalyticsScripts";

const mockUseCookieConsent = vi.hoisted(() => vi.fn());

vi.mock("@/lib/cookie-consent", () => ({
  useCookieConsent: mockUseCookieConsent,
}));

vi.mock("next/script", () => ({
  default: ({ id, src }: { id?: string; src?: string }) => (
    <div data-testid="script" data-id={id} data-src={src} />
  ),
}));

describe("AnalyticsScripts", () => {
  it("renders no scripts in non-production environment", () => {
    // NODE_ENV is 'test' by default in Vitest
    mockUseCookieConsent.mockReturnValue({
      consent: { version: 1, essential: true, analytics: true },
    });
    const { container } = render(<AnalyticsScripts />);
    expect(container.firstChild).toBeNull();
  });

  it("renders no scripts when consent is null (not yet decided)", () => {
    vi.stubEnv("NODE_ENV", "production");
    mockUseCookieConsent.mockReturnValue({ consent: null });
    const { container } = render(<AnalyticsScripts />);
    expect(container.firstChild).toBeNull();
    vi.unstubAllEnvs();
  });

  it("renders no scripts when analytics consent is rejected", () => {
    vi.stubEnv("NODE_ENV", "production");
    mockUseCookieConsent.mockReturnValue({
      consent: { version: 1, essential: true, analytics: false },
    });
    const { container } = render(<AnalyticsScripts />);
    expect(container.firstChild).toBeNull();
    vi.unstubAllEnvs();
  });

  it("renders GA and Clarity scripts when analytics consent is accepted in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    mockUseCookieConsent.mockReturnValue({
      consent: { version: 1, essential: true, analytics: true },
    });
    const { getAllByTestId } = render(<AnalyticsScripts />);
    const scripts = getAllByTestId("script");
    expect(scripts.length).toBe(3);
    expect(scripts.some((s) => s.dataset.id === "google-analytics")).toBe(true);
    expect(scripts.some((s) => s.dataset.id === "microsoft-clarity")).toBe(true);
    vi.unstubAllEnvs();
  });
});
