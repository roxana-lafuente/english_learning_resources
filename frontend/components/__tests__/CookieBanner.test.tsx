import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useEffect } from "react";
import { LanguageProvider, useLang, type Lang } from "@/lib/i18n";
import { CookieConsentProvider } from "@/lib/cookie-consent";
import CookieBanner from "../CookieBanner";

vi.mock("next/navigation", () => {
  const stableRouter = { push: vi.fn(), replace: vi.fn() };
  return {
    useRouter: () => stableRouter,
    usePathname: () => "/",
  };
});

function renderBanner(lang?: Lang) {
  function LangSetter({ children }: { children: React.ReactNode }) {
    const { setLang } = useLang();
    useEffect(() => {
      if (lang) setLang(lang);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps
    return <>{children}</>;
  }

  return render(
    <LanguageProvider>
      <LangSetter>
        <CookieConsentProvider>
          <CookieBanner />
        </CookieConsentProvider>
      </LangSetter>
    </LanguageProvider>
  );
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
});

describe("CookieBanner — language", () => {
  it("renders English copy by default", () => {
    renderBanner();
    expect(screen.getByRole("heading", { name: /we use cookies/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /accept all/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /reject optional/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /customize/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /privacy policy/i })).toBeInTheDocument();
  });

  it("renders Spanish copy when locale is es", async () => {
    renderBanner("es");
    await waitFor(() => {
      expect(screen.getByRole("heading", { name: /usamos cookies/i })).toBeInTheDocument();
    });
    expect(screen.getByRole("button", { name: /aceptar todas/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /rechazar opcionales/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /personalizar/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /política de privacidad/i })).toBeInTheDocument();
    // The body text should be in Spanish, not English
    expect(screen.queryByText(/we use essential cookies/i)).not.toBeInTheDocument();
  });

  it("renders Spanish copy in the detailed view when locale is es", async () => {
    const user = userEvent.setup();
    renderBanner("es");
    await waitFor(() => {
      expect(screen.getByRole("button", { name: /personalizar/i })).toBeInTheDocument();
    });
    await user.click(screen.getByRole("button", { name: /personalizar/i }));
    expect(screen.getByText(/cookies esenciales/i)).toBeInTheDocument();
    expect(screen.getByText(/cookies analíticas/i)).toBeInTheDocument();
    expect(screen.getByText(/siempre activas/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /guardar preferencias/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /atrás/i })).toBeInTheDocument();
  });

  it("uses a Spanish dialog aria-label when locale is es", async () => {
    renderBanner("es");
    await waitFor(() => {
      expect(screen.getByRole("dialog", { name: /preferencias de cookies/i })).toBeInTheDocument();
    });
  });
});

describe("CookieBanner — accept/reject behavior", () => {
  it("hides the banner and stores accept-all consent when Accept all is clicked", async () => {
    const user = userEvent.setup();
    renderBanner();
    await user.click(screen.getByRole("button", { name: /accept all/i }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: /cookie preferences/i })).not.toBeInTheDocument();
    });
    const stored = localStorage.getItem("lingua-e-cookie-consent");
    expect(stored).not.toBeNull();
    const parsed = JSON.parse(stored as string) as {
      essential: boolean;
      analytics: boolean;
    };
    expect(parsed.essential).toBe(true);
    expect(parsed.analytics).toBe(true);
  });

  it("hides the banner and stores reject-optional consent when Reject optional is clicked", async () => {
    const user = userEvent.setup();
    renderBanner();
    await user.click(screen.getByRole("button", { name: /reject optional/i }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: /cookie preferences/i })).not.toBeInTheDocument();
    });
    const stored = localStorage.getItem("lingua-e-cookie-consent");
    expect(stored).not.toBeNull();
    const parsed = JSON.parse(stored as string) as {
      essential: boolean;
      analytics: boolean;
    };
    expect(parsed.essential).toBe(true);
    expect(parsed.analytics).toBe(false);
  });

  it("preserves accept/reject behavior when locale is Spanish", async () => {
    const user = userEvent.setup();
    renderBanner("es");
    await waitFor(() => {
      expect(screen.getByRole("button", { name: /aceptar todas/i })).toBeInTheDocument();
    });
    await user.click(screen.getByRole("button", { name: /aceptar todas/i }));

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
    const stored = localStorage.getItem("lingua-e-cookie-consent");
    const parsed = JSON.parse(stored as string) as { analytics: boolean };
    expect(parsed.analytics).toBe(true);
  });
});
