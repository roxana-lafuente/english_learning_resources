import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-auth/react", () => {
  const stableSession = { accessToken: "test-token", user: { name: "Test User" } };
  return {
    useSession: () => ({ data: stableSession, status: "authenticated" }),
  };
});

// Pretend the user is on /es/progress so the LanguageProvider picks up
// "es" as the active locale and useT() returns the Spanish translation table.
vi.mock("next/navigation", () => {
  const stableRouter = { replace: vi.fn(), push: vi.fn() };
  return {
    useRouter: () => stableRouter,
    usePathname: () => "/es/progress",
  };
});

vi.mock("@/components/layout/Header", () => ({ default: () => null }));

import ProgressPage from "../page";
import { LanguageProvider } from "@/lib/i18n";

function renderInSpanish() {
  return render(
    <LanguageProvider>
      <ProgressPage />
    </LanguageProvider>,
  );
}

function makeProgressData() {
  return {
    skills: [
      { skill: "grammar", correct: 0, total: 0, accuracy: null },
      { skill: "listening", correct: 0, total: 0, accuracy: null },
      { skill: "speaking", correct: 0, total: 0, accuracy: null },
      { skill: "reading", correct: 0, total: 0, accuracy: null },
      { skill: "writing", correct: 0, total: 0, accuracy: null },
    ],
    streak: {
      current_streak: 3,
      practiced_today: false,
      week_practiced: [true, true, true, false, false, false, false],
    },
    leaderboard: { all_time_rank: 4, weekly_rank: 2 },
  };
}

beforeEach(() => {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => makeProgressData(),
  } as Response);
});

describe("ProgressPage (Spanish locale)", () => {
  it("renders the Spanish page title", async () => {
    renderInSpanish();
    expect(
      await screen.findByRole("heading", { name: "Progreso" }),
    ).toBeInTheDocument();
  });

  it("renders Spanish section headings", async () => {
    renderInSpanish();
    expect(await screen.findByText("Habilidades")).toBeInTheDocument();
    expect(screen.getByText("Racha")).toBeInTheDocument();
    expect(screen.getByText("Clasificación")).toBeInTheDocument();
  });

  it("renders Spanish skill labels", async () => {
    renderInSpanish();
    expect(await screen.findByText("Gramática")).toBeInTheDocument();
    expect(screen.getByText("Comprensión auditiva")).toBeInTheDocument();
    expect(screen.getByText("Expresión oral")).toBeInTheDocument();
    expect(screen.getByText("Comprensión lectora")).toBeInTheDocument();
    expect(screen.getByText("Expresión escrita")).toBeInTheDocument();
  });

  it("renders the Spanish empty-state label for skills with no data", async () => {
    renderInSpanish();
    const labels = await screen.findAllByText("Sin ejercicios aún");
    expect(labels.length).toBeGreaterThan(0);
  });

  it("renders Spanish leaderboard tab labels and ordinal ranks", async () => {
    renderInSpanish();
    expect(await screen.findByText("Todo el tiempo")).toBeInTheDocument();
    expect(screen.getByText("Esta semana")).toBeInTheDocument();
    expect(screen.getByText("4.º")).toBeInTheDocument();
    expect(screen.getByText("2.º")).toBeInTheDocument();
  });

  it("renders Spanish streak copy with practice-today nudge", async () => {
    renderInSpanish();
    expect(await screen.findByText(/d[ií]as de racha/i)).toBeInTheDocument();
    expect(screen.getByText(/¡practica hoy!/i)).toBeInTheDocument();
  });

  it("renders the Spanish error message when the API fails", async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: false } as Response);
    renderInSpanish();
    expect(
      await screen.findByText(/no se pudo cargar el progreso/i),
    ).toBeInTheDocument();
  });
});
