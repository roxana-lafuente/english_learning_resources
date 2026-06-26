import PhrasalVerbsContent from "./PhrasalVerbsContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Phrasal Verbs for Developers",
    description:
      "Phrasal verbs are everywhere in English tech conversations, but they can be hard to learn because their meaning is rarely obvious from the individual words. This guide covers the most common ones in software teams, grouped by the context where you'll hear them.",
  },
  es: {
    title: "Phrasal verbs para developers",
    description:
      "Los phrasal verbs están en todas las conversaciones técnicas en inglés, pero pueden ser difíciles de aprender porque su significado rara vez se deduce de las palabras que los forman. Esta guía cubre los más comunes en equipos de software, agrupados por el contexto en el que los escucharás.",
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
      canonical: "https://www.lingua-e.com/phrasal-verbs",
      languages: {
        "en": "https://www.lingua-e.com/en/phrasal-verbs",
        "es": "https://www.lingua-e.com/es/phrasal-verbs",
        "x-default": "https://www.lingua-e.com/en/phrasal-verbs",
      },
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "Phrasal Verbs for Developers: set up, roll back, hand off, and more", item: "https://lingua-e.com/phrasal-verbs" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Phrasal Verbs for Developers: set up, roll back, hand off, and more",
  description:
    "The most common phrasal verbs used in tech and development work: set up, roll back, hand off, check in, and many more. Meanings and real examples from standups, code reviews, and project work.",
  url: "https://lingua-e.com/phrasal-verbs",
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
    "https://lingua-e.com/code-review-comments",
    "https://lingua-e.com/standup-phrases",
    "https://lingua-e.com/talking-about-code",
  ],
  about: [
    { "@type": "Thing", "name": "Phrasal verbs in technology" },
    { "@type": "Thing", "name": "English for software developers" },
    { "@type": "Thing", "name": "Developer vocabulary" },
    { "@type": "Thing", "name": "Technical English idioms" },
  ],
  keywords: "phrasal verbs developers, roll back meaning, spin up cloud, set up environment, hand off task, pick up ticket, walk through code, push back deadline, developer English",
  articleBody: "Phrasal verbs like 'roll back', 'spin up', 'hand off', and 'kick off' appear constantly in developer conversations but their meaning is rarely obvious from the individual words. Knowing them lets you follow standups, code reviews, and project meetings without hesitation.",
};

const definedTermSetSchema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "Phrasal Verbs for Software Developers",
  description: "Common English phrasal verbs used in software teams: code reviews, deployments, collaboration, and project management",
  url: "https://lingua-e.com/phrasal-verbs",
  hasDefinedTerm: [
    {
      "@type": "DefinedTerm",
      name: "set up",
      description: "To install and configure something so it is ready to use. Example: 'Can you set up the local environment before the new developer starts on Monday?'",
    },
    {
      "@type": "DefinedTerm",
      name: "roll back",
      description: "To revert a deployment or change to a previous working version. Example: 'The release broke the checkout flow, so we had to roll back to last week's build.'",
    },
    {
      "@type": "DefinedTerm",
      name: "spin up",
      description: "To start or launch an instance, service, or environment. Example: 'We can spin up a new staging environment for the client demo.'",
    },
    {
      "@type": "DefinedTerm",
      name: "tear down",
      description: "To shut down and remove an environment or infrastructure. Example: 'Remember to tear down the test cluster when you are done.'",
    },
    {
      "@type": "DefinedTerm",
      name: "hand off",
      description: "To transfer responsibility for a task or project to someone else. Example: 'She is handing off the feature to the backend team now that the API is done.'",
    },
    {
      "@type": "DefinedTerm",
      name: "pick up",
      description: "To take on a task or continue work that someone else left. Example: 'Can someone pick up this ticket? The original dev is out this week.'",
    },
    {
      "@type": "DefinedTerm",
      name: "walk through",
      description: "To explain something step by step. Example: 'Can you walk me through how the authentication flow works?'",
    },
    {
      "@type": "DefinedTerm",
      name: "look into",
      description: "To investigate or research something. Example: 'I will look into why the tests are failing on the CI server.'",
    },
    {
      "@type": "DefinedTerm",
      name: "push back",
      description: "To resist, delay, or disagree with a decision. Example: 'The engineering team pushed back on the timeline, two weeks is not enough for this feature.'",
    },
    {
      "@type": "DefinedTerm",
      name: "kick off",
      description: "To start a project, sprint, or meeting. Example: 'We are kicking off the new sprint on Monday with a planning session.'",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does 'roll back' mean in software development?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "To roll back means to revert a deployment or code change to a previous working version. Developers use it when a release causes a problem in production. Example: \"The release broke the checkout flow, so we had to roll back to last week's build.\"",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between 'hand off' and 'pick up' in a dev team?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "To hand off means to transfer responsibility for a task to someone else. To pick up means to take on a task, often one someone else left. Example: \"She's handing off the feature to the backend team\" vs \"Can someone pick up this ticket? The original dev is out this week.\"",
      },
    },
    {
      "@type": "Question",
      name: "What does 'spin up' mean in a cloud or DevOps context?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "To spin up means to start or launch an instance, service, or environment. It comes from the idea of spinning up a disk. Developers use it for cloud instances, containers, and environments. Example: \"We can spin up a new staging environment for the client demo.\"",
      },
    },
    {
      "@type": "Question",
      name: "How do you use 'walk through' in a code review?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "To walk through means to explain something step by step. In code reviews and pair programming sessions, a developer might say: \"Can you walk me through how the authentication flow works?\" It signals that you want a full explanation, not just an answer.",
      },
    },
    {
      "@type": "Question",
      name: "What does 'push back' mean in a team meeting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "To push back means to resist, delay, or disagree with a decision. It is a professional and common way to express disagreement in English without being confrontational. Example: \"The engineering team pushed back on the timeline, two weeks is not enough for this feature.\"",
      },
    },
  ],
};

export default function PhrasalVerbsPage() {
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
      <PhrasalVerbsContent />
    </>
  );
}
