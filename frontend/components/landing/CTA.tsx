import Link from "next/link";

export default function CTA() {
  return (
    <section id="pricing" className="bg-[rgb(255,55,1)] py-28 px-6">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-[44px] font-extrabold text-white mb-8 leading-tight">
          Ready to join the developers leading in English?
        </h2>
        <p className="text-[20px] text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
          Join 2,500+ Spanish and Italian-speaking developers already using
          Lingua-e to advance their careers.
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Link
            href="/signup"
            className="rounded-xl bg-white px-10 py-5 text-[20px] font-bold text-[rgb(255,55,1)] shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Start free trial
          </Link>
          <Link
            href="/pricing"
            className="rounded-xl border-2 border-white/30 px-10 py-5 text-[20px] font-bold text-white hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            See pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
