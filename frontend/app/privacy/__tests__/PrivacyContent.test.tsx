import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn() }),
  usePathname: () => "/privacy",
}));

vi.mock("@/components/layout/Header", () => ({ default: () => null }));
vi.mock("@/components/layout/Footer", () => ({ default: () => null }));

import PrivacyContent from "../PrivacyContent";
import { LanguageProvider } from "@/lib/i18n";

function renderEnglish() {
  return render(
    <LanguageProvider>
      <PrivacyContent />
    </LanguageProvider>,
  );
}

describe("PrivacyContent (CHORE-001)", () => {
  it("documents anon_session_id under section 2.7", () => {
    renderEnglish();
    expect(screen.getAllByText(/anon_session_id/i).length).toBeGreaterThan(0);
    expect(
      screen.getByText(/Attribution and analytics identifiers we set/i),
    ).toBeInTheDocument();
  });

  it("documents utm_source under section 2.7", () => {
    renderEnglish();
    expect(screen.getAllByText(/utm_source/i).length).toBeGreaterThan(0);
  });

  it("describes anon_session_id as not personal data", () => {
    renderEnglish();
    expect(screen.getByText(/Not personal data/i)).toBeInTheDocument();
  });
});
