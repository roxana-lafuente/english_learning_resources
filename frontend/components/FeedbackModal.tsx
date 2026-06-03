"use client";

import { useT } from "@/lib/i18n";
import { useSession } from "next-auth/react";
import { apiFetch } from "@/lib/apiFetch";
import { useState } from "react";

type FeedbackSource = "voluntary" | "cancellation" | "trial_end";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  source?: FeedbackSource;
}

export default function FeedbackModal({ isOpen, onClose, source = "voluntary" }: Props) {
  const T = useT();
  const { data: session } = useSession();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

  const [rating, setRating] = useState<number | null>(null);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [missingFeatures, setMissingFeatures] = useState("");
  const [whatDidntWork, setWhatDidntWork] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function reset() {
    setRating(null);
    setHoveredRating(null);
    setMissingFeatures("");
    setWhatDidntWork("");
    setSubmitting(false);
    setSubmitted(false);
    setError(null);
  }

  function handleClose() {
    reset();
    onClose();
  }

  async function submit() {
    if (!rating) return;
    setSubmitting(true);
    setError(null);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (session?.accessToken) {
        headers["Authorization"] = `Bearer ${session.accessToken}`;
      }
      const res = await apiFetch(`${apiUrl}/api/v1/feedback`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          rating,
          missing_features: missingFeatures.trim() || null,
          what_didnt_work: whatDidntWork.trim() || null,
          source,
        }),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
      setTimeout(() => {
        handleClose();
      }, 2000);
    } catch {
      setError(T.feedback.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  }

  if (!isOpen) return null;

  const displayRating = hoveredRating ?? rating;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/50" onClick={handleClose} />
      <div className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl p-8">
        {submitted ? (
          <div className="text-center py-6">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-[22px] font-extrabold text-neutral-900 mb-2">
              {T.feedback.successTitle}
            </h2>
            <p className="text-[16px] text-neutral-500">{T.feedback.successBody}</p>
          </div>
        ) : (
          <>
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 transition-colors"
              aria-label="Close"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            </button>

            <h2 className="text-[22px] font-extrabold text-neutral-900 mb-1">
              {T.feedback.title}
            </h2>
            <p className="text-[15px] text-neutral-500 mb-6">{T.feedback.subtitle}</p>

            {/* Rating */}
            <div className="mb-6">
              <p className="text-[14px] font-semibold text-neutral-700 mb-3">
                {T.feedback.ratingLabel}
                <span className="text-red-500 ml-0.5">*</span>
              </p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onMouseEnter={() => setHoveredRating(n)}
                    onMouseLeave={() => setHoveredRating(null)}
                    onClick={() => setRating(n)}
                    aria-label={T.feedback.ratingLabels[n - 1]}
                    className="text-4xl transition-transform hover:scale-110 active:scale-95"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width={36}
                      height={36}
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
              {displayRating && (
                <p className="text-[13px] text-neutral-500 mt-1">
                  {T.feedback.ratingLabels[displayRating - 1]}
                </p>
              )}
            </div>

            {/* Missing features */}
            <div className="mb-4">
              <label className="block text-[14px] font-semibold text-neutral-700 mb-1">
                {T.feedback.missingLabel}
              </label>
              <textarea
                value={missingFeatures}
                onChange={(e) => setMissingFeatures(e.target.value)}
                placeholder={T.feedback.missingPlaceholder}
                rows={2}
                className="w-full rounded-xl border-2 border-neutral-200 px-4 py-2 text-[14px] text-neutral-800 placeholder-neutral-400 focus:border-[rgb(255,55,1)] outline-none resize-none transition-colors"
              />
            </div>

            {/* What didn't work */}
            <div className="mb-6">
              <label className="block text-[14px] font-semibold text-neutral-700 mb-1">
                {T.feedback.didntWorkLabel}
              </label>
              <textarea
                value={whatDidntWork}
                onChange={(e) => setWhatDidntWork(e.target.value)}
                placeholder={T.feedback.didntWorkPlaceholder}
                rows={2}
                className="w-full rounded-xl border-2 border-neutral-200 px-4 py-2 text-[14px] text-neutral-800 placeholder-neutral-400 focus:border-[rgb(255,55,1)] outline-none resize-none transition-colors"
              />
            </div>

            {error && (
              <p className="text-[13px] text-red-600 mb-3">{error}</p>
            )}

            <div className="flex gap-3">
              <button
                onClick={submit}
                disabled={!rating || submitting}
                className="flex-1 rounded-xl bg-[rgb(255,55,1)] px-5 py-2.5 text-[15px] font-bold text-white hover:bg-[rgb(230,48,0)] transition-all disabled:opacity-50 active:scale-95"
              >
                {submitting ? T.feedback.submitting : T.feedback.submit}
              </button>
              <button
                onClick={handleClose}
                className="rounded-xl border-2 border-neutral-200 px-4 py-2.5 text-[14px] font-semibold text-neutral-600 hover:border-neutral-300 transition-all"
              >
                {T.feedback.skip}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
