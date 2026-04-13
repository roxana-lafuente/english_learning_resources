"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function WelcomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleContinue() {
    if (!session) return;
    setPending(true);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    await fetch(`${apiUrl}/api/v1/users/me`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session?.accessToken}`,
      },
      body: JSON.stringify({ native_language: "es" }),
    });

    router.push("/learn");
  }

  if (status === "loading") return null;

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f8f5f0] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          Welcome!
        </h1>
        <p className="text-neutral-500 mb-8 text-[15px]">
          You are ready to start learning English. We will show you translations in Spanish to help you along the way.
        </p>

        <button
          type="button"
          disabled={pending}
          onClick={handleContinue}
          className="w-full rounded-xl bg-[rgb(255,55,1)] px-5 py-3 text-[15px] font-semibold text-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:hover:scale-100"
        >
          {pending ? "Saving…" : "Get started"}
        </button>
      </div>
    </main>
  );
}
