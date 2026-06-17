import type { Metadata } from "next";
import { headers } from "next/headers";
import PrivacyContent from "./PrivacyContent";

const META = {
  en: {
    title: "Privacy Policy",
    description: "Privacy Policy for the Lingua-e platform.",
  },
  es: {
    title: "Política de privacidad",
    description: "Política de privacidad de la plataforma Lingua-e.",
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

export default function PrivacyPage() {
  return <PrivacyContent />;
}
