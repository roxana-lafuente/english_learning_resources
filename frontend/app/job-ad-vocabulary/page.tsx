import JobAdVocabularyContent from "./JobAdVocabularyContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Job Ad Vocabulary Every Developer Should Know",
    description:
      "The words you keep running into on LinkedIn and tech job boards. Learn what greenfield, IC, OTE, RSUs, and vesting actually mean so the next time you read a job ad, nothing is in code.",
  },
  es: {
    title: "Vocabulario de ofertas de empleo que todo developer debería conocer",
    description:
      "Las palabras con las que te encuentras una y otra vez en LinkedIn y en portales de empleo. Aprende qué significan greenfield, IC, OTE, RSUs y vesting para que la próxima oferta no esté escrita en clave.",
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
