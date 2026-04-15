import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import CTA from "@/components/landing/CTA";
import Features from "@/components/landing/Features";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Testimonials from "@/components/landing/Testimonials";
import Topics from "@/components/landing/Topics";
import WhoItsFor from "@/components/landing/WhoItsFor";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await auth();
  if (session) redirect("/learn");
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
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
