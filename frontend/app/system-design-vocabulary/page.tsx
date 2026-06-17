import SystemDesignVocabularyContent from "./SystemDesignVocabularyContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "System Design Vocabulary Every Developer Should Know",
    description:
      "The key concepts, terms, and tradeoffs that come up in every system design interview. Learn what they mean and how to use them confidently in English.",
  },
  es: {
    title: "Vocabulario de diseño de sistemas que todo developer debería conocer",
    description:
      "Los conceptos clave, términos y tradeoffs que aparecen en todas las entrevistas de diseño de sistemas. Aprende qué significan y cómo usarlos con confianza en inglés.",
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
    {
      "@type": "ListItem",
      position: 2,
      name: "System Design Vocabulary Every Developer Should Know",
      item: "https://lingua-e.com/system-design-vocabulary",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "System Design Vocabulary Every Developer Should Know",
  description:
    "The key concepts, terms, and tradeoffs that come up in every system design interview: load balancers, caching, CAP theorem, consistency, latency, and more.",
  url: "https://lingua-e.com/system-design-vocabulary",
  datePublished: "2026-04-30",
  dateModified: "2026-04-30",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function SystemDesignVocabularyPage() {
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
      <SystemDesignVocabularyContent />
    </>
  );
}
