"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const LANGUAGES = [
  { value: "es", label: "Spanish", native: "Español" },
  { value: "it", label: "Italian", native: "Italiano" },
];

export default function WelcomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleContinue() {
    if (!selected || !session) return;
    setPending(true);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    await fetch(`${apiUrl}/api/v1/users/me`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${(session as any).accessToken}`,
      },
      body: JSON.stringify({ native_language: selected }),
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
          What is your native language? We will use it to help you learn English.
        </p>

        <div className="flex flex-col gap-3 mb-8">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.value}
              type="button"
              onClick={() => setSelected(lang.value)}
              className={`flex items-center justify-between w-full rounded-xl border-2 px-5 py-4 text-left transition-all duration-150 ${
                selected === lang.value
                  ? "border-[rgb(255,55,1)] bg-[#fff5f2]"
                  : "border-neutral-200 hover:border-neutral-300"
              }`}
            >
              <span className="text-[16px] font-semibold text-neutral-800">
                {lang.label}
              </span>
              <span className="text-[15px] text-neutral-400">{lang.native}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={!selected || pending}
          onClick={handleContinue}
          className="w-full rounded-xl bg-[rgb(255,55,1)] px-5 py-3 text-[15px] font-semibold text-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:hover:scale-100"
        >
          {pending ? "Saving…" : "Continue"}
        </button>
      </div>
    </main>
  );
}
