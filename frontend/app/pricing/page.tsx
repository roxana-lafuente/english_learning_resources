import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

const PLANS = [
  {
    name: "Free",
    price: 0,
    period: null,
    description: "Get started and see if Lingua-e works for you.",
    cta: "Start for free",
    ctaHref: "/signup",
    highlighted: false,
    features: [
      { text: "Access to 3 topics", included: true },
      { text: "Up to 20 exercises per month", included: true },
      { text: "Instant feedback in Spanish", included: true },
      { text: "CEFR level tracking", included: true },
      { text: "All topics and learning paths", included: false },
      { text: "Unlimited exercises", included: false },
      { text: "Mock technical interviews", included: false },
    ],
  },
  {
    name: "Pro",
    price: 20,
    period: "month",
    description: "Full access to every topic and exercise. The complete learning experience.",
    cta: "Get Pro",
    ctaHref: "/signup?plan=pro",
    highlighted: true,
    badge: "Most popular",
    features: [
      { text: "Access to all topics", included: true },
      { text: "Unlimited exercises", included: true },
      { text: "Instant feedback in Spanish", included: true },
      { text: "CEFR level tracking", included: true },
      { text: "Progress and streak tracking", included: true },
      { text: "Leaderboard access", included: true },
      { text: "Mock technical interviews", included: false },
    ],
  },
  {
    name: "Premium",
    price: 100,
    period: "month",
    description: "Everything in Pro, plus live mock interviews with a real person to prepare you for the real thing.",
    cta: "Get Premium",
    ctaHref: "/signup?plan=premium",
    highlighted: false,
    features: [
      { text: "Everything in Pro", included: true },
      { text: "Monthly mock technical interview", included: true },
      { text: "1:1 session with a real interviewer", included: true },
      { text: "Personalised feedback after each session", included: true },
      { text: "Interview recording to review later", included: true },
      { text: "Priority support", included: true },
    ],
  },
];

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

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">

        {/* Hero */}
        <div className="py-24 px-6 text-center">
          <h1 className="text-[48px] font-extrabold text-[#1a1a1a] mb-4">
            English for Developers
          </h1>
          <p className="text-[20px] text-neutral-600 max-w-xl mx-auto">
            Start free. Upgrade when you are ready. No hidden fees.
          </p>
        </div>

        {/* Cards */}
        <div className="mx-auto max-w-6xl px-6 pb-28 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border-2 p-8 flex flex-col ${
                plan.highlighted
                  ? "border-[rgb(255,55,1)] shadow-xl shadow-orange-100 relative"
                  : "border-neutral-200"
              }`}
            >
              {"badge" in plan && plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[rgb(255,55,1)] text-white text-[13px] font-bold px-4 py-1.5 rounded-full">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <p className="text-[15px] font-semibold text-neutral-500 uppercase tracking-widest mb-2">
                  {plan.name}
                </p>
                <div className="flex items-end gap-1 mb-3">
                  {plan.price === 0 ? (
                    <span className="text-[48px] font-extrabold text-[#1a1a1a] leading-none">Free</span>
                  ) : (
                    <>
                      <span className="text-[48px] font-extrabold text-[#1a1a1a] leading-none">${plan.price}</span>
                      <span className="text-[16px] text-neutral-500 mb-2">/ {plan.period}</span>
                    </>
                  )}
                </div>
                <p className="text-[16px] text-neutral-600 leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3">
                    {feature.included ? <CheckIcon /> : <CrossIcon />}
                    <span className={`text-[15px] ${feature.included ? "text-[#1a1a1a]" : "text-neutral-400"}`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.ctaHref}
                className={`block text-center font-bold text-[16px] px-6 py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                  plan.highlighted
                    ? "bg-[rgb(255,55,1)] text-white hover:bg-[rgb(230,48,0)]"
                    : "border-2 border-neutral-200 text-[#1a1a1a] hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)]"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ / reassurance */}
        <div className="bg-neutral-50 py-20 px-6">
          <div className="mx-auto max-w-2xl space-y-8">
            <h2 className="text-[30px] font-extrabold text-[#1a1a1a]">Good to know</h2>
            {[
              {
                q: "Can I cancel anytime?",
                a: "Yes. No contracts, no cancellation fees. Cancel from your account settings whenever you want.",
              },
              {
                q: "What counts as a mock interview?",
                a: "A 45-minute live session with a real English-speaking interviewer. You will practice technical questions, behavioural questions, and get detailed feedback at the end.",
              },
              {
                q: "Can I switch plans?",
                a: "Absolutely. Upgrade or downgrade at any time. Changes take effect at the start of your next billing cycle.",
              },
              {
                q: "Is there a free trial for Pro?",
                a: "The Free plan lets you explore the app with no time limit. When you are ready for more, upgrading to Pro unlocks everything instantly.",
              },
            ].map(({ q, a }) => (
              <div key={q}>
                <p className="text-[18px] font-bold text-[#1a1a1a] mb-1">{q}</p>
                <p className="text-[16px] text-neutral-600 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
