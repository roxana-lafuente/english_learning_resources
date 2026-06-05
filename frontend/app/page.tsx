import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import CTA from "@/components/landing/CTA";
import Features from "@/components/landing/Features";
import HeroStats from "@/components/landing/HeroStats";
import HowItWorks from "@/components/landing/HowItWorks";
import Testimonials from "@/components/landing/Testimonials";
import Topics from "@/components/landing/Topics";
import WhoItsFor from "@/components/landing/WhoItsFor";
import { auth } from "@/lib/auth";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { redirect } from "next/navigation";

// Loaded client-only so the variant is resolved before the first paint —
// prevents users seeing the control layout flash before treatment renders.
const HomepageHero = dynamic(
  () => import("@/components/landing/HomepageHero"),
  { ssr: false },
);

export const metadata: Metadata = {
  title: "Lingua-e: English for Software Developers",
  description:
    "Practice the English you actually use at work: code reviews, standups, technical writing, and one-on-ones. Designed for Spanish-speaking software developers.",
  openGraph: {
    title: "Lingua-e: English for Software Developers",
    description:
      "Practice the English you actually use at work: code reviews, standups, technical writing, and one-on-ones. Designed for Spanish-speaking software developers.",
  },
};

export default async function HomePage() {
  const session = await auth();
  if (session) redirect("/learn");
  return (
    <>
      <Header />
      <main className="flex-1">
        <HomepageHero />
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
