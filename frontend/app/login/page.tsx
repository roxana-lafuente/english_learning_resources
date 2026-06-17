import LoginContent from "./LoginContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const locale = headersList.get("x-locale") ?? "en";
  return {
    title: "Log in",
    description:
      "Log in to your Lingua-e account to continue practising English for software developers.",
    robots: { index: false },
    openGraph: {
      locale: locale === "es" ? "es_ES" : "en_US",
    },
  };
}

export default function LoginPage() {
  return <LoginContent />;
}
