import CefrForDevelopersContent from "./CefrForDevelopersContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CEFR for Developers: Which English Level Do You Need for Your Tech Career?",
  description:
    "Which CEFR level do you need for a remote job, an international team, or FAANG? A practical guide for software developers with a roadmap to improve.",
  openGraph: {
    title: "CEFR for Developers: Which English Level Do You Need for Your Tech Career? | Lingua-e",
    description:
      "Which CEFR level do you need for a remote job, an international team, or FAANG? A practical guide for software developers with a roadmap to improve.",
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
      name: "CEFR for Developers: Which English Level Do You Need for Your Tech Career?",
      item: "https://lingua-e.com/cefr-for-developers",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CEFR for Developers: Which English Level Do You Need for Your Tech Career?",
  description:
    "Which CEFR level do you need for a remote job, an international team, or FAANG? A practical guide for software developers with a roadmap to improve.",
  url: "https://lingua-e.com/cefr-for-developers",
  datePublished: "2026-06-11",
  dateModified: "2026-06-11",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function CefrForDevelopersPage() {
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
      <CefrForDevelopersContent />
    </>
  );
}
