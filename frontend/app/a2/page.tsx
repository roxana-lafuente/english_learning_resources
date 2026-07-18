import A2IndexContent from "./A2IndexContent";
import Header from "@/components/layout/Header";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Free A2 English Exercises for Developers",
    description:
      "Practice A2-level English for software developers, no sign-up required. Try vocabulary, grammar, and listening exercises organised by topic.",
  },
  es: {
    title: "Ejercicios de inglés A2 gratis para desarrolladores",
    description:
      "Practica inglés de nivel A2 para desarrolladores de software, sin registro. Prueba ejercicios de vocabulario, gramática y comprensión auditiva organizados por tema.",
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

interface A2Topic {
  slug: string;
  title: string;
  description: string | null;
  description_es: string | null;
}

async function getTopics(): Promise<A2Topic[]> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  try {
    const res = await fetch(`${apiUrl}/api/v1/a2/topics`, { cache: "no-store" });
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
  name: "A2 English for Software Developers",
  description: "Free elementary English lessons for Spanish-speaking software developers. Practice vocabulary and phrases for standups, code reviews, and team communication at A2 level.",
  provider: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://www.lingua-e.com",
  },
  educationalLevel: "Elementary (CEFR A2)",
  inLanguage: "en",
  teaches: "English communication skills for software developers: standups, code reviews, technical vocabulary, professional phrases",
  courseMode: "online",
  isAccessibleForFree: true,
  url: "https://www.lingua-e.com/a2",
};

export default async function A2IndexPage() {
  const topics = await getTopics();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <Header />
      <A2IndexContent topics={topics} />
    </>
  );
}
