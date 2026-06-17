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
    title: "Lingua-e: Free English for Software Developers",
    description:
      "Interactive English lessons built for software developers. Practice standups, code reviews, and technical conversations. Free, no sign-up required.",
  },
  es: {
    title: "Lingua-e: Inglés gratis para desarrolladores de software",
    description:
      "Lecciones de inglés interactivas creadas para desarrolladores de software. Practica standups, revisiones de código y conversaciones técnicas. Gratis, sin registro.",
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

export default async function HomePage() {
  const session = await auth();
  if (session) redirect("/learn");
  return (
    <>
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
