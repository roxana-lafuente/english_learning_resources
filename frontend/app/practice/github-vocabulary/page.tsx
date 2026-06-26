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

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "Practice", item: "https://www.lingua-e.com/practice" },
    {
      "@type": "ListItem",
      position: 3,
      name: "GitHub Vocabulary Practice",
      item: "https://www.lingua-e.com/practice/github-vocabulary",
    },
  ],
};

const learningResourceSchema = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  name: "GitHub Vocabulary Practice",
  description:
    "Learn the English vocabulary of GitHub: commits, pull requests, reviews, and more.",
  url: "https://www.lingua-e.com/practice/github-vocabulary",
  inLanguage: ["en", "es"],
  educationalLevel: "A1, A2",
  teaches: [
    "GitHub vocabulary in English",
    "Pull request terminology",
    "Version control English: fork, branch, commit, merge conflict",
    "Code review vocabulary on GitHub",
  ],
  provider: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://www.lingua-e.com",
  },
  isAccessibleForFree: true,
};

export default function GithubVocabPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(learningResourceSchema) }}
      />
      <GithubVocabContent />
    </>
  );
}
