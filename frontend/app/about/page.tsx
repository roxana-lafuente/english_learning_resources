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

export default function AboutPage() {
  return <AboutContent />;
}
