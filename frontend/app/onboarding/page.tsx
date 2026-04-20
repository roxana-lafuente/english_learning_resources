"use client";

import IconBadge from "@/components/IconBadge";
import { useT } from "@/lib/i18n";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Screen = "loading" | "choose" | "pick_level";

type Level = {
  code: string;
  label: string;
  description: string;
  comingSoon?: boolean;
  premiumOnly?: boolean;
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function OnboardingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const T = useT();
  const [screen, setScreen] = useState<Screen>("loading");
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [comingSoonShown, setComingSoonShown] = useState(false);
  const [premiumNoticeShown, setPremiumNoticeShown] = useState(false);
  const [isFree, setIsFree] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

  const LEVELS: Level[] = [
    { code: "A1", label: `A1 — ${T.onboarding.cefrLabels.A1}`, description: T.onboarding.levelDescriptions.A1 },
    { code: "A2", label: `A2 — ${T.onboarding.cefrLabels.A2}`, description: T.onboarding.levelDescriptions.A2, premiumOnly: isFree },
    { code: "B1", label: `B1 — ${T.onboarding.cefrLabels.B1}`, description: T.onboarding.levelDescriptions.B1, comingSoon: true },
    { code: "B2", label: `B2 — ${T.onboarding.cefrLabels.B2}`, description: T.onboarding.levelDescriptions.B2, comingSoon: true },
    { code: "C1", label: `C1 — ${T.onboarding.cefrLabels.C1}`, description: T.onboarding.levelDescriptions.C1, comingSoon: true },
    { code: "C2", label: `C2 — ${T.onboarding.cefrLabels.C2}`, description: T.onboarding.levelDescriptions.C2, comingSoon: true },
  ];

  // Check if user already has a level — skip onboarding if so
  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated") return;

    fetch(`${apiUrl}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    })
      .then((r) => r.json())
      .then((user) => {
        if (user.level) {
          router.replace("/learn");
        } else {
          setIsFree(user.subscription_status === "free");
          setScreen("choose");
        }
      })
      .catch(() => setScreen("choose")); // on error, show onboarding anyway
  }, [status, session, router, apiUrl]);

  async function setLevel(level: string) {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`${apiUrl}/api/v1/users/me`, {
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
  // Choose screen
  // -------------------------------------------------------------------------

  if (screen === "choose") {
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
              onClick={() => setScreen("pick_level")}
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
        </div>
      </main>
    );
  }

  // -------------------------------------------------------------------------
  // Pick level screen
  // -------------------------------------------------------------------------

  return (
    <main className="min-h-screen bg-[#f8f5f0] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <button
          onClick={() => setScreen("choose")}
          className="mb-8 flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-neutral-800 transition-colors"
        >
          {T.onboarding.back}
        </button>

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-neutral-900 mb-3">
            {T.onboarding.whatsYourLevel}
          </h1>
          <p className="text-[17px] text-neutral-500">
            {T.onboarding.pickLevel}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {LEVELS.map((lvl) => (
            <button
              key={lvl.code}
              onClick={() => {
                if (lvl.comingSoon) {
                  setComingSoonShown(true);
                  setPremiumNoticeShown(false);
                  setSelectedLevel(null);
                } else if (lvl.premiumOnly) {
                  setPremiumNoticeShown(true);
                  setComingSoonShown(false);
                  setSelectedLevel(null);
                } else {
                  setComingSoonShown(false);
                  setPremiumNoticeShown(false);
                  setSelectedLevel(lvl.code);
                }
              }}
              className={`flex flex-col items-start gap-1 rounded-2xl border-2 p-5 text-left transition-all ${
                lvl.comingSoon || lvl.premiumOnly
                  ? "border-neutral-200 bg-neutral-50 opacity-60 cursor-default"
                  : selectedLevel === lvl.code
                  ? "border-[rgb(255,55,1)] bg-orange-50"
                  : "border-neutral-200 bg-white hover:border-[rgb(255,55,1)]"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`text-lg font-bold ${
                    lvl.comingSoon || lvl.premiumOnly
                      ? "text-neutral-400"
                      : selectedLevel === lvl.code
                      ? "text-[rgb(255,55,1)]"
                      : "text-neutral-900"
                  }`}
                >
                  {lvl.label}
                </span>
                {lvl.comingSoon && (
                  <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                    {T.onboarding.comingSoon}
                  </span>
                )}
                {lvl.premiumOnly && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-700 uppercase tracking-wide">
                    {T.onboarding.premiumOnly}
                  </span>
                )}
              </div>
              <span className="text-sm text-neutral-500">{lvl.description}</span>
            </button>
          ))}
        </div>

        {comingSoonShown && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
            {T.onboarding.comingSoonNotice}
          </div>
        )}

        {premiumNoticeShown && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
            {T.onboarding.premiumOnlyNotice}{" "}
            <a href="/pricing" className="font-semibold underline hover:no-underline">
              Upgrade
            </a>
          </div>
        )}

        {error && (
          <p className="mb-4 text-center text-sm text-red-500">{error}</p>
        )}

        <button
          onClick={() => selectedLevel && setLevel(selectedLevel)}
          disabled={!selectedLevel || saving}
          className="w-full rounded-xl bg-[rgb(255,55,1)] px-5 py-4 text-[16px] font-semibold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-40"
        >
          {saving ? T.onboarding.saving : T.onboarding.confirmLevel}
        </button>
      </div>
    </main>
  );
}
