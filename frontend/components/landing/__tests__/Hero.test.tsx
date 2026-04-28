import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useEffect } from "react";
import { LanguageProvider, useLang, type Lang } from "@/lib/i18n";
import Hero from "../Hero";
import HeroStats from "../HeroStats";

vi.mock("next/navigation", () => {
  const stableRouter = { push: vi.fn(), replace: vi.fn() };
  return {
    useRouter: () => stableRouter,
    usePathname: () => "/",
  };
});

// Renders Hero inside LanguageProvider, optionally forcing a specific lang
// via an inner component that calls setLang on mount.
function renderHero(lang?: Lang) {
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
        <Hero />
      </LangSetter>
    </LanguageProvider>
  );
}

function mockStats(stats: { exercise_count: number; topic_count: number }) {
  vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
    ok: true,
    json: async () => stats,
  } as Response);
}

beforeEach(() => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue({
    ok: true,
    json: async () => ({ exercise_count: 0, topic_count: 0 }),
  } as Response);
});

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe("Hero — headlines and copy", () => {
  it("renders the first headline", () => {
    renderHero();
    expect(screen.getByText(/you know how to/i)).toBeInTheDocument();
  });

  it("renders the Start FREE Trial CTA linking to /signup", () => {
    renderHero();
    expect(screen.getByRole("link", { name: /start free trial/i })).toHaveAttribute("href", "/signup");
  });

  it("renders the secondary CTA linking to #how-it-works", () => {
    renderHero();
    expect(screen.getByRole("link", { name: /see how it works/i })).toHaveAttribute("href", "#how-it-works");
  });

  it("renders the no credit card disclaimer", () => {
    renderHero();
    expect(screen.getByText(/no credit card required/i)).toBeInTheDocument();
  });
});

describe("HeroStats — exercise count stat", () => {
  it("shows the fallback value when the API returns zero exercises", async () => {
    mockStats({ exercise_count: 0, topic_count: 0 });
    render(<LanguageProvider><HeroStats /></LanguageProvider>);
    // 0 is falsy so the component keeps the i18n fallback
    await waitFor(() => {
      expect(screen.getByText("10,000+")).toBeInTheDocument();
    });
  });

  it("shows the live count when the API returns exercises", async () => {
    mockStats({ exercise_count: 177, topic_count: 0 });
    render(<LanguageProvider><HeroStats /></LanguageProvider>);
    await waitFor(() => {
      expect(screen.getByText("177+")).toBeInTheDocument();
    });
  });

  it("increments by 1 when a new exercise is added", async () => {
    mockStats({ exercise_count: 177, topic_count: 0 });
    render(<LanguageProvider><HeroStats /></LanguageProvider>);
    await waitFor(() => expect(screen.getByText("177+")).toBeInTheDocument());

    mockStats({ exercise_count: 178, topic_count: 0 });
    render(<LanguageProvider><HeroStats /></LanguageProvider>);
    await waitFor(() => expect(screen.getByText("178+")).toBeInTheDocument());
  });
});

describe("HeroStats — topic count stat", () => {
  it("shows the fallback value when the API returns zero topics", async () => {
    mockStats({ exercise_count: 0, topic_count: 0 });
    render(<LanguageProvider><HeroStats /></LanguageProvider>);
    await waitFor(() => {
      expect(screen.getByText("13+ topics")).toBeInTheDocument();
    });
  });

  it("shows the live count when the API returns topics", async () => {
    mockStats({ exercise_count: 0, topic_count: 19 });
    render(<LanguageProvider><HeroStats /></LanguageProvider>);
    await waitFor(() => {
      expect(screen.getByText("19+ topics")).toBeInTheDocument();
    });
  });

  it("increments by 1 when a new topic is added", async () => {
    mockStats({ exercise_count: 0, topic_count: 19 });
    render(<LanguageProvider><HeroStats /></LanguageProvider>);
    await waitFor(() => expect(screen.getByText("19+ topics")).toBeInTheDocument());

    mockStats({ exercise_count: 0, topic_count: 20 });
    render(<LanguageProvider><HeroStats /></LanguageProvider>);
    await waitFor(() => expect(screen.getByText("20+ topics")).toBeInTheDocument());
  });
});

describe("Hero — language", () => {
  it("renders in English by default", () => {
    renderHero();
    expect(screen.getByText(/start free trial/i)).toBeInTheDocument();
  });

  it("renders in Spanish when lang is set to es", async () => {
    renderHero("es");
    await waitFor(() => {
      expect(screen.getByText(/empezar prueba gratis/i)).toBeInTheDocument();
    });
  });

  it("renders in English when lang is set to en", async () => {
    renderHero("en");
    await waitFor(() => {
      expect(screen.getByText(/start free trial/i)).toBeInTheDocument();
    });
  });
});
