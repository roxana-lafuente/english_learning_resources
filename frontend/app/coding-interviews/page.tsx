import CodingInterviewsContent from "./CodingInterviewsContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Coding Interview Questions Every Developer Should Know",
    description:
      "A practical guide to the most common questions in each type of developer interview: recruiter screen, coding challenge, system design, and cultural fit. With tips on how to answer them in English.",
  },
  es: {
    title: "Preguntas de entrevistas técnicas que todo developer debería conocer",
    description:
      "Una guía práctica de las preguntas más comunes en cada tipo de entrevista de desarrollo: llamada con el recruiter, coding challenge, diseño de sistemas y cultural fit. Con consejos sobre cómo responderlas en inglés.",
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
    alternates: {
      canonical: "https://www.lingua-e.com/coding-interviews",
      languages: {
        "en": "https://www.lingua-e.com/en/coding-interviews",
        "es": "https://www.lingua-e.com/es/coding-interviews",
        "x-default": "https://www.lingua-e.com/en/coding-interviews",
      },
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
      name: "Coding Interview Questions Every Developer Should Know",
      item: "https://lingua-e.com/coding-interviews",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Coding Interview Questions Every Developer Should Know",
  description:
    "A practical guide to the most common questions in each type of developer interview: recruiter screen, coding challenge, system design, and cultural fit. With tips on how to answer them in English.",
  url: "https://lingua-e.com/coding-interviews",
  datePublished: "2026-04-30",
  dateModified: "2026-06-20",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  inLanguage: ["en", "es"],
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", ".prose p:first-of-type"],
  },
  relatedLink: [
    "https://lingua-e.com/technical-interview-questions",
    "https://lingua-e.com/behavioral-interview-questions",
    "https://lingua-e.com/system-design-vocabulary",
  ],
  about: [
    { "@type": "Thing", "name": "Coding interview process" },
    { "@type": "Thing", "name": "Developer interview types" },
    { "@type": "Thing", "name": "Technical interview English" },
    { "@type": "Thing", "name": "Recruiter screen English" },
  ],
  keywords: "coding interview questions, recruiter screen English, coding challenge interview, system design interview, cultural fit questions, developer interview guide, how to answer tell me about yourself, technical interview types",
  articleBody: "Developer interviews have four distinct stages: the recruiter screen (keep your introduction under two minutes), the coding challenge (think out loud and start simple), the system design interview (name tradeoffs explicitly), and the cultural fit interview (use the STAR method with specific examples and numbers).",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What should I focus on in a recruiter screen call?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Keep your introduction under two minutes. Focus on your current role, relevant experience, and why you are looking for a new opportunity.",
      },
    },
    {
      "@type": "Question",
      name: "How do I answer Tell me about yourself without rambling?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use the STAR method and keep it under two minutes. Focus on specific examples and results, not generic traits like 'I am a hard worker.'",
      },
    },
  ],
};

export default function CodingInterviewsPage() {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <CodingInterviewsContent />
    </>
  );
}
