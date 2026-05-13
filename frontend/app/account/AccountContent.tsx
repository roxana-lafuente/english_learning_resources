"use client";

import FeedbackModal from "@/components/FeedbackModal";
import Header from "@/components/layout/Header";
import { CEFR_LEVELS } from "@/lib/cefr";
import { useSkipListening, useT } from "@/lib/i18n";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type UserProfile = {
  id: string;
  email: string;
  name: string | null;
  level: string | null;
  native_language: string | null;
  subscription_status: string;
  notifications_enabled: boolean;
};

type ReferralStats = {
  referral_code: string;
  referral_link: string;
  total_referred: number;
  total_rewarded: number;
};

const AVAILABLE_LEVELS = CEFR_LEVELS.filter((l) =>
  ["A1", "A2", "B1", "B2"].includes(l.code)
);


// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function AccountPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  const T = useT();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [referralStats, setReferralStats] = useState<ReferralStats | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);
  const [nextBillingDate, setNextBillingDate] = useState<string | null>(null);
  const [cancelsAt, setCancelsAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [nameInput, setNameInput] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [savingName, setSavingName] = useState(false);
  const [savingNotif, setSavingNotif] = useState(false);
  const [skipListening, setSkipListening] = useSkipListening();
  const [savingLevel, setSavingLevel] = useState(false);
  const [levelSuccess, setLevelSuccess] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated" || !session?.accessToken) return;

    const headers = { Authorization: `Bearer ${session.accessToken}` };

    Promise.all([
      fetch(`${apiUrl}/api/v1/auth/me`, { headers }).then((r) => {
        if (r.status === 401) throw Object.assign(new Error("unauthorized"), { status: 401 });
        if (!r.ok) throw new Error();
        return r.json();
      }),
      fetch(`${apiUrl}/api/v1/payments/subscription/info`, { headers }).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch(`${apiUrl}/api/v1/referrals/me`, { headers }).then((r) =>
        r.ok ? r.json() : null
      ),
    ])
      .then(([profileData, subInfo, refStats]) => {
        setProfile(profileData);
        setNameInput(profileData.name ?? session?.user?.name ?? session?.user?.email?.split("@")[0] ?? "");
        if (subInfo?.next_billing_date) {
          setNextBillingDate(
            new Date(subInfo.next_billing_date).toLocaleDateString(undefined, {
              year: "numeric", month: "long", day: "numeric",
            })
          );
        }
        if (subInfo?.cancels_at) {
          setCancelsAt(
            new Date(subInfo.cancels_at).toLocaleDateString(undefined, {
              year: "numeric", month: "long", day: "numeric",
            })
          );
        }
        if (refStats) {
          setReferralStats(refStats as ReferralStats);
        }
      })
      .catch((err: unknown) => {
        if (err instanceof Error && (err as Error & { status?: number }).status === 401) {
          signOut({ redirect: false }).then(() => router.replace("/login"));
          return;
        }
        setError(T.account.couldNotLoad);
      })
      .finally(() => setLoading(false));
  }, [status, session?.accessToken, session?.user?.email, session?.user?.name, apiUrl, router]);

  async function patch(body: Partial<UserProfile>) {
    const res = await fetch(`${apiUrl}/api/v1/users/me`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session?.accessToken}`,
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error();
    return res.json() as Promise<UserProfile>;
  }

  async function saveName() {
    if (!profile || !nameInput.trim()) return;
    setSavingName(true);
    try {
      const updated = await patch({ name: nameInput.trim() });
      setProfile(updated);
      setEditingName(false);
    } catch {
      setError(T.account.couldNotUpdateName);
    } finally {
      setSavingName(false);
    }
  }

  async function toggleNotifications() {
    if (!profile) return;
    setSavingNotif(true);
    try {
      const updated = await patch({ notifications_enabled: !profile.notifications_enabled });
      setProfile(updated);
    } catch {
      setError(T.account.couldNotUpdateNotif);
    } finally {
      setSavingNotif(false);
    }
  }


  async function changeLevel(level: string) {
    if (!profile || level === profile.level) return;
    setSavingLevel(true);
    setLevelSuccess(false);
    try {
      const updated = await patch({ level: level as UserProfile["level"] });
      setProfile(updated);
      setLevelSuccess(true);
      setTimeout(() => setLevelSuccess(false), 3000);
    } catch {
      setError(T.account.couldNotUpdateLevel);
    } finally {
      setSavingLevel(false);
    }
  }

  async function cancelSubscription() {
    setCancelling(true);
    try {
      const res = await fetch(`${apiUrl}/api/v1/payments/subscription/cancel`, {
        method: "POST",
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      });
      if (!res.ok) throw new Error();
      const data = await res.json() as { access_until: string };
      setNextBillingDate(null);
      setCancelsAt(
        new Date(data.access_until).toLocaleDateString(undefined, {
          year: "numeric", month: "long", day: "numeric",
        })
      );
      setConfirmCancel(false);
      setFeedbackOpen(true);
    } catch {
      setError(T.account.couldNotCancel);
    } finally {
      setCancelling(false);
    }
  }

  async function deleteAccount() {
    setDeleting(true);
    try {
      const res = await fetch(`${apiUrl}/api/v1/users/me`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session?.accessToken}` },
      });
      if (!res.ok) throw new Error();
      await signOut({ callbackUrl: "/" });
    } catch {
      setError(T.account.couldNotDelete);
      setDeleting(false);
      setConfirmDelete(false);
    }
  }

  const isPaid = profile?.subscription_status === "paid";
  const isCancelling = isPaid && cancelsAt !== null;

  if (status === "loading" || loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center bg-[#f8f5f0]">
          <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f8f5f0] py-14 px-6">
        <div className="mx-auto max-w-2xl space-y-6">
          <div className="mb-10">
            <h1 className="text-[36px] font-extrabold text-neutral-900 mb-1">{T.account.title}</h1>
            <p className="text-[17px] text-neutral-500">{T.account.subtitle}</p>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 border border-red-100 px-5 py-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Profile */}
          <section className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-8">
            <h2 className="text-[18px] font-bold text-neutral-900 mb-6">{T.account.profile}</h2>
            <div className="space-y-5">
              <div>
                <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-wide mb-2">{T.account.nameLabel}</p>
                {editingName ? (
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") saveName(); if (e.key === "Escape") setEditingName(false); }}
                      autoFocus
                      className="flex-1 rounded-xl border-2 border-[rgb(255,55,1)] px-4 py-2 text-[16px] outline-none"
                    />
                    <button
                      onClick={saveName}
                      disabled={savingName || !nameInput.trim()}
                      className="rounded-xl bg-[rgb(255,55,1)] px-4 py-2 text-[14px] font-bold text-white disabled:opacity-50 hover:scale-105 active:scale-95 transition-all"
                    >
                      {savingName ? T.account.saving : T.account.save}
                    </button>
                    <button
                      onClick={() => { setEditingName(false); setNameInput(profile?.name ?? session?.user?.name ?? ""); }}
                      className="rounded-xl border-2 border-neutral-200 px-4 py-2 text-[14px] font-semibold text-neutral-600 hover:border-neutral-300 transition-all"
                    >
                      {T.account.cancel}
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    {nameInput ? (
                      <p className="text-[17px] font-medium text-neutral-900">{nameInput}</p>
                    ) : (
                      <p className="text-[17px] text-neutral-400 italic">{T.account.noName}</p>
                    )}
                    <button
                      onClick={() => setEditingName(true)}
                      className="text-[13px] font-semibold text-[rgb(255,55,1)] hover:underline"
                    >
                      {nameInput ? T.account.edit : T.account.addName}
                    </button>
                  </div>
                )}
              </div>
              <div>
                <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-wide mb-1">{T.account.emailLabel}</p>
                <p className="text-[17px] font-medium text-neutral-900">{profile?.email}</p>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-wide mb-2">{T.account.planLabel}</p>
                <div className="flex items-center gap-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[13px] font-bold ${
                    isPaid
                      ? "bg-amber-100 text-amber-800"
                      : "bg-neutral-100 text-neutral-600"
                  }`}>
                    {isPaid ? (
                      <>
                        <svg viewBox="0 0 24 24" fill="currentColor" width={13} height={13}>
                          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                        </svg>
                        {T.account.premium}
                      </>
                    ) : T.account.free}
                  </span>
                  {isPaid && !isCancelling && !confirmCancel && (
                    <button
                      className="text-[13px] font-medium text-neutral-400 hover:text-neutral-500 underline underline-offset-2 transition-colors"
                      onClick={() => setConfirmCancel(true)}
                    >
                      {T.account.cancelSubscription}
                    </button>
                  )}
                  {!isPaid && (
                    <Link
                      href="/pricing"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[rgb(255,55,1)] px-4 py-1.5 text-[13px] font-bold text-white hover:bg-[rgb(230,48,0)] transition-colors"
                    >
                      {T.account.upgradeToPro}
                    </Link>
                  )}
                </div>
                {isPaid && nextBillingDate && !confirmCancel && (
                  <p className="text-[13px] text-neutral-400 mt-2">
                    {T.account.nextBillingLabel} <span className="text-neutral-600 font-medium">{nextBillingDate}</span>
                  </p>
                )}
                {isCancelling && (
                  <p className="text-[13px] text-neutral-400 mt-2">
                    {T.account.accessUntilPrefix} <span className="text-neutral-600 font-medium">{cancelsAt}</span>.
                  </p>
                )}
                {isPaid && confirmCancel && (
                  <div className="mt-3 rounded-xl bg-neutral-50 border border-neutral-200 p-4">
                    <p className="text-[14px] font-semibold text-neutral-800 mb-3">
                      {T.account.cancelConfirmMsg}
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={cancelSubscription}
                        disabled={cancelling}
                        className="rounded-xl bg-neutral-800 px-4 py-2 text-[13px] font-bold text-white hover:bg-neutral-700 transition-all disabled:opacity-60"
                      >
                        {cancelling ? T.account.cancelling : T.account.yesCancel}
                      </button>
                      <button
                        onClick={() => setConfirmCancel(false)}
                        disabled={cancelling}
                        className="rounded-xl border-2 border-neutral-200 px-4 py-2 text-[13px] font-semibold text-neutral-600 hover:border-neutral-300 transition-all"
                      >
                        {T.account.keepSubscription}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Refer a friend */}
          <section className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-8">
            <h2 className="text-[18px] font-bold text-neutral-900 mb-2">{T.referral.sectionTitle}</h2>
            <p className="text-[15px] text-neutral-500 mb-6">{T.referral.sectionBody}</p>
            {referralStats ? (
              <>
                <div className="mb-5">
                  <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-wide mb-2">{T.referral.yourLink}</p>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      readOnly
                      value={referralStats.referral_link}
                      className="flex-1 min-w-0 rounded-xl border border-neutral-200 px-4 py-2.5 text-[14px] text-neutral-700 bg-neutral-50 select-all overflow-hidden text-ellipsis"
                      onClick={(e) => (e.target as HTMLInputElement).select()}
                    />
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(referralStats.referral_link).then(() => {
                          setLinkCopied(true);
                          setTimeout(() => setLinkCopied(false), 2000);
                        });
                      }}
                      className="shrink-0 rounded-xl bg-[rgb(255,55,1)] px-4 py-2.5 text-[14px] font-semibold text-white hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      {linkCopied ? T.referral.copied : T.referral.copyLink}
                    </button>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div>
                    <p className="text-[28px] font-extrabold text-neutral-900">{referralStats.total_referred}</p>
                    <p className="text-[13px] text-neutral-500">{T.referral.stats}</p>
                  </div>
                  <div>
                    <p className="text-[28px] font-extrabold text-[rgb(255,55,1)]">{referralStats.total_rewarded}</p>
                    <p className="text-[13px] text-neutral-500">{T.referral.converted}</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="h-16 rounded-xl bg-neutral-100 animate-pulse" />
            )}
          </section>

          {/* Change level — paid only */}
          <section className={`bg-white rounded-2xl border-2 p-8 ${isPaid ? "border-[#f8d7cc]" : "border-neutral-200 opacity-60"}`}>
            <div className="flex items-start justify-between mb-2">
              <h2 className="text-[18px] font-bold text-neutral-900">{T.account.englishLevel}</h2>
              {!isPaid && (
                <span className="flex items-center gap-1 text-[12px] font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full">
                  <svg viewBox="0 0 24 24" fill="currentColor" width={11} height={11}>
                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                  </svg>
                  {T.account.premium}
                </span>
              )}
            </div>
            <p className="text-[15px] text-neutral-500 mb-6">
              {isPaid
                ? T.account.englishLevelDescPaid
                : T.account.englishLevelDescFree}
            </p>
            {profile?.level && (
              <div className="mb-6 rounded-xl bg-neutral-50 border border-neutral-100 px-4 py-3">
                <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-wide mb-1">
                  {T.account.currentLevel}
                </p>
                <p className="text-[17px] font-semibold text-neutral-900">
                  {profile.level} ({T.cefr[profile.level as keyof typeof T.cefr] ?? profile.level})
                </p>
                {!AVAILABLE_LEVELS.some((l) => l.code === profile.level) && (
                  <p className="text-[13px] text-neutral-500 mt-1">
                    {T.account.noContentAtLevel}
                  </p>
                )}
              </div>
            )}
            <div className="grid grid-cols-2 gap-3">
              {AVAILABLE_LEVELS.map((lvl) => {
                const isComingSoon = lvl.code === "B1" || lvl.code === "B2";
                const isSelected = profile?.level === lvl.code;
                const isClickable = isPaid && !savingLevel && !isComingSoon;
                return (
                  <button
                    key={lvl.code}
                    disabled={!isClickable}
                    onClick={() => changeLevel(lvl.code)}
                    className={`rounded-xl border-2 px-4 py-3 text-left text-[15px] font-semibold transition-all ${
                      isSelected
                        ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)]"
                        : isComingSoon
                        ? "border-neutral-100 text-neutral-400 cursor-not-allowed"
                        : isPaid
                        ? "border-neutral-200 text-neutral-700 hover:border-[rgb(255,55,1)]"
                        : "border-neutral-100 text-neutral-400 cursor-not-allowed"
                    }`}
                  >
                    <span className="block">{lvl.code} ({T.cefr[lvl.code as keyof typeof T.cefr] ?? lvl.code})</span>
                    {isComingSoon && (
                      <span className="block text-[11px] font-medium text-neutral-400 mt-0.5">
                        {T.account.comingSoon}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {levelSuccess && (
              <p className="mt-4 text-sm text-emerald-600 font-medium">{T.account.levelUpdated}</p>
            )}
          </section>

          {/* Preferences */}
          <section className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-8">
            <h2 className="text-[18px] font-bold text-neutral-900 mb-6">{T.account.preferences}</h2>
            <div className="space-y-6">
              <button
                onClick={toggleNotifications}
                disabled={savingNotif}
                className="flex items-center justify-between w-full"
              >
                <div>
                  <span className="text-[16px] font-medium text-neutral-800 block text-left">{T.account.emailNotifications}</span>
                  <span className="text-[14px] text-neutral-400 block text-left">{T.account.notificationsDesc}</span>
                </div>
                <span className={`relative inline-flex h-7 w-12 shrink-0 rounded-full transition-colors duration-200 ml-4 ${
                  profile?.notifications_enabled ? "bg-[rgb(255,55,1)]" : "bg-neutral-200"
                } ${savingNotif ? "opacity-60" : ""}`}>
                  <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
                    profile?.notifications_enabled ? "translate-x-6" : "translate-x-1"
                  }`} />
                </span>
              </button>
              <div className="border-t border-neutral-100" />
              <button
                onClick={() => setSkipListening(!skipListening)}
                className="flex items-center justify-between w-full"
              >
                <div>
                  <span className="text-[16px] font-medium text-neutral-800 block text-left">{T.account.skipListening}</span>
                  <span className="text-[14px] text-neutral-400 block text-left">{T.account.skipListeningDesc}</span>
                </div>
                <span className={`relative inline-flex h-7 w-12 shrink-0 rounded-full transition-colors duration-200 ml-4 ${
                  skipListening ? "bg-[rgb(255,55,1)]" : "bg-neutral-200"
                }`}>
                  <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
                    skipListening ? "translate-x-6" : "translate-x-1"
                  }`} />
                </span>
              </button>
            </div>
          </section>
          {/* Delete account */}
          <section className="bg-white rounded-2xl border-2 border-red-100 p-8">
            <h2 className="text-[18px] font-bold text-neutral-900 mb-2">{T.account.deleteAccount}</h2>
            <p className="text-[15px] text-neutral-500 mb-6">
              {T.account.deleteAccountDesc}
            </p>
            {!confirmDelete ? (
              <button
                onClick={() => setConfirmDelete(true)}
                className="rounded-xl border-2 border-red-200 px-5 py-2.5 text-[15px] font-semibold text-red-600 hover:bg-red-50 transition-all"
              >
                {T.account.deleteMyAccount}
              </button>
            ) : (
              <div className="rounded-xl bg-red-50 border border-red-200 p-5">
                <p className="text-[15px] font-semibold text-red-800 mb-4">
                  {T.account.confirmDeleteMsg}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={deleteAccount}
                    disabled={deleting}
                    className="rounded-xl bg-red-600 px-5 py-2.5 text-[15px] font-bold text-white hover:scale-105 active:scale-95 transition-all disabled:opacity-60"
                  >
                    {deleting ? T.account.deleting : T.account.yesDelete}
                  </button>
                  <button
                    onClick={() => setConfirmDelete(false)}
                    disabled={deleting}
                    className="rounded-xl border-2 border-neutral-200 px-5 py-2.5 text-[15px] font-semibold text-neutral-600 hover:border-neutral-300 transition-all"
                  >
                    {T.account.cancel}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
      <FeedbackModal
        isOpen={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        source="cancellation"
      />
    </>
  );
}
