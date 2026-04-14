"use client";

import { useT } from "@/lib/i18n";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function WelcomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const T = useT();
  const [pending, setPending] = useState(false);

  async function handleContinue() {
    if (!session) return;
    setPending(true);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session?.accessToken}`,
    };

    // Claim a pending referral for OAuth users (email/password users have it captured at register)
    const pendingRef = localStorage.getItem("pending_ref");
    if (pendingRef) {
      await fetch(`${apiUrl}/api/v1/referrals/claim`, {
        method: "POST",
        headers,
        body: JSON.stringify({ referred_by: pendingRef }),
      }).catch(() => {});
      localStorage.removeItem("pending_ref");
    }

    await fetch(`${apiUrl}/api/v1/users/me`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ native_language: "es" }),
    });

    router.push("/learn");
  }

  if (status === "loading") return null;

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f8f5f0] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          {T.welcome.title}
        </h1>
        <p className="text-neutral-500 mb-8 text-[15px]">
          {T.welcome.body}
        </p>

        <button
          type="button"
          disabled={pending}
          onClick={handleContinue}
          className="w-full rounded-xl bg-[rgb(255,55,1)] px-5 py-3 text-[15px] font-semibold text-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:hover:scale-100"
        >
          {pending ? T.welcome.saving : T.welcome.getStarted}
        </button>
      </div>
    </main>
  );
}
