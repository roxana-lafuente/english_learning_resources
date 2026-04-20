"use client";

import { useCookieConsent } from "@/lib/cookie-consent";
import Link from "next/link";
import { useState } from "react";

function Toggle({
  checked,
  onChange,
  disabled,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[rgb(255,55,1)] focus:ring-offset-2 ${
        checked ? "bg-[rgb(255,55,1)]" : "bg-neutral-300"
      } ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export default function CookieBanner() {
  const { consent, acceptAll, rejectAll, updateConsent } = useCookieConsent();
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsChecked, setAnalyticsChecked] = useState(false);

  // Banner is hidden once the user has made a choice
  if (consent !== null) return null;

  const handleCustomSave = () => {
    updateConsent({ analytics: analyticsChecked });
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie preferences"
      className="fixed bottom-0 left-0 right-0 z-[200] px-4 pb-4 md:px-6 md:pb-6"
    >
      <div className="mx-auto max-w-3xl bg-white rounded-2xl border-2 border-[#f8d7cc] shadow-2xl p-6">
        {!showDetails ? (
          // ── Simple view ──────────────────────────────────────────────────
          <>
            <div className="flex items-start gap-4 mb-5">
              <div className="shrink-0 w-10 h-10 rounded-full bg-[rgb(255,239,234)] flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20} className="text-[rgb(255,55,1)]">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                </svg>
              </div>
              <div>
                <h2 className="text-[17px] font-bold text-neutral-900 mb-1">
                  We use cookies
                </h2>
                <p className="text-[14px] text-neutral-600 leading-relaxed">
                  We use essential cookies to keep you logged in, and optional analytics
                  cookies (Google Analytics, Microsoft Clarity) to understand how the app
                  is used and improve it. You can accept all, reject optional cookies, or
                  choose individually.{" "}
                  <Link href="/privacy" className="text-[rgb(255,55,1)] hover:underline font-medium">
                    Privacy Policy
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={acceptAll}
                className="flex-1 rounded-xl bg-[rgb(255,55,1)] px-4 py-3 text-[15px] font-bold text-white hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Accept all
              </button>
              <button
                onClick={rejectAll}
                className="flex-1 rounded-xl border-2 border-neutral-200 px-4 py-3 text-[15px] font-semibold text-neutral-700 hover:border-neutral-300 transition-all"
              >
                Reject optional
              </button>
              <button
                onClick={() => setShowDetails(true)}
                className="flex-1 rounded-xl border-2 border-neutral-200 px-4 py-3 text-[15px] font-semibold text-neutral-500 hover:border-neutral-300 transition-all"
              >
                Customize
              </button>
            </div>
          </>
        ) : (
          // ── Detailed view ─────────────────────────────────────────────
          <>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[17px] font-bold text-neutral-900">Cookie preferences</h2>
              <button
                onClick={() => setShowDetails(false)}
                className="text-neutral-400 hover:text-neutral-600 transition-colors"
                aria-label="Back"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width={20} height={20}>
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 mb-6">
              {/* Essential */}
              <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-neutral-50 border border-neutral-100">
                <div>
                  <p className="text-[15px] font-semibold text-neutral-900 mb-1">
                    Essential cookies
                    <span className="ml-2 text-[11px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Always on</span>
                  </p>
                  <p className="text-[13px] text-neutral-500 leading-relaxed">
                    Required to keep you logged in and navigate the app securely. Set by
                    NextAuth. Cannot be disabled.
                  </p>
                </div>
                <Toggle checked={true} onChange={() => {}} disabled />
              </div>

              {/* Analytics */}
              <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-neutral-50 border border-neutral-100">
                <div>
                  <p className="text-[15px] font-semibold text-neutral-900 mb-1">
                    Analytics cookies
                  </p>
                  <p className="text-[13px] text-neutral-500 leading-relaxed">
                    Google Analytics and Microsoft Clarity collect anonymous usage data
                    (pageviews, session recordings, heatmaps) to help us improve the app.
                    No data is sold to third parties.
                  </p>
                </div>
                <Toggle
                  checked={analyticsChecked}
                  onChange={setAnalyticsChecked}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={handleCustomSave}
                className="flex-1 rounded-xl bg-[rgb(255,55,1)] px-4 py-3 text-[15px] font-bold text-white hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Save preferences
              </button>
              <button
                onClick={acceptAll}
                className="flex-1 rounded-xl border-2 border-[rgb(255,55,1)] px-4 py-3 text-[15px] font-semibold text-[rgb(255,55,1)] hover:bg-[rgb(255,239,234)] transition-all"
              >
                Accept all
              </button>
              <button
                onClick={rejectAll}
                className="flex-1 rounded-xl border-2 border-neutral-200 px-4 py-3 text-[15px] font-semibold text-neutral-500 hover:border-neutral-300 transition-all"
              >
                Reject optional
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
