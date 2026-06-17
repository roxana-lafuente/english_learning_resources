import ComputerPartsContent from "./ComputerPartsContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "Computer Parts Vocabulary Practice",
    description:
      "Learn the English names for desktop computer parts. Interactive labelling exercise: mouse, keyboard, screen, webcam, headset, microphone and more.",
  },
  es: {
    title: "Práctica de vocabulario: partes del computador",
    description:
      "Aprende los nombres en inglés de las partes de un computador de escritorio. Ejercicio interactivo de etiquetado: ratón, teclado, pantalla, webcam, auriculares, micrófono y más.",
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

export default function ComputerPartsPage() {
  return <ComputerPartsContent />;
}
