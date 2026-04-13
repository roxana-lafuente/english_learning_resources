"use client";

import { useT } from "@/lib/i18n";
import Link from "next/link";

export default function CTA() {
  const T = useT();

  return (
    <section id="pricing" className="bg-[rgb(255,55,1)] py-28 px-6">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-[44px] font-extrabold text-white mb-8 leading-tight">
          {T.cta.heading}
        </h2>
        <p className="text-[20px] text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
          {T.cta.subheading}
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Link
            href="/signup"
            className="rounded-xl bg-white px-10 py-5 text-[20px] font-bold text-[rgb(255,55,1)] shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
          >
            {T.cta.startFree}
          </Link>
          <Link
            href="/pricing"
            className="rounded-xl border-2 border-white/30 px-10 py-5 text-[20px] font-bold text-white hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            {T.cta.seePricing}
          </Link>
        </div>
      </div>
    </section>
  );
}
