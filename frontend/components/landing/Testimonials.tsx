"use client";

import { useT } from "@/lib/i18n";

export default function Testimonials() {
  const T = useT();
  const testimonials = T.testimonials.items;

  return (
    <section className="bg-[#f8d7cc] py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-[44px] font-extrabold text-[#1a1a1a] text-center mb-18 leading-tight">
          {T.testimonials.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-10 rounded-3xl shadow-sm flex flex-col"
            >
              <p className="text-[18px] text-neutral-700 leading-relaxed italic mb-8 flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[rgb(255,55,1)] text-white text-[20px] font-bold flex items-center justify-center shrink-0">
                  {t.author[0]}
                </div>
                <div>
                  <div className="font-bold text-[#1a1a1a] text-[17px]">
                    {t.author}
                  </div>
                  <div className="text-neutral-500 text-[14px]">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
