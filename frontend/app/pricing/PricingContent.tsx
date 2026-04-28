"use client";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useT } from "@/lib/i18n";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

function CheckIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="text-[rgb(255,55,1)] shrink-0">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="text-neutral-300 shrink-0">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="divide-y divide-neutral-200 border-t border-neutral-200">
      {items.map(({ q, a }, i) => (
        <div key={q}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between py-5 text-left gap-4"
          >
            <span className="text-[18px] font-bold text-[#1a1a1a]">{q}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              width={20}
              height={20}
              className={`shrink-0 text-neutral-400 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <p className={`text-[16px] text-neutral-600 leading-relaxed overflow-hidden transition-all duration-200 ${open === i ? "max-h-96 pb-8" : "max-h-0"}`}>
            {a}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function PricingPage() {
  const T = useT();
  const P = T.pricing;
  const [yearly, setYearly] = useState(false);
  const proPrice = yearly ? 10 : 25;
  const proPeriod = yearly ? P.proPeriodYearly : P.proPeriodMonthly;
  const { data: session } = useSession();
  const planId = yearly ? "pro_yearly" : "pro_monthly";
  const proHref = session
    ? `/checkout?plan=${planId}`
    : `/signup?plan=${planId}`;

  useEffect(() => {
    if (!session?.accessToken) return;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    fetch(`${apiUrl}/api/v1/users/me/intent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({ intent_type: "buyer_intent" }),
    }).catch(() => {});
  }, [session?.accessToken]);

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">

        {/* Hero */}
        <div className="py-24 px-6 text-center">
          <h1 className="text-[48px] font-extrabold text-[#1a1a1a] mb-4">
            {P.heading}
          </h1>
          <p className="text-[20px] text-neutral-600 max-w-xl mx-auto mb-10">
            {P.subheading}
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 bg-neutral-100 rounded-full p-1">
            <button
              onClick={() => setYearly(false)}
              className={`px-5 py-2 rounded-full text-[15px] font-semibold transition-all ${
                !yearly ? "bg-white shadow text-[#1a1a1a]" : "text-neutral-500"
              }`}
            >
              {P.monthly}
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-5 py-2 rounded-full text-[15px] font-semibold transition-all flex items-center gap-2 ${
                yearly ? "bg-white shadow text-[#1a1a1a]" : "text-neutral-500"
              }`}
            >
              {P.yearly}
              <span className="text-[12px] font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                {P.save}
              </span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="mx-auto max-w-3xl px-6 pb-28 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

          {/* Free */}
          <div className="rounded-2xl border-2 border-neutral-200 p-8 flex flex-col">
            <div className="mb-6">
              <p className="text-[15px] font-semibold text-neutral-500 uppercase tracking-widest mb-2">{P.freeName}</p>
              <div className="flex items-end gap-1 mb-3">
                <span className="text-[48px] font-extrabold text-[#1a1a1a] leading-none">{P.freePrice}</span>
              </div>
              <p className="text-[16px] text-neutral-600 leading-relaxed">{P.freeDesc}</p>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {P.freeFeatures.map((f) => (
                <li key={f.text} className="flex items-center gap-3">
                  {f.included ? <CheckIcon /> : <CrossIcon />}
                  <span className={`text-[15px] ${f.included ? "text-[#1a1a1a]" : "text-neutral-400"}`}>{f.text}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/signup"
              className="block text-center font-bold text-[16px] px-6 py-4 rounded-xl border-2 border-neutral-200 text-[#1a1a1a] hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              {P.freeCta}
            </Link>
            <p className="text-center text-[13px] text-neutral-400 mt-3">{P.freeCtaNote}</p>
          </div>

          {/* Pro */}
          <div className="rounded-2xl border-2 border-[rgb(255,55,1)] shadow-xl shadow-orange-100 p-8 flex flex-col relative">
            <div className="mb-6">
              <p className="text-[15px] font-semibold text-neutral-500 uppercase tracking-widest mb-2">{P.proName}</p>
              <div className="flex items-end gap-1 mb-1">
                <span className="text-[48px] font-extrabold text-[#1a1a1a] leading-none">${proPrice}</span>
                <span className="text-[16px] text-neutral-500 mb-2">/ {proPeriod}</span>
              </div>
              {yearly && (
                <p className="text-[13px] text-neutral-400 mb-3">{P.proBilledYearly}</p>
              )}
              <p className="text-[16px] text-neutral-600 leading-relaxed">{P.proDesc}</p>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {P.proFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <CheckIcon />
                  <span className="text-[15px] text-[#1a1a1a]">{f}</span>
                </li>
              ))}
            </ul>
            <Link
              href={proHref}
              className="block text-center font-bold text-[16px] px-6 py-4 rounded-xl bg-[rgb(255,55,1)] text-white hover:bg-[rgb(230,48,0)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              {P.proCta}
            </Link>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-neutral-50 py-20 px-6">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-[30px] font-extrabold text-[#1a1a1a] mb-8">{P.faqHeading}</h2>
            <FaqAccordion items={P.faq} />
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
