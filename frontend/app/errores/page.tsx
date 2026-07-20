import ErrorsIndexContent from "@/components/errores/ErrorsIndexContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Errores de programación en Python y JavaScript | Lingua-e",
  description:
    "Aprende qué significan los errores de Python y JavaScript más comunes: KeyError, TypeError, IndexError y más. Explicados en español e inglés.",
  alternates: {
    canonical: "https://www.lingua-e.com/errores",
  },
};

export default function ErroresPage() {
  return <ErrorsIndexContent />;
}
