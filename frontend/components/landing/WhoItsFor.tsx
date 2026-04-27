"use client";

import { useT } from "@/lib/i18n";

export default function WhoItsFor() {
  const T = useT();
  const W = T.whoItsFor;

  return (
    <section className="bg-[#1a1a1a] py-28 px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-[44px] font-extrabold text-white mb-8">
          {W.heading.before}
          <span className="text-[rgb(255,55,1)]">{W.heading.highlight}</span>
          {W.heading.after}
        </h2>

        <ul className="space-y-4 mb-12">
          {W.items.map((item) => (
            <li key={item} className="flex items-start gap-4">
              <svg className="mt-1 shrink-0 text-[rgb(255,55,1)]" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="text-[20px] text-white">{item}</span>
            </li>
          ))}
        </ul>

        <div className="border-t border-neutral-700 pt-8 space-y-2">
          <p className="text-[18px] font-semibold text-neutral-400">{W.notFor1}</p>
          <p className="text-[18px] font-semibold text-neutral-400">{W.notFor2}</p>
        </div>
      </div>
    </section>
  );

}
