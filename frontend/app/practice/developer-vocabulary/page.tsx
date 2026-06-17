import VocabContent from "./VocabContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Developer Vocabulary Practice",
    description:
      "Learn and practise the 30 essential words developers use every day. Interactive word-ordering exercises in a dev context.",
  },
  es: {
    title: "Práctica de vocabulario para desarrolladores",
    description:
      "Aprende y practica las 30 palabras esenciales que los desarrolladores usan a diario. Ejercicios interactivos de ordenar palabras con contexto de desarrollo de software.",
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

export default function DeveloperVocabularyPage() {
  return <VocabContent />;
}
