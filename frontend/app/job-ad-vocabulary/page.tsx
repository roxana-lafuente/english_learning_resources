import JobAdVocabularyContent from "./JobAdVocabularyContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Job Ad Vocabulary Every Developer Should Know",
  description:
    "The words you keep running into on LinkedIn and tech job boards: greenfield, IC, OTE, RSUs, vesting cliff, hands-on, and more. What they mean and how recruiters use them.",
  openGraph: {
    title: "Job Ad Vocabulary Every Developer Should Know | Lingua-e",
    description:
      "The words you keep running into on LinkedIn and tech job boards: greenfield, IC, OTE, RSUs, vesting cliff, hands-on, and more. What they mean and how recruiters use them.",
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
      name: "Job Ad Vocabulary Every Developer Should Know",
      item: "https://lingua-e.com/job-ad-vocabulary",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Job Ad Vocabulary Every Developer Should Know",
  description:
    "The words you keep running into on LinkedIn and tech job boards: greenfield, IC, OTE, RSUs, vesting cliff, hands-on, and more. What they mean and how recruiters use them.",
  url: "https://lingua-e.com/job-ad-vocabulary",
  datePublished: "2026-05-13",
  dateModified: "2026-05-13",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function JobAdVocabularyPage() {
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
      <JobAdVocabularyContent />
    </>
  );
}
