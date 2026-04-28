"use client";

import Header from "@/components/layout/Header";
import { useT } from "@/lib/i18n";
import Link from "next/link";

export default function CheckoutPendingContent() {
  const T = useT();
  const C = T.checkout;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f8f5f0] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-6">
            <svg viewBox="0 0 24 24" fill="currentColor" width={36} height={36} className="text-amber-500">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
          </div>
          <h1 className="text-[32px] font-extrabold text-neutral-900 mb-3">{C.pendingHeading}</h1>
          <p className="text-[16px] text-neutral-500 mb-8">{C.pendingBody}</p>
          <Link
            href="/learn"
            className="inline-block border-2 border-neutral-200 text-neutral-700 font-bold text-[16px] px-8 py-4 rounded-full hover:border-neutral-400 transition-colors"
          >
            {C.pendingCta}
          </Link>
        </div>
      </main>
    </>
  );
}
