import PracticeIndexContent from "./PracticeIndexContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Free English Practice",
    description:
      "Free interactive exercises to practise the English you need at work. Verb tenses, vocabulary, and more, all with developer context.",
  },
  es: {
    title: "Práctica de inglés gratis",
    description:
      "Ejercicios interactivos gratuitos para practicar el inglés que necesitas en el trabajo. Tiempos verbales, vocabulario y más, todo con contexto de desarrollo de software.",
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

export default function PracticePage() {
  return <PracticeIndexContent />;
}
