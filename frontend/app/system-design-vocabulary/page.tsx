import SystemDesignVocabularyContent from "./SystemDesignVocabularyContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "System Design Vocabulary Every Developer Should Know",
  description:
    "The key concepts, terms, and tradeoffs that come up in every system design interview: load balancers, caching, CAP theorem, consistency, latency, and more.",
  openGraph: {
    title: "System Design Vocabulary Every Developer Should Know — Lingua-e",
    description:
      "The key concepts, terms, and tradeoffs that come up in every system design interview: load balancers, caching, CAP theorem, consistency, latency, and more.",
    url: "/system-design-vocabulary",
  },
};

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
