import ComputerVocabContent from "./ComputerVocabContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Computer Vocabulary Practice",
    description:
      "Learn the English names for laptop and computer parts. Interactive labelling exercise: match the words to the correct parts of the computer.",
  },
  es: {
    title: "Práctica de vocabulario del computador",
    description:
      "Aprende los nombres en inglés de las partes de una laptop y un computador. Ejercicio interactivo de etiquetado: relaciona las palabras con las partes correctas del equipo.",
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

export default function ComputerVocabularyPage() {
  return <ComputerVocabContent />;
}
