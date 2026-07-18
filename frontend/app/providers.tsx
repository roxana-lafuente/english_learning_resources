"use client";

import AnalyticsScripts from "@/components/AnalyticsScripts";
import CookieBanner from "@/components/CookieBanner";
import FeedbackModal from "@/components/FeedbackModal";
import Footer from "@/components/layout/Footer";
import TestimonialBanner from "@/components/testimonial/TestimonialBanner";
import UtmCapture from "@/components/UtmCapture";
import { useT } from "@/lib/i18n";
import { LanguageProvider } from "@/lib/i18n";
import { CookieConsentProvider } from "@/lib/cookie-consent";
import { SessionProvider, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

function FeedbackButton() {
  const T = useT();
  const { status } = useSession();
  const [open, setOpen] = useState(false);

  if (status !== "authenticated") return null;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 rounded-full bg-white border-2 border-neutral-200 shadow-lg px-4 py-2.5 text-[14px] font-semibold text-neutral-700 hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)] transition-all"
        aria-label={T.feedback.floatingButton}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16} className="shrink-0">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z" />
        </svg>
        {T.feedback.floatingButton}
      </button>
      <FeedbackModal isOpen={open} onClose={() => setOpen(false)} source="voluntary" />
    </>
  );
}

// Pages that already render their own Footer (public pages)
const PUBLIC_FOOTER_PATHS = ["/", "/about", "/pricing", "/cefr", "/scrum", "/blog", "/verb-tenses", "/practice", "/privacy", "/terms", "/coding-acronyms", "/phrasal-verbs", "/idioms", "/ai-vocabulary", "/talking-about-code", "/coding-interviews", "/system-design-vocabulary", "/job-ad-vocabulary", "/english-for-developers", "/codigos-en-ingles", "/cefr-for-developers", "/code-review-comments", "/emails-in-english", "/standup-phrases", "/solid-principles", "/ingles-para-programadores", "/como-explicar-un-bug", "/one-on-one-en-ingles", "/duolingo-ingles-tecnico", "/negotiating-deadlines-in-english", "/behavioral-interview-questions", "/technical-interview-questions", "/listening-challenge", "/listening-challenge-thank-you", "/ingles-para-el-standup", "/emails-de-trabajo-de-programadores-en-ingles", "/expresiones-tecnicas-programacion-en-ingles", "/entrevistas-tecnicas-programacion-en-ingles", "/ingles-tecnico-para-programadores", "/glosario", "/errores", "/errors"];
const PUBLIC_FOOTER_PREFIXES = ["/practice/", "/glosario/", "/errores/", "/errors/"];

function UtmSync() {
  const { data: session, status } = useSession();
  useEffect(() => {
    if (status !== "authenticated") return;
    const utm = localStorage.getItem("pending_utm_source");
    if (!utm) return;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    fetch(`${apiUrl}/api/v1/users/me`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session?.accessToken}`,
      },
      body: JSON.stringify({ utm_source: utm }),
    })
      .then((res) => { if (res.ok) localStorage.removeItem("pending_utm_source"); })
      .catch(() => {});
  }, [status, session?.accessToken]);
  return null;
}

function AppShell({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  const rawPathname = usePathname();
  // Strip locale prefix (/en, /es) so footer logic matches plain paths.
  const pathname = rawPathname.replace(/^\/(en|es)/, "") || "/";
  const showFooter =
    status !== "loading" &&
    !PUBLIC_FOOTER_PATHS.includes(pathname) &&
    !PUBLIC_FOOTER_PREFIXES.some((p) => pathname.startsWith(p));

  return (
    <>
      <UtmCapture />
      <UtmSync />
      {children}
      {showFooter && <Footer />}
      <FeedbackButton />
      {status === "authenticated" && <TestimonialBanner />}
    </>
  );
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <LanguageProvider>
        <CookieConsentProvider>
          <AppShell>{children}</AppShell>
          <CookieBanner />
          <AnalyticsScripts />
        </CookieConsentProvider>
      </LanguageProvider>
    </SessionProvider>
  );
}
