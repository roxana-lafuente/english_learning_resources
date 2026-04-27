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
];

export default function Features() {
  const T = useT();
  const features = T.features.items;

  return (
    <section className="relative bg-white py-28 px-6 overflow-hidden">
      {/* Dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,55,1,0.2) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Diffused glow — fades dots out toward the centre */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(255,255,255,0.92), transparent 80%)",
        }}
      />
      {/* Brand colour bloom — upper right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 90% 10%, rgba(255,55,1,0.1), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-6xl relative">
        <div className="text-center mb-18">
          <h2 className="text-[44px] font-extrabold text-[#1a1a1a] mb-5">
            <span className="text-[rgb(255,55,1)]">{T.features.heading.brand}</span>
            {T.features.heading.middle}
            <span className="italic underline decoration-[rgb(255,55,1)] decoration-[6px] underline-offset-4">{T.features.heading.highlight}</span>
          </h2>
          <p className="text-[20px] text-neutral-600 max-w-4xl mx-auto">
            {T.features.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-8 hover:border-[rgb(255,55,1)] hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <IconBadge>{FEATURE_ICONS[i]}</IconBadge>
                <h3 className="text-[22px] font-bold text-[#1a1a1a]">
                  {f.title}
                </h3>
              </div>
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
