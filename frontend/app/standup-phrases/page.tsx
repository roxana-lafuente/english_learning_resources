import StandupPhrasesContent from "./StandupPhrasesContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "50 English Phrases You Can Use Today in Your Daily Standup",
    description:
      "A ready-to-use phrase bank organized by situation. Each phrase is a template: replace the blanks with your own task, feature, or ticket.",
  },
  es: {
    title: "50 frases en inglés que puedes usar hoy mismo en tu daily standup",
    description:
      "Un banco de frases listas para usar, organizadas por situación. Cada frase es una plantilla: reemplaza los espacios con tu propia tarea, feature o ticket.",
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
      canonical: "https://www.lingua-e.com/standup-phrases",
      languages: {
        "en": "https://www.lingua-e.com/en/standup-phrases",
        "es": "https://www.lingua-e.com/es/standup-phrases",
        "x-default": "https://www.lingua-e.com/en/standup-phrases",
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
      name: "50 English Phrases for Your Daily Standup",
      item: "https://lingua-e.com/standup-phrases",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "50 English Phrases for Your Daily Standup",
  description:
    "A ready-to-use phrase bank for software developers: what you did yesterday, what you are doing today, what is coming up, and how to communicate blockers in English.",
  url: "https://lingua-e.com/standup-phrases",
  datePublished: "2026-06-12",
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
    "https://lingua-e.com/scrum",
    "https://lingua-e.com/coding-acronyms",
    "https://lingua-e.com/phrasal-verbs",
  ],
  about: [
    { "@type": "Thing", "name": "Daily standup phrases" },
    { "@type": "Thing", "name": "Agile meeting English" },
    { "@type": "Thing", "name": "Developer English vocabulary" },
    { "@type": "Thing", "name": "Blocker reporting phrases" },
  ],
  keywords: "standup phrases English, daily scrum phrases, blocker English standup, in progress standup, reporting work English, developer standup vocabulary, I finished phrase, no blockers phrase, English standup templates",
  articleBody: "The daily standup has three parts, each with its own phrase pattern. Report completion: 'I finished the X yesterday.' Report current work: 'Today I am working on Y.' Report blockers: 'I am blocked waiting for Z.' A small set of phrase templates covers nearly every standup situation.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What should I say when I finished a task in the standup?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use templates like 'I finished the X yesterday' or 'I shipped the fix for Y' to clearly signal completion to your team.",
      },
    },
    {
      "@type": "Question",
      name: "How do I report a blocker in a standup?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Be direct: 'I am blocked waiting for X on Y' and state what you need. For example: 'I need access to the staging environment to move forward.'",
      },
    },
    {
      "@type": "Question",
      name: "What phrase signals I am making progress but have not finished?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Say 'I am still working on X' or 'I made good progress on X but did not finish. I will complete it today.'",
      },
    },
    {
      "@type": "Question",
      name: "What do I say in a standup when I have no blockers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "State it clearly: 'No blockers, I am good to go' or 'All clear on my side' so the team knows nothing is stopping you.",
      },
    },
  ],
};

export default function StandupPhrasesPage() {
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
      <StandupPhrasesContent />
    </>
  );
}
