import type { Metadata } from "next";
import { headers } from "next/headers";
import LevelTestContent from "./LevelTestContent";

const META = {
  en: {
    title: "English Level Test for Developers",
    description:
      "Find out your English level in 10 questions. Built for software developers who use English at work: standups, code reviews, technical discussions.",
  },
  es: {
    title: "Test de nivel de inglés para desarrolladores",
    description:
      "Descubre tu nivel de inglés en 10 preguntas. Diseñado para desarrolladores de software que usan inglés en el trabajo: standups, revisiones de código y conversaciones técnicas.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const locale = headersList.get("x-locale") ?? "en";
  const m = META[locale as "en" | "es"] ?? META.en;
  return {
    title: m.title,
    description: m.description,
    openGraph: {
      title: m.title,
      description: m.description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
  };
}

export default function LevelTestPage() {
  return <LevelTestContent />;
}
