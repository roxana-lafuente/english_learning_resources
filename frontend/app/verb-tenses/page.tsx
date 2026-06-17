import VerbTensesContent from "./VerbTensesContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "English Verb Tenses for Developers",
    description:
      "Understanding verb tenses is the difference between sounding fluent and sounding hesitant. These are the nine essential English tenses with real examples from standups, code reviews, and retrospectives.",
  },
  es: {
    title: "Los tiempos verbales en inglés para developers",
    description:
      "Entender los tiempos verbales es la diferencia entre sonar fluido y sonar inseguro. Estos son los nueve tiempos esenciales del inglés con ejemplos reales de standups, code reviews y retrospectivas.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = ((await headers()).get("x-locale") ?? "en") as "en" | "es";
  const m = META[locale as "en" | "es"] ?? META.en;
  const title = m.title;
  const description = m.description;
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Lingua-e`,
      description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "English Verb Tenses for Developers: Real Examples from Standups and Code Reviews", item: "https://lingua-e.com/verb-tenses" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "English Verb Tenses for Developers: Real Examples from Standups and Code Reviews",
  description:
    "The seven most important English verb tenses explained with real developer examples: standups, code reviews, retrospectives, and more.",
  url: "https://lingua-e.com/verb-tenses",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function VerbTensesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <VerbTensesContent />
    </>
  );
}
