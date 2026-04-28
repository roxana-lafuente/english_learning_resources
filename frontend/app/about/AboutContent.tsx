"use client";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useT } from "@/lib/i18n";
import Link from "next/link";

export default function AboutContent() {
  const T = useT();
  const A = T.about;

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">

        {/* Hero */}
        <div className="bg-[#1a1a1a] py-24 px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-[rgb(255,55,1)] text-[15px] font-semibold uppercase tracking-widest mb-6">
              {A.heroBadge}
            </p>
            <h1 className="text-[40px] md:text-[52px] font-extrabold text-white leading-tight">
              {A.heroHeadline}
            </h1>
          </div>
        </div>

        {/* Body */}
        <article className="mx-auto max-w-3xl px-6 py-20 text-[18px] text-[#1a1a1a] leading-relaxed space-y-10">

          {/* Opening */}
          <div className="space-y-4">
            {A.opening.map((line) => <p key={line}>{line}</p>)}
          </div>

          <p className="text-neutral-500">{A.butInRealLife}</p>

          <div className="border-l-4 border-[rgb(255,55,1)] pl-6 space-y-3">
            {A.froze.map((line) => <p key={line}>{line}</p>)}
          </div>

          <p>{A.couldntSay}</p>

          {/* Realization */}
          <div className="pt-4">
            <h2 className="text-[28px] font-extrabold text-[#1a1a1a] mb-4">
              {A.realizationHeading}
            </h2>
            <p className="mb-4">{A.realizationP1}</p>
            <p className="mb-4">
              {A.realizationP2Before}
              <span className="font-mono text-[16px] bg-neutral-100 px-1.5 py-0.5 rounded">pull request</span>
              {", "}
              <span className="font-mono text-[16px] bg-neutral-100 px-1.5 py-0.5 rounded">bug fix</span>
              {", "}
              <span className="font-mono text-[16px] bg-neutral-100 px-1.5 py-0.5 rounded">rollout</span>
              {", "}
              <span className="font-mono text-[16px] bg-neutral-100 px-1.5 py-0.5 rounded">sprint</span>
              {", "}
              <span className="font-mono text-[16px] bg-neutral-100 px-1.5 py-0.5 rounded">feature</span>
              {A.realizationP2After}
            </p>
            <p>{A.realizationP3}</p>
          </div>

          {/* The gap */}
          <div className="bg-[rgb(255,239,234)] rounded-2xl p-8 space-y-4">
            <h2 className="text-[24px] font-extrabold text-[#1a1a1a]">
              {A.gapHeading}
            </h2>
            <p>{A.gapP1}</p>
            <p>{A.gapP2}</p>
            <p className="font-semibold">{A.gapNeed}</p>
            <ul className="space-y-2 pl-1">
              {A.gapItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-neutral-600 italic">{A.gapNote}</p>
          </div>

          {/* Why I built it */}
          <div className="pt-4">
            <h2 className="text-[28px] font-extrabold text-[#1a1a1a] mb-6">
              {A.whyHeading}
            </h2>
            <p className="mb-6">{A.whyIntro}</p>
            <ul className="space-y-3 mb-8">
              {A.whyItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-4 text-neutral-700">
              <p>{A.whyP1}</p>
              <p>{A.whyP2}</p>
              <p>
                {A.whyP3Before}
                <span className="italic font-medium text-[#1a1a1a]">{A.whyP3Quote}</span>
              </p>
            </div>
          </div>

          {/* Personal story */}
          <div className="border-t border-neutral-100 pt-10">
            <h2 className="text-[28px] font-extrabold text-[#1a1a1a] mb-4">
              {A.personalHeading}
            </h2>
            <p className="mb-4">{A.personalP1}</p>
            <p>{A.personalP2}</p>
          </div>

          {/* Not about perfection */}
          <div className="bg-[#1a1a1a] rounded-2xl p-8 text-white">
            <h2 className="text-[24px] font-extrabold mb-4">{A.perfectionHeading}</h2>
            <p className="text-neutral-400 mb-6">{A.perfectionP1}</p>
            <p className="font-semibold mb-4">{A.perfectionNeed}</p>
            <ul className="space-y-3 mb-8">
              {A.perfectionItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-neutral-400">{A.perfectionP2}</p>
          </div>

          {/* What it unlocks */}
          <div className="pt-4">
            <h2 className="text-[28px] font-extrabold text-[#1a1a1a] mb-4">
              {A.unlocksHeading}
            </h2>
            <ul className="space-y-3 mb-6">
              {A.unlocksItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <svg className="shrink-0 text-[rgb(255,55,1)]" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="13 6 19 12 13 18" />
                  </svg>
                  <span className="text-[18px]">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-neutral-600">{A.unlocksNote}</p>
          </div>

          {/* What Lingua-e is really about */}
          <div className="border-t border-neutral-100 pt-10">
            <h2 className="text-[28px] font-extrabold text-[#1a1a1a] mb-6">
              {A.reallyAboutHeading}
            </h2>
            <p className="mb-6 text-neutral-600">{A.reallyAboutIntro}</p>
            <div className="space-y-4 text-[20px] font-semibold">
              <p className="text-neutral-500">{A.reallyAboutQuote1}</p>
              <p className="text-[rgb(255,55,1)]">{A.reallyAboutQuote2}</p>
            </div>
          </div>

          <p className="text-neutral-600">{A.finalP1}</p>
          <p className="text-[20px] font-bold">{A.finalP2}</p>

          {/* CTA */}
          <div className="border-t border-neutral-100 pt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href="/signup"
              className="inline-block bg-[rgb(255,55,1)] text-white font-semibold text-[16px] px-8 py-4 rounded-full hover:bg-[rgb(230,48,0)] transition-colors text-center"
            >
              {A.ctaStart}
            </Link>
            <Link
              href="/#topics"
              className="inline-block border-2 border-neutral-200 text-[#1a1a1a] font-semibold text-[16px] px-8 py-4 rounded-full hover:border-neutral-400 transition-colors text-center"
            >
              {A.ctaTopics}
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
