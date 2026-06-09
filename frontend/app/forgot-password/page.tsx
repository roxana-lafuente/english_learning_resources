"use client";

import { useT } from "@/lib/i18n";
import Link from "next/link";
import { useState, Suspense } from "react";

function ForgotPasswordContent() {
  const T = useT();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    try {
      await fetch(`${apiUrl}/api/v1/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      // Always show success to prevent email enumeration.
      setSent(true);
    } catch {
      setError(T.auth.errorGeneric);
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f8f5f0] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          {T.auth.forgotPasswordTitle}
        </h1>
        <p className="text-neutral-500 mb-8 text-[15px]">
          {T.auth.forgotPasswordSubtitle}
        </p>

        {sent ? (
          <div
            role="status"
            className="rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700"
          >
            {T.auth.forgotPasswordSent}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <div
                role="alert"
                className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                {T.auth.email}
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[rgb(255,55,1)] focus:border-transparent"
                placeholder={T.auth.placeholderEmail}
              />
            </div>

            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-5 py-3 text-[15px] font-semibold text-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:hover:scale-100"
            >
              {T.auth.forgotPasswordSubmit}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-neutral-500">
          <Link
            href="/login"
            className="font-semibold text-[rgb(255,55,1)] hover:underline"
          >
            {T.auth.logIn}
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function ForgotPasswordPage() {
  return (
    <Suspense>
      <ForgotPasswordContent />
    </Suspense>
  );
}
