import DuolingoInglesTecnicoContent from "./DuolingoInglesTecnicoContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Por Qué Duolingo No Mejora Tu Inglés Técnico: Guía para Developers",
  description:
    "Duolingo es bueno para principiantes, pero no enseña el inglés que necesitas como developer. Descubre por qué y qué hacer en cambio para mejorar tu inglés técnico.",
  openGraph: {
    title:
      "Por Qué Duolingo No Mejora Tu Inglés Técnico | Lingua-e",
    description:
      "Duolingo es bueno para principiantes, pero no enseña el inglés que necesitas como developer. Descubre por qué y qué hacer en cambio para mejorar tu inglés técnico.",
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
      name: "Por Qué Duolingo No Mejora Tu Inglés Técnico",
      item: "https://lingua-e.com/duolingo-ingles-tecnico",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Por Qué Duolingo No Mejora Tu Inglés Técnico: Guía para Developers",
  description:
    "Duolingo es bueno para principiantes, pero no enseña el inglés que necesitas como developer. Descubre por qué y qué hacer en cambio para mejorar tu inglés técnico.",
  url: "https://lingua-e.com/duolingo-ingles-tecnico",
  datePublished: "2026-06-17",
  dateModified: "2026-06-17",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does Duolingo teach technical English for developers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Duolingo focuses on general vocabulary like food and travel. Developer English requires terms like pull request, regression, sprint, and code review.",
      },
    },
    {
      "@type": "Question",
      name: "What English level do I need to work at an international tech company?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most international tech companies require at least B2 level. Duolingo rarely gets learners past A2, and its content does not target developer contexts.",
      },
    },
    {
      "@type": "Question",
      name: "What should I use instead of Duolingo to learn technical English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Practice the English you actually use at work: standup phrases, code review comments, professional emails, and developer vocabulary in your specific field.",
      },
    },
  ],
};

export default function DuolingoInglesTecnicoPage() {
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
      <DuolingoInglesTecnicoContent />
    </>
  );
}
