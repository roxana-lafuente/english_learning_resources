import CefrContent from "./CefrContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CEFR Levels",
  description:
    "Understand the CEFR language scale from A1 (Beginner) to C2 (Proficient). See the grammar, vocabulary, and developer topics covered at each level in Lingua-e.",
  alternates: { canonical: "/cefr" },
  openGraph: {
    title: "CEFR Levels — Lingua-e",
    description:
      "Understand the CEFR language scale from A1 (Beginner) to C2 (Proficient). See the grammar, vocabulary, and developer topics covered at each level in Lingua-e.",
    url: "/cefr",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "CEFR Levels Explained for Software Developers", item: "https://lingua-e.com/cefr" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CEFR Levels Explained for Software Developers",
  description:
    "Understand the CEFR language scale from A1 (Beginner) to C2 (Proficient). See the grammar, vocabulary, and developer topics covered at each level in Lingua-e.",
  url: "https://lingua-e.com/cefr",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function CefrPage() {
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
      <CefrContent />
    </>
  );
}
