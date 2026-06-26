import IdiomsContent from "./IdiomsContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "English Idioms Used in Tech Teams",
    description:
      "Idioms are fixed expressions whose meaning cannot be guessed from the individual words. They're everywhere in English tech conversations, and not knowing them can make meetings and Slack threads confusing. This guide covers the most common ones, grouped by the situations where you'll hear them.",
  },
  es: {
    title: "Expresiones idiomáticas en equipos de tech",
    description:
      "Los idioms son expresiones fijas cuyo significado no se puede deducir de las palabras que las forman. Están en todas las conversaciones técnicas en inglés, y no conocerlos puede hacer que las reuniones y los mensajes de Slack sean confusos. Esta guía cubre los más comunes, agrupados por las situaciones en las que los escucharás.",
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
      canonical: "https://www.lingua-e.com/idioms",
      languages: {
        "en": "https://www.lingua-e.com/en/idioms",
        "es": "https://www.lingua-e.com/es/idioms",
        "x-default": "https://www.lingua-e.com/en/idioms",
      },
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "English Idioms Used in Tech Teams: boil the ocean, low hanging fruit, and more", item: "https://lingua-e.com/idioms" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "English Idioms Used in Tech Teams: boil the ocean, low hanging fruit, and more",
  description:
    "The most common English idioms in software and tech work: boil the ocean, low hanging fruit, wear many hats, move the needle, and more. Plain explanations and real examples from developer conversations.",
  url: "https://lingua-e.com/idioms",
  datePublished: "2026-04-21",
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
    "https://lingua-e.com/phrasal-verbs",
    "https://lingua-e.com/standup-phrases",
    "https://lingua-e.com/coding-acronyms",
  ],
  about: [
    { "@type": "Thing", "name": "English idioms in technology" },
    { "@type": "Thing", "name": "Software team communication" },
    { "@type": "Thing", "name": "Business English idioms" },
    { "@type": "Thing", "name": "Developer English expressions" },
  ],
  keywords: "English idioms tech teams, boil the ocean meaning, low hanging fruit software, move the goalposts, under the hood meaning, wear many hats startup, developer idioms, technical English",
  articleBody: "Tech teams use idioms like 'boil the ocean' (trying to do something impossibly large), 'low hanging fruit' (easy wins), and 'under the hood' (internal implementation) constantly in meetings and Slack. Not knowing these expressions makes conversations confusing even when your grammar is strong.",
};

const definedTermSetSchema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "English Idioms Used in Tech Teams",
  description: "Common English idioms heard in software development meetings, standups, and project discussions",
  url: "https://lingua-e.com/idioms",
  hasDefinedTerm: [
    {
      "@type": "DefinedTerm",
      name: "boil the ocean",
      description: "To try to do something so large or complex that it is practically impossible. Used as a warning against over-scoping a project or sprint.",
    },
    {
      "@type": "DefinedTerm",
      name: "low hanging fruit",
      description: "Tasks or improvements that are easy to achieve and deliver quick wins with minimal effort.",
    },
    {
      "@type": "DefinedTerm",
      name: "move the goalposts",
      description: "To change the requirements or criteria for success after work has already started.",
    },
    {
      "@type": "DefinedTerm",
      name: "kick the can down the road",
      description: "To postpone dealing with a problem rather than solving it now. Often used when describing technical debt deferral.",
    },
    {
      "@type": "DefinedTerm",
      name: "reinvent the wheel",
      description: "To waste time building something that already exists instead of using an existing solution or library.",
    },
    {
      "@type": "DefinedTerm",
      name: "ballpark figure",
      description: "A rough estimate, not a precise number. Used when asked for a timeline or effort estimate before a full analysis.",
    },
    {
      "@type": "DefinedTerm",
      name: "under the hood",
      description: "The internal workings of a system, not visible to end users. Used when describing implementation changes.",
    },
    {
      "@type": "DefinedTerm",
      name: "wear many hats",
      description: "To have multiple roles or responsibilities at the same time. Common at startups.",
    },
    {
      "@type": "DefinedTerm",
      name: "in the weeds",
      description: "Deeply focused on details, or overwhelmed by the complexity of a task.",
    },
    {
      "@type": "DefinedTerm",
      name: "put out fires",
      description: "To spend time dealing with urgent problems rather than planned work. Often used after a production incident.",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does 'boil the ocean' mean in a project meeting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'Boil the ocean' means trying to do something so large or complex that it is practically impossible. It is used as a warning against over-scoping a project or sprint. Example: \"We only have two weeks. Let's not boil the ocean, pick the three features that matter most.\"",
      },
    },
    {
      "@type": "Question",
      name: "What is 'low hanging fruit' in a software team?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'Low hanging fruit' refers to tasks or improvements that are easy to achieve and deliver quick wins with minimal effort. Developers use it to prioritize simple fixes before tackling bigger problems. Example: \"Before we tackle the big migration, let's fix the low hanging fruit: the slow queries on the dashboard.\"",
      },
    },
    {
      "@type": "Question",
      name: "What does 'move the goalposts' mean in a software project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'Move the goalposts' means changing the requirements or criteria for success after work has already started. It is typically used to express frustration with scope changes. Example: \"The client keeps moving the goalposts. We agreed on the scope two weeks ago and now they want a mobile app too.\"",
      },
    },
    {
      "@type": "Question",
      name: "What does 'under the hood' mean in tech?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'Under the hood' refers to the internal workings of a system that are not visible to end users. Developers use it when explaining implementation changes that do not affect the interface. Example: \"The UI looks the same but we completely replaced the rendering engine under the hood.\"",
      },
    },
    {
      "@type": "Question",
      name: "What does 'wear many hats' mean at a startup?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'Wear many hats' means having multiple roles or responsibilities at the same time. It is especially common at startups where team members cover several functions. Example: \"At a startup you often wear many hats: I'm writing code in the morning and talking to clients in the afternoon.\"",
      },
    },
  ],
};

export default function IdiomsPage() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <IdiomsContent />
    </>
  );
}
