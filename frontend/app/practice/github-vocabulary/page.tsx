import type { Metadata } from "next";
import { headers } from "next/headers";
import GithubVocabContent from "./GithubVocabContent";

const META = {
  en: {
    title: "GitHub Vocabulary Practice",
    description:
      "Learn the English vocabulary of GitHub: commits, pull requests, reviews, and more.",
  },
  es: {
    title: "Práctica de vocabulario de GitHub",
    description:
      "Aprende el vocabulario en inglés de GitHub: commits, pull requests, revisiones de código y más.",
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

export default function GithubVocabPage() {
  return <GithubVocabContent />;
}
