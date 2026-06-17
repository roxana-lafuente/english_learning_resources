import BlogContent from "./BlogContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "English for Developers Blog",
    description:
      "Guides, vocabulary, and grammar resources for software developers learning English: CEFR levels, Scrum vocabulary, verb tenses, phrasal verbs, idioms, and more.",
  },
  es: {
    title: "Blog de inglés para desarrolladores",
    description:
      "Guías, vocabulario y recursos de gramática para desarrolladores de software que aprenden inglés: niveles CEFR, vocabulario de Scrum, tiempos verbales, phrasal verbs, expresiones y más.",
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

export default function BlogPage() {
  return <BlogContent />;
}
