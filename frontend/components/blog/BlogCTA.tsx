"use client";

import { useT } from "@/lib/i18n";
import Link from "next/link";

export default function BlogCTA() {
  const T = useT();

  return (
    <section className="bg-[#1a1a1a] rounded-2xl p-10 text-center">
      <h2 className="text-[28px] font-extrabold text-white mb-4">
        {T.blog.ctaHeading}
      </h2>
      <p className="text-[17px] text-neutral-400 leading-relaxed mb-8 max-w-lg mx-auto">
        {T.blog.ctaBody}
      </p>
      <Link
        href="/signup"
        className="inline-block bg-[rgb(255,55,1)] text-white font-bold text-[16px] px-8 py-4 rounded-full hover:bg-[rgb(230,48,0)] transition-colors"
      >
        {T.blog.ctaButton}
      </Link>
    </section>
  );
}
