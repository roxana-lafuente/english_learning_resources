"use client";

import Header from "@/components/layout/Header";
import { useT } from "@/lib/i18n";
import Link from "next/link";

export default function CheckoutFailureContent() {
  const T = useT();
  const C = T.checkout;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f8f5f0] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" width={36} height={36} className="text-red-500">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </div>
          <h1 className="text-[32px] font-extrabold text-neutral-900 mb-3">{C.failureHeading}</h1>
          <p className="text-[16px] text-neutral-500 mb-8">{C.failureBody}</p>
          <Link
            href="/pricing"
            className="inline-block bg-[rgb(255,55,1)] text-white font-bold text-[16px] px-8 py-4 rounded-full hover:bg-[rgb(230,48,0)] transition-colors"
          >
            {C.failureCta}
          </Link>
        </div>
      </main>
    </>
  );
}
