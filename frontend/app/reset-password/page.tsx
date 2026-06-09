"use client";

import { useT } from "@/lib/i18n";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";

function ResetPasswordContent() {
  const T = useT();
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";

  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (newPassword !== confirm) {
      setError(T.auth.errorPasswordMatch);
      return;
    }
    setPending(true);
    setError(null);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    try {
      const res = await fetch(`${apiUrl}/api/v1/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, new_password: newPassword }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const detail =
          typeof data?.detail === "string" ? data.detail : T.auth.errorGeneric;
        if (detail === "Invalid reset link.") {
          setError(T.auth.resetPasswordInvalidToken);
        } else if (detail === "Reset link has expired.") {
          setError(T.auth.resetPasswordExpiredToken);
        } else {
          setError(T.auth.errorGeneric);
        }
        return;
      }

      router.push("/login");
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
          {T.auth.resetPasswordTitle}
        </h1>
        <p className="text-neutral-500 mb-8 text-[15px]">
          {T.auth.resetPasswordSubtitle}
        </p>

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
              htmlFor="new-password"
              className="block text-sm font-medium text-neutral-700 mb-1"
            >
              {T.auth.password}
            </label>
            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[rgb(255,55,1)] focus:border-transparent"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="block text-sm font-medium text-neutral-700 mb-1"
            >
              {T.auth.confirmPassword}
            </label>
            <input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[rgb(255,55,1)] focus:border-transparent"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-xl bg-[rgb(255,55,1)] px-5 py-3 text-[15px] font-semibold text-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:hover:scale-100"
          >
            {T.auth.resetPasswordSubmit}
          </button>
        </form>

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

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordContent />
    </Suspense>
  );
}
