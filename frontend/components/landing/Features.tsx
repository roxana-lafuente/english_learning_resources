"use client";

import IconBadge from "@/components/IconBadge";
import { useT } from "@/lib/i18n";

const FEATURE_ICONS = [
  // Briefcase — "built around your job"
  <svg key="briefcase" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M10 2h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2V4a2 2 0 0 1 2-2zm0 4h4V4h-4v2z" />
  </svg>,
  // Map pin — "topic-based paths"
  <svg key="mappin" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
  </svg>,
  // Lightning bolt — "exercise types / energy"
  <svg key="lightning" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M7 2v11h3v9l7-12h-4l4-8z" />
  </svg>,
  // Globe — "made for Spanish & Italian speakers"
  <svg key="globe" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
  </svg>,
  // Flame — "streak-based motivation"
  <svg key="flame" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zm-1.79 18.33c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
  </svg>,
  // Trending up — "track your CEFR level"
  <svg key="trending" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
  </svg>,
];

export default function Features() {
  const T = useT();
  const features = T.features.items;

  return (
    <section className="bg-white py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-18">
          <h2 className="text-[44px] font-extrabold text-[rgb(255,55,1)] mb-5">
            {T.features.heading}
          </h2>
          <p className="text-[20px] text-neutral-600 max-w-2xl mx-auto">
            {T.features.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="rounded-2xl border-2 border-[#f8d7cc] p-8 hover:border-[rgb(255,55,1)] hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <IconBadge>{FEATURE_ICONS[i]}</IconBadge>
              <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-3">
                {f.title}
              </h3>
              <p className="text-[17px] text-neutral-600 leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
