import UiVocabularyContent from "./UiVocabularyContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "UI Vocabulary Practice: Parts of a Screen",
    description:
      "Learn the English names for UI elements: search bar, button, dropdown, checkbox, input, sidebar, tab and label. Interactive labelling exercise.",
  },
  es: {
    title: "Práctica de vocabulario de UI: partes de una pantalla",
    description:
      "Aprende los nombres en inglés de los elementos de interfaz: barra de búsqueda, botón, desplegable, casilla, campo de texto, barra lateral, pestaña y etiqueta. Ejercicio interactivo.",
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

export default function UiVocabularyPage() {
  return <UiVocabularyContent />;
}
