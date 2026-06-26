import SolidPrinciplesContent from "./SolidPrinciplesContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "SOLID Principles Explained in English: A Guide for Developers",
    description:
      "What each letter stands for, what it means in plain English, and Python code examples showing the difference between SOLID and non-SOLID code.",
  },
  es: {
    title: "Principios SOLID explicados en inglés: guía para developers",
    description:
      "Qué significa cada letra, cómo explicarlo en inglés sencillo y ejemplos de código Python que muestran la diferencia entre código SOLID y no SOLID.",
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
      canonical: "https://www.lingua-e.com/solid-principles",
      languages: {
        "en": "https://www.lingua-e.com/en/solid-principles",
        "es": "https://www.lingua-e.com/es/solid-principles",
        "x-default": "https://www.lingua-e.com/en/solid-principles",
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
      name: "SOLID Principles in English",
      item: "https://lingua-e.com/solid-principles",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "SOLID Principles Explained in English: A Guide for Developers",
  description:
    "What each SOLID letter stands for, what it means in plain English, and Python code examples showing the difference between SOLID and non-SOLID code.",
  url: "https://lingua-e.com/solid-principles",
  datePublished: "2026-06-15",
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
    "https://lingua-e.com/system-design-vocabulary",
    "https://lingua-e.com/talking-about-code",
    "https://lingua-e.com/technical-interview-questions",
  ],
  about: [
    { "@type": "Thing", "name": "SOLID principles in software design" },
    { "@type": "Thing", "name": "Object-oriented programming English" },
    { "@type": "Thing", "name": "Software architecture vocabulary" },
    { "@type": "Thing", "name": "Technical interview preparation English" },
  ],
  keywords: "SOLID principles explained, single responsibility principle, open closed principle, Liskov substitution, interface segregation, dependency inversion, SOLID Python, OOP English, software design principles",
  articleBody: "SOLID stands for five object-oriented design principles: Single Responsibility (one reason to change per class), Open/Closed (open for extension, closed for modification), Liskov Substitution (subclasses must be substitutable), Interface Segregation (no unused dependencies), and Dependency Inversion (depend on abstractions, not implementations).",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does the Single Responsibility Principle mean in Python?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A class should have only one reason to change. Each class should do one thing well. A UserManager class should not also handle emails and reporting.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Open Closed Principle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Software should be open for extension but closed for modification. Add new behavior through inheritance or strategies, not by editing existing classes.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Liskov Substitution Principle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Objects of a subclass should be replaceable with objects of the parent class without breaking the program. A Penguin subclass cannot override Bird's fly() method.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Dependency Inversion Principle?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "High-level modules should depend on abstractions, not concrete implementations. Inject dependencies so you can swap MySQLDatabase for PostgreSQLDatabase without changing business logic.",
      },
    },
  ],
};

export default function SolidPrinciplesPage() {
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
      <SolidPrinciplesContent />
    </>
  );
}
