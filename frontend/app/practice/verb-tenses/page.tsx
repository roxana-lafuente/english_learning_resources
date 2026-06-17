import VerbTensesIndexContent from "./VerbTensesIndexContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Verb Tenses Practice",
    description:
      "Practice the 9 essential English verb tenses with free interactive exercises built around real developer conversations.",
  },
  es: {
    title: "Práctica de tiempos verbales en inglés",
    description:
      "Practica los 9 tiempos verbales esenciales del inglés con ejercicios interactivos gratuitos basados en conversaciones reales de desarrolladores.",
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

export default function VerbTensesIndexPage() {
  return <VerbTensesIndexContent />;
}
