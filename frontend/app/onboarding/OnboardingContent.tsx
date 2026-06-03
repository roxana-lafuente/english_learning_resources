"use client";

import IconBadge from "@/components/IconBadge";
import LevelTestContent from "@/app/english-for-developers-level-test/LevelTestContent";
import { useT } from "@/lib/i18n";
import { signOut, useSession } from "next-auth/react";
import { apiFetch } from "@/lib/apiFetch";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { ResultLevel } from "@/app/english-for-developers-level-test/algorithm";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Screen = "loading" | "choose" | "level_test";

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function OnboardingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const T = useT();
  const [screen, setScreen] = useState<Screen>("loading");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

  // Check if user already has a level — skip onboarding if so
  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated") return;

    apiFetch(`${apiUrl}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    })
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((user) => {
        if (user.level) {
          router.replace("/learn");
        } else {
          setScreen("choose");
        }
      })
      .catch(() => setScreen("choose")); // on error, show onboarding anyway
  }, [status, session, router, apiUrl]);

  async function setLevel(level: string) {
    setSaving(true);
    setError(null);
    try {
      const res = await apiFetch(`${apiUrl}/api/v1/users/me`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.accessToken}`,
        },
        body: JSON.stringify({ level }),
      });
      if (!res.ok) throw new Error();
      router.push("/learn");
    } catch {
      setError(T.onboarding.error);
      setSaving(false);
    }
  }

  function handleLevelTestComplete(_level: ResultLevel) {
    // Level already saved to account by LevelTestContent via POST /level-test/result
    router.push("/learn");
  }

  const firstName =
    session?.user?.name?.split(" ")[0] ??
    session?.user?.email?.split("@")[0] ??
    "there";

  // -------------------------------------------------------------------------
  // Loading / redirecting
  // -------------------------------------------------------------------------

  if (screen === "loading") {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f8f5f0]">
        <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
      </main>
    );
  }

  // -------------------------------------------------------------------------
  // Level test (embedded)
  // -------------------------------------------------------------------------

  if (screen === "level_test") {
    return (
      <LevelTestContent
        skipIntro
        onComplete={handleLevelTestComplete}
      />
    );
  }

  // -------------------------------------------------------------------------
  // Choose screen
  // -------------------------------------------------------------------------

  return (
    <main className="min-h-screen bg-[#f8f5f0] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-neutral-900 mb-3">
            {T.onboarding.welcomeUser(firstName)}
          </h1>
          <p className="text-[17px] text-neutral-500">
            {T.onboarding.letsSetUp}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <button
            onClick={() => setLevel("A1")}
            disabled={saving}
            className="group flex flex-col items-start gap-3 rounded-2xl bg-white border-2 border-transparent hover:border-[rgb(255,55,1)] p-7 text-left shadow-sm transition-all hover:shadow-md hover:scale-[1.02] active:scale-[0.98] duration-200 disabled:opacity-60"
          >
            <IconBadge>
              <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2-8 2 2-3 7-3 7-3C19 1 10 1 8 8c0 0-1.29 3.54-1 6.17C7.79 11.4 10.23 8.5 17 8z"/>
              </svg>
            </IconBadge>
            <div>
              <p className="text-xl font-bold text-neutral-900 mb-1">
                {T.onboarding.startScratch}
              </p>
              <p className="text-[15px] text-neutral-500 leading-relaxed">
                {T.onboarding.startScratchDesc}
              </p>
            </div>
          </button>

          <button
            onClick={() => setScreen("level_test")}
            disabled={saving}
            className="group flex flex-col items-start gap-3 rounded-2xl bg-white border-2 border-transparent hover:border-[rgb(255,55,1)] p-7 text-left shadow-sm transition-all hover:shadow-md hover:scale-[1.02] active:scale-[0.98] duration-200 disabled:opacity-60"
          >
            <IconBadge>
              <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
            </IconBadge>
            <div>
              <p className="text-xl font-bold text-neutral-900 mb-1">
                {T.onboarding.knowEnglish}
              </p>
              <p className="text-[15px] text-neutral-500 leading-relaxed">
                {T.onboarding.knowEnglishDesc}
              </p>
            </div>
          </button>
        </div>

        {error && (
          <p className="mt-6 text-center text-sm text-red-500">{error}</p>
        )}

        <p className="mt-8 text-center text-sm text-neutral-400">
          Wrong account?{" "}
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="underline hover:text-neutral-600 transition-colors"
          >
            Sign out
          </button>
        </p>
      </div>
    </main>
  );
}
