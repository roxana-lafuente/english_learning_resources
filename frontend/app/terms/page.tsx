import type { Metadata } from "next";
import { headers } from "next/headers";
import TermsContent from "./TermsContent";

const META = {
  en: {
    title: "Terms and Conditions",
    description: "Terms and Conditions for using the Lingua-e platform.",
  },
  es: {
    title: "Términos y condiciones",
    description: "Términos y condiciones de uso de la plataforma Lingua-e.",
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

export default function TermsPage() {
  return <TermsContent />;
}
