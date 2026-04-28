"use client";

import FeedbackModal from "@/components/FeedbackModal";
import { useLang, useT } from "@/lib/i18n";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const LANG_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
] as const;

export default function Footer() {
  const T = useT();
  const { status } = useSession();
  const { lang, setLang } = useLang();
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className={`mx-auto max-w-6xl px-6 py-16 grid grid-cols-2 gap-x-6 gap-y-10 md:gap-12 ${status !== "authenticated" ? "md:grid-cols-5" : "md:grid-cols-4"}`}>
        <div className="col-span-2 md:col-span-1">
          <div className="mb-4">
            <Image
              src="/logo.svg"
              alt="Lingua-e"
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: "auto", height: "52px" }}
            />
          </div>
          <p className="text-[16px] text-neutral-400 leading-relaxed">
            {T.footer.tagline}
          </p>
          <div className="flex gap-2 mt-4">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setLang(opt.value)}
                className={`px-3.5 py-1.5 rounded-lg border text-[13px] font-semibold transition-all ${
                  lang === opt.value
                    ? "border-[rgb(255,55,1)] bg-[rgb(255,55,1)] text-white"
                    : "border-neutral-600 text-neutral-400 hover:border-neutral-400 hover:text-neutral-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {status !== "authenticated" && (
          <div>
            <h4 className="text-[17px] font-semibold mb-4">{T.footer.product}</h4>
            <ul className="space-y-3 text-[16px] text-neutral-400">
              <li><Link href="/#how-it-works" className="hover:text-white transition-colors">{T.footer.howItWorks}</Link></li>
              <li><Link href="/#topics" className="hover:text-white transition-colors">{T.footer.topics}</Link></li>
              <li><Link href="/#pricing" className="hover:text-white transition-colors">{T.footer.pricing}</Link></li>
            </ul>
          </div>
        )}

        <div>
          <h4 className="text-[17px] font-semibold mb-4">{T.footer.company}</h4>
          <ul className="space-y-3 text-[16px] text-neutral-400">
            <li><Link href="/about" className="hover:text-white transition-colors">{T.footer.about}</Link></li>
            {status === "authenticated" && (
              <li>
                <button
                  onClick={() => setFeedbackOpen(true)}
                  className="hover:text-white transition-colors"
                >
                  {T.footer.sendFeedback}
                </button>
              </li>
            )}
            <li><Link href="/privacy" className="hover:text-white transition-colors">{T.footer.privacy}</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">{T.footer.terms}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[17px] font-semibold mb-4">{T.footer.resources}</h4>
          <ul className="space-y-3 text-[16px] text-neutral-400">
            <li><a href="https://www.udemy.com/course/daily-standup-de-0-a-master-ingles-para-programadores/?referralCode=F5C8C6115499A3825A1F" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{T.footer.udemyCourse}</a></li>
            <li><Link href="/blog" className="hover:text-white transition-colors">{T.footer.blog}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[17px] font-semibold mb-4">{T.footer.freeResources}</h4>
          <ul className="space-y-3 text-[16px] text-neutral-400">
            <li><Link href="/practice" className="hover:text-white transition-colors">{T.footer.englishPractice}</Link></li>
            <li><Link href="/english-for-developers-level-test" className="hover:text-white transition-colors">{T.footer.levelTest}</Link></li>
            <li><a href="https://freebie.lingua-e.com/listening-challenge" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{T.footer.listeningChallenge}</a></li>
            <li><a href="https://freebie.lingua-e.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{T.footer.standupGuide}</a></li>
          </ul>
        </div>

        <FeedbackModal isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} source="voluntary" />
      </div>

      <div className="border-t border-neutral-800 py-6 text-center text-[15px] text-neutral-500 space-y-2">
        <p>© {new Date().getFullYear()} Lingua-e. {T.footer.allRights}</p>
        <p>
          {T.footer.madeWith}{" "}
          <a
            href="https://www.roxanalafuente.com/?utm_source=linguae"
            className="text-neutral-400 hover:text-white transition-colors underline underline-offset-2"
          >
            Roxana Lafuente
          </a>
        </p>
      </div>
    </footer>
  );
}
