import Link from "next/link";

export default function CTA() {
  return (
    <section id="pricing" className="bg-[#ff3701] py-28 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-[48px] font-extrabold text-white mb-6 leading-tight">
          Your next promotion might just need better English.
        </h2>
        <p className="text-[21px] text-white/85 leading-relaxed mb-12 max-w-xl mx-auto">
          Start free. No credit card. No fluff. Just five minutes a day
          between your current self and the developer who speaks up in every room.
        </p>

        <Link
          href="/signup"
          className="inline-block rounded-xl bg-white px-12 py-5 text-[21px] font-bold text-[#ff3701] shadow-lg hover:bg-[rgb(255,239,234)] transition-colors"
        >
          Get started — it&apos;s free
        </Link>

        <p className="mt-6 text-[16px] text-white/60">
          Available in Spanish and Italian · Cancel anytime
        </p>
      </div>
    </section>
  );
}
