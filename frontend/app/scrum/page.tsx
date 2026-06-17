import ScrumContent from "./ScrumContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Scrum English: vocabulary for every ceremony",
    description:
      "Every Scrum ceremony explained: what it is, who attends, what questions get asked, and the vocabulary you need to participate with confidence.",
  },
  es: {
    title: "Reuniones Scrum en inglés",
    description:
      "Cada ceremonia Scrum explicada: qué es, quién asiste, qué preguntas se hacen y el vocabulario que necesitas para participar con confianza.",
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
    { "@type": "ListItem", position: 2, name: "Scrum Meetings in English: Vocabulary and Phrases for Developers", item: "https://lingua-e.com/scrum" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Scrum Meetings in English: Vocabulary and Phrases for Developers",
  description:
    "A practical guide to every Scrum ceremony in English: daily standup, sprint planning, sprint review, retrospective, and backlog refinement. Vocabulary, phrases, and tips for developers.",
  url: "https://lingua-e.com/scrum",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the difference between a Sprint Review and a Sprint Retrospective?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sprint Review focuses on what you completed and stakeholder feedback on the product. Retrospective focuses on how the team worked and what to improve next sprint.",
      },
    },
    {
      "@type": "Question",
      name: "What should I say when a story is not ready to estimate in backlog refinement?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'We cannot estimate this without knowing the expected behavior' or 'This story needs more detail, we do not have the mockups yet.'",
      },
    },
    {
      "@type": "Question",
      name: "How do I push back on an unrealistic sprint goal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'I am not confident we can finish this in one sprint' or 'We should commit to less and deliver than overpromise and miss.'",
      },
    },
    {
      "@type": "Question",
      name: "What does it mean when work carries forward in Scrum?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Work not completed in the current sprint that moves to the next sprint. Say: 'We ran into a blocker and this story is carrying forward.'",
      },
    },
  ],
};

export default function ScrumPage() {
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
      <ScrumContent />
    </>
  );
}
