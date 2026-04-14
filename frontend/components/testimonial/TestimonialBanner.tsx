"use client";

import { useT } from "@/lib/i18n";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "tmn_v1";
const MAX_DISMISSALS = 2;

interface StoredState {
  dismissed: number;
  userId: string;
}

function getStored(userId: string): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { dismissed: 0, userId };
    const parsed: StoredState = JSON.parse(raw);
    // Reset count if a different user is logged in
    if (parsed.userId !== userId) return { dismissed: 0, userId };
    return parsed;
  } catch {
    return { dismissed: 0, userId };
  }
}

function setStored(state: StoredState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

type Step = "banner" | "rating" | "low_rating" | "text" | "success";

export default function TestimonialBanner() {
  const T = useT();
  const { data: session, status } = useSession();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState<Step>("banner");
  const [rating, setRating] = useState<number | null>(null);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPaid, setIsPaid] = useState(false);

  useEffect(() => {
    if (status !== "authenticated" || !session?.accessToken || !session.user?.email) return;

    const userId = session.user.email;
    const stored = getStored(userId);
    if (stored.dismissed >= MAX_DISMISSALS) return;

    fetch(`${apiUrl}/api/v1/testimonials/me/status`, {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.has_submitted && data.qualifies) {
          setVisible(true);
        }
      })
      .catch(() => {});

    fetch(`${apiUrl}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    })
      .then((r) => r.json())
      .then((data) => {
        setIsPaid(data.subscription_status === "paid");
      })
      .catch(() => {});
  }, [status, session, apiUrl]);

  function dismiss() {
    const userId = session?.user?.email ?? "";
    const stored = getStored(userId);
    setStored({ ...stored, dismissed: stored.dismissed + 1 });
    setVisible(false);
  }

  function handleRatingSelect(r: number) {
    setRating(r);
    if (r < 3) {
      setStep("low_rating");
    } else {
      setStep("text");
    }
  }

  async function submit() {
    if (!rating) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`${apiUrl}/api/v1/testimonials`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify({ rating, text: text.trim() || null, consent }),
      });
      if (res.status === 409) {
        setError(T.testimonial.errorAlready);
        return;
      }
      if (!res.ok) throw new Error();
      setStep("success");
      // Mark as submitted in localStorage so we never show again
      const userId = session?.user?.email ?? "";
      setStored({ dismissed: MAX_DISMISSALS, userId });
    } catch {
      setError(T.testimonial.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  }

  if (!visible) return null;

  const displayRating = hoveredRating ?? rating;

  // -------------------------------------------------------------------------
  // Banner (collapsed state)
  // -------------------------------------------------------------------------
  if (step === "banner") {
    return (
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-30 w-full max-w-sm px-4">
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-white border-2 border-neutral-200 shadow-lg px-4 py-3">
          <div className="min-w-0">
            <p className="text-[14px] font-bold text-neutral-900 truncate">
              {T.testimonial.bannerTitle}
            </p>
            <p className="text-[12px] text-neutral-500">{T.testimonial.bannerBody}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setStep("rating")}
              className="rounded-xl bg-[rgb(255,55,1)] px-3 py-1.5 text-[13px] font-bold text-white hover:bg-[rgb(230,48,0)] transition-all active:scale-95"
            >
              {T.testimonial.bannerCta}
            </button>
            <button
              onClick={dismiss}
              className="text-neutral-400 hover:text-neutral-600 transition-colors"
              aria-label="Dismiss"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // Modal (all steps after banner)
  // -------------------------------------------------------------------------
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/50" onClick={step === "success" ? () => setVisible(false) : dismiss} />
      <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl p-8">
        {/* Close button */}
        {step !== "success" && (
          <button
            onClick={dismiss}
            className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 transition-colors"
            aria-label="Close"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        )}

        {/* Step: rating */}
        {step === "rating" && (
          <>
            <h2 className="text-[20px] font-extrabold text-neutral-900 mb-6">
              {T.testimonial.step1Title}
            </h2>
            <div className="flex gap-3 justify-center">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onMouseEnter={() => setHoveredRating(n)}
                  onMouseLeave={() => setHoveredRating(null)}
                  onClick={() => handleRatingSelect(n)}
                  aria-label={`${n} star${n !== 1 ? "s" : ""}`}
                  className="transition-transform hover:scale-110 active:scale-95"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width={40}
                    height={40}
                    fill={displayRating !== null && n <= displayRating ? "#f59e0b" : "none"}
                    stroke={displayRating !== null && n <= displayRating ? "#f59e0b" : "#d1d5db"}
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                    />
                  </svg>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Step: low rating thanks */}
        {step === "low_rating" && (
          <div className="text-center py-4">
            <div className="text-4xl mb-4">🙏</div>
            <h2 className="text-[20px] font-extrabold text-neutral-900 mb-2">
              {T.testimonial.lowRatingTitle}
            </h2>
            <p className="text-[15px] text-neutral-500">{T.testimonial.lowRatingBody}</p>
            <button
              onClick={() => setVisible(false)}
              className="mt-6 rounded-xl bg-neutral-100 px-5 py-2.5 text-[14px] font-semibold text-neutral-700 hover:bg-neutral-200 transition-all"
            >
              Close
            </button>
          </div>
        )}

        {/* Step: text + consent */}
        {step === "text" && (
          <>
            <h2 className="text-[20px] font-extrabold text-neutral-900 mb-4">
              {T.testimonial.step2Title}
            </h2>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={T.testimonial.step2Placeholder}
              rows={4}
              className="w-full rounded-xl border-2 border-neutral-200 px-4 py-3 text-[14px] text-neutral-800 placeholder-neutral-400 focus:border-[rgb(255,55,1)] outline-none resize-none transition-colors mb-4"
            />
            <label className="flex items-start gap-3 cursor-pointer mb-6">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-neutral-300 accent-[rgb(255,55,1)] cursor-pointer"
              />
              <span className="text-[14px] text-neutral-700">
                {T.testimonial.consentLabel}
              </span>
            </label>
            {error && <p className="text-[13px] text-red-600 mb-3">{error}</p>}
            <button
              onClick={submit}
              disabled={!text.trim() || submitting}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-5 py-3 text-[15px] font-bold text-white hover:bg-[rgb(230,48,0)] transition-all disabled:opacity-50 active:scale-95"
            >
              {submitting ? T.testimonial.submitting : T.testimonial.submitCta}
            </button>
          </>
        )}

        {/* Step: success */}
        {step === "success" && (
          <div className="text-center py-4">
            <div className="text-4xl mb-4">🎉</div>
            <h2 className="text-[20px] font-extrabold text-neutral-900 mb-2">
              {T.testimonial.successTitle}
            </h2>
            <p className="text-[15px] text-neutral-500">
              {isPaid ? T.testimonial.successBodyPaid : T.testimonial.successBody}
            </p>
            <button
              onClick={() => setVisible(false)}
              className="mt-6 rounded-xl bg-neutral-100 px-5 py-2.5 text-[14px] font-semibold text-neutral-700 hover:bg-neutral-200 transition-all"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
