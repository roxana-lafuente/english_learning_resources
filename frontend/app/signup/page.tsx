import SignupContent from "./SignupContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const locale = headersList.get("x-locale") ?? "en";
  return {
    title: "Sign up",
    description:
      "Create your free Lingua-e account and start practising the English you actually use at work: standups, code reviews, technical interviews, and more.",
    robots: { index: false },
    openGraph: {
      locale: locale === "es" ? "es_ES" : "en_US",
    },
  };
}

export default function SignupPage() {
  return <SignupContent />;
}
