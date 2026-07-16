import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import CTA from "@/components/landing/CTA";
import Features from "@/components/landing/Features";
import HeroStats from "@/components/landing/HeroStats";
import HomepageHeroLoader from "@/components/landing/HomepageHeroLoader";
import HowItWorks from "@/components/landing/HowItWorks";
import Testimonials from "@/components/landing/Testimonials";
import Topics from "@/components/landing/Topics";
import WhoItsFor from "@/components/landing/WhoItsFor";
import { auth } from "@/lib/auth";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const META = {
  en: {
    title: "Free English Practice for Software Developers | Lingua-e",
    description:
      "Practise English for real developer situations: standups, code reviews, sprint ceremonies. Interactive exercises, free, no sign-up required.",
  },
  es: {
    title: "Practica inglés gratis para desarrolladores de software | Lingua-e",
    description:
      "Practica inglés en situaciones reales de desarrollo: standups, revisiones de código, ceremonias de sprint. Ejercicios interactivos, gratis, sin registro.",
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

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Lingua-e",
  url: "https://www.lingua-e.com",
  description: "English learning app for software developers. Practice standups, code reviews, and technical conversations in English.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.lingua-e.com/blog?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Lingua-e",
  url: "https://www.lingua-e.com",
  logo: "https://www.lingua-e.com/logo.svg",
  description: "Lingua-e teaches English communication skills to Spanish-speaking software developers through interactive exercises focused on real developer scenarios: standups, code reviews, sprint ceremonies, and technical discussions.",
  founder: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  knowsAbout: [
    "English for software developers",
    "Technical English communication",
    "Developer standup meetings",
    "Code review English",
    "CEFR English levels",
    "English for programmers",
  ],
  sameAs: [],
};

export default async function HomePage() {
  const session = await auth();
  if (session) redirect("/learn");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Header />
      <main className="flex-1">
        <HomepageHeroLoader />
        <HeroStats />
        <Features />
        {/* V-shaped chevron divider: dark background with white+dots triangle pointing down */}
        <div aria-hidden="true" className="relative" style={{ height: 48, background: "#1a1a1a" }}>
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: "white",
              backgroundImage: "radial-gradient(circle, rgba(255,55,1,0.2) 1.5px, transparent 1.5px)",
              backgroundSize: "28px 28px",
              clipPath: "polygon(0 0, 50% 100%, 100% 0)",
            }}
          />
        </div>
        <WhoItsFor />
        <HowItWorks />
        <Topics />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
