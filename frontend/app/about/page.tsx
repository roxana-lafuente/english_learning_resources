import AboutContent from "./AboutContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Lingua-e — English for Software Developers",
  description:
    "Lingua-e was built by a developer who froze in standups despite a B2 level. Learn the story behind the app and why developer-specific English practice actually works.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Lingua-e — English for Software Developers",
    description:
      "Lingua-e was built by a developer who froze in standups despite a B2 level. Learn the story behind the app and why developer-specific English practice actually works.",
    url: "/about",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
