"use client";

import { signInWithGoogle, signInWithMicrosoft } from "@/app/auth-actions";
import { useAnonSessionId } from "@/lib/anon-session";
import { useT } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useEffect, useState, Suspense } from "react";

type AuthStrings = {
  errorPasswordTooShort: string;
  errorPasswordTooWeak: string;
  errorInvalidEmail: string;
  errorGeneric: string;
};

type PydanticError = { type: string; loc: string[]; msg: string };

function translateRegisterError(
  detail: unknown,
  strings: AuthStrings,
): string {
  if (!Array.isArray(detail) || detail.length === 0) return strings.errorGeneric;
  const first = detail[0] as PydanticError;
  const field = first.loc?.at(-1);
  if (field === "password") {
    if (first.msg?.includes("letter")) return strings.errorPasswordTooWeak;
    return strings.errorPasswordTooShort;
  }
  if (field === "email") return strings.errorInvalidEmail;
  return strings.errorGeneric;
}

function SignupPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const T = useT();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const anonSessionId = useAnonSessionId();
  const pendingPlan = searchParams.get("plan");

  useEffect(() => {
    const ref = searchParams.get("ref");
    if (ref) localStorage.setItem("pending_ref", ref);
    if (pendingPlan) localStorage.setItem("pending_plan", pendingPlan);
  }, [pendingPlan, searchParams]);

  const oauthCallbackUrl = pendingPlan
    ? `/checkout?plan=${pendingPlan}`
    : "/learn";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (password !== confirm) {
      setError(T.auth.errorPasswordMatch);
      return;
    }
    setPending(true);
    setError(null);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    const referredBy = localStorage.getItem("pending_ref");
    const utmSource = localStorage.getItem("pending_utm_source");
    const storedAnonId = localStorage.getItem("lingua-e-anon-id");
    const res = await fetch(`${apiUrl}/api/v1/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        name: name.trim(),
        ...(referredBy ? { referred_by: referredBy } : {}),
        ...(utmSource ? { utm_source: utmSource } : {}),
        ...(storedAnonId ? { anon_session_id: storedAnonId } : {}),
      }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setPending(false);
      setError(
        res.status === 409
          ? T.auth.errorEmailExists
          : typeof data?.detail === "string"
          ? data.detail
          : translateRegisterError(data?.detail, T.auth)
      );
      return;
    }

    // Fire sign_up conversion for every experiment the user was enrolled in.
    // Must happen before signIn() because anonSessionId becomes irrelevant
    // once the session is replaced by an authenticated one.
    const experimentSlugs = document.cookie
      .split("; ")
      .filter((c) => c.startsWith("exp_assign_"))
      .map((c) => c.split("=")[0].replace("exp_assign_", ""));
    for (const slug of experimentSlugs) {
      fetch(`${apiUrl}/api/v1/experiments/event`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          experiment_slug: slug,
          event_type: "sign_up",
          anon_id: storedAnonId,
        }),
      }).catch(() => {});
    }

    // Account created — sign in immediately
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setPending(false);

    if (result?.error) {
      setError(T.auth.errorSignInFailed);
      router.push("/login");
    } else {
      const storedPlan = localStorage.getItem("pending_plan");
      localStorage.removeItem("pending_ref");
      localStorage.removeItem("pending_plan");
      localStorage.removeItem("pending_utm_source");
      router.push(storedPlan ? `/checkout?plan=${storedPlan}` : "/onboarding");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f8f5f0] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <div className="flex justify-center mb-6">
          <Image
            src="/logo.svg"
            alt="Lingua-e"
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: "auto", height: "72px" }}
            priority
          />
        </div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          {T.auth.signupTitle}
        </h1>
        <p className="text-neutral-500 mb-8 text-[15px]">
          {T.auth.signupSubtitle}
        </p>

        {/* Plan banner */}
        {pendingPlan && (
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-xl px-4 py-3 mb-6 text-[14px] text-neutral-700">
            {pendingPlan === "pro_yearly"
              ? T.auth.planBannerYearly
              : T.auth.planBannerMonthly}
          </div>
        )}

        {/* OAuth buttons */}
        <div className="flex flex-col gap-3 mb-6">
          <form action={signInWithGoogle}>
            <input type="hidden" name="redirectTo" value={oauthCallbackUrl} />
            <input type="hidden" name="anonSessionId" value={anonSessionId} />
            <button
              type="submit"
              className="flex items-center justify-center gap-3 w-full rounded-xl border border-neutral-200 px-5 py-3 text-[15px] font-medium text-neutral-700 hover:bg-neutral-50 active:scale-[0.98] transition-all duration-200"
            >
              <GoogleIcon />
              {T.auth.continueGoogle}
            </button>
          </form>
          <form action={signInWithMicrosoft}>
            <input type="hidden" name="redirectTo" value={oauthCallbackUrl} />
            <input type="hidden" name="anonSessionId" value={anonSessionId} />
            <button
              type="submit"
              className="flex items-center justify-center gap-3 w-full rounded-xl border border-neutral-200 px-5 py-3 text-[15px] font-medium text-neutral-700 hover:bg-neutral-50 active:scale-[0.98] transition-all duration-200"
            >
              <MicrosoftIcon />
              {T.auth.continueMicrosoft}
            </button>
          </form>
        </div>

        {/* Divider */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-3 text-neutral-400">{T.auth.or}</span>
          </div>
        </div>

        {/* Email / password form */}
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
              htmlFor="name"
              className="block text-sm font-medium text-neutral-700 mb-1"
            >
              {T.auth.name}
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[rgb(255,55,1)] focus:border-transparent"
              placeholder={T.auth.placeholderName}
            />
          </div>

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

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-neutral-700 mb-1"
            >
              {T.auth.password}
            </label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[rgb(255,55,1)] focus:border-transparent"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label
              htmlFor="confirm"
              className="block text-sm font-medium text-neutral-700 mb-1"
            >
              {T.auth.confirmPassword}
            </label>
            <input
              id="confirm"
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
            {pending ? T.auth.creatingAccount : T.auth.createAccount}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-500">
          {T.auth.haveAccount}{" "}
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

export default function SignupPage() {
  return (
    <Suspense>
      <SignupPageContent />
    </Suspense>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function MicrosoftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 23 23" aria-hidden="true">
      <path fill="#F25022" d="M0 0h11v11H0z" />
      <path fill="#7FBA00" d="M12 0h11v11H12z" />
      <path fill="#00A4EF" d="M0 12h11v11H0z" />
      <path fill="#FFB900" d="M12 12h11v11H12z" />
    </svg>
  );
}
