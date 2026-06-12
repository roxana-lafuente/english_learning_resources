import CefrContent from "./CefrContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What is CEFR? English Levels A1 to C2 for Developers",
  description:
    "Understand CEFR English levels from A1 to C2. See what each level means for a developer, and how to test your English level for free.",
  openGraph: {
    title: "What is CEFR? English Levels A1 to C2 for Developers | Lingua-e",
    description:
      "Understand CEFR English levels from A1 to C2. See what each level means for a developer, and how to test your English level for free.",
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
