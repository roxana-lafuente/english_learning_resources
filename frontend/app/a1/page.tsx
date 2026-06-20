import A1IndexContent from "./A1IndexContent";
import Header from "@/components/layout/Header";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Free A1 English Exercises for Developers",
    description:
      "Practice A1-level English for software developers, no sign-up required. Try vocabulary, grammar, and listening exercises organised by topic.",
  },
  es: {
    title: "Ejercicios de inglés A1 gratis para desarrolladores",
    description:
      "Practica inglés de nivel A1 para desarrolladores de software, sin registro. Prueba ejercicios de vocabulario, gramática y comprensión auditiva organizados por tema.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const locale = headersList.get("x-locale") ?? "en";
  const m = META[locale as "en" | "es"] ?? META.en;
  return {
    title: m.title,
    description: m.description,
    openGraph: {
      title: m.title,
      description: m.description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
  };
}

interface A1Topic {
  slug: string;
  title: string;
  description: string | null;
  description_es: string | null;
}

async function getTopics(): Promise<A1Topic[]> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  try {
    const res = await fetch(`${apiUrl}/api/v1/a1/topics`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.topics ?? [];
  } catch {
    return [];
  }
}

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "A1 English for Software Developers",
  description: "Free beginner English lessons for Spanish-speaking software developers. Learn vocabulary and phrases for standups, code reviews, and team communication, starting from zero.",
  provider: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://www.lingua-e.com",
  },
  educationalLevel: "Beginner (CEFR A1)",
  inLanguage: "en",
  teaches: "English communication skills for software developers: standups, code reviews, technical vocabulary, professional phrases",
  courseMode: "online",
  isAccessibleForFree: true,
  url: "https://www.lingua-e.com/a1",
};

export default async function A1IndexPage() {
  const topics = await getTopics();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <Header />
      <A1IndexContent topics={topics} />
    </>
  );
}
