import { render, screen, waitFor } from "@testing-library/react";
import { useEffect } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider, useLang, type Lang } from "@/lib/i18n";
import A1TopicContent from "../A1TopicContent";

vi.mock("next/navigation", () => {
  const stableRouter = { push: vi.fn(), replace: vi.fn() };
  return {
    useRouter: () => stableRouter,
    usePathname: () => "/a1/greetings",
  };
});

function renderContent(lang?: Lang) {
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
        <A1TopicContent
          topicSlug="greetings"
          topicTitle="Greetings"
          lessons={[
            {
              slug: "lesson-1",
              title: "Lesson 1",
              difficulty_level: 1,
              exercise_count: 5,
            },
          ]}
        />
      </LangSetter>
    </LanguageProvider>
  );
}

afterEach(() => {
  localStorage.clear();
});

describe("A1TopicContent — back link localization", () => {
  it("renders 'Back to topics' in English by default", () => {
    renderContent();
    expect(screen.getByText("Back to topics")).toBeInTheDocument();
  });

  it("renders 'Volver a los temas' when locale is Spanish", async () => {
    renderContent("es");
    await waitFor(() => {
      expect(screen.getByText("Volver a los temas")).toBeInTheDocument();
    });
  });
});
