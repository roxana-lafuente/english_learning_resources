"use client";

import { useT } from "@/lib/i18n";

const STEP_NUMBERS = ["01", "02", "03", "04"];

export default function HowItWorks() {
  const T = useT();
  const steps = T.howItWorks.steps;

  return (
    <section
      id="how-it-works"
      className="py-28 px-6"
      style={{
        background:
          "radial-gradient(ellipse 55% 50% at 50% 50%, rgb(255,232,220) 0%, rgb(255,243,238) 40%, white 70%)",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-18">
          <h2 className="text-[44px] font-extrabold text-[rgb(255,55,1)] mb-5">
            {T.howItWorks.heading}
          </h2>
          <p className="text-[20px] text-neutral-600 max-w-xl mx-auto">
            {T.howItWorks.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="flex gap-6 rounded-2xl bg-white p-8 shadow-sm hover:scale-[1.02] transition-all duration-200"
            >
              <div className="text-[52px] font-extrabold text-[rgb(255,55,1)] leading-none shrink-0 select-none">
                {STEP_NUMBERS[i]}
              </div>
              <div>
                <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-3">
                  {step.title}
                </h3>
                <p className="text-[17px] text-neutral-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
