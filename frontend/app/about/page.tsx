import AboutContent from "./AboutContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "About Lingua-e: English for Software Developers",
    description:
      "Lingua-e was built by a developer who froze in standups despite a B2 level. Learn the story behind the app and why developer-specific English practice actually works.",
  },
  es: {
    title: "Sobre Lingua-e: Inglés para desarrolladores de software",
    description:
      "Lingua-e fue creado por una desarrolladora que se bloqueaba en los standups a pesar de tener nivel B2. Descubre la historia detrás de la app y por qué practicar inglés en contexto técnico realmente funciona.",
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

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Roxana Lafuente",
  url: "https://www.roxanalafuente.com",
  sameAs: ["https://www.roxanalafuente.com"],
  knowsAbout: [
    "English for software developers",
    "Technical English communication",
    "CEFR English levels",
    "Developer standup meetings",
    "Code review communication",
    "Software development",
    "Language teaching",
    "Interactive learning design",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://www.lingua-e.com",
  },
  jobTitle: "Founder",
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <AboutContent />
    </>
  );
}
