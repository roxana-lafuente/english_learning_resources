"use client";

import { useLang, useT } from "@/lib/i18n";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LANG_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
] as const;

function LangDropdown() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  // close on outside click
  useEffect(() => {
    if (!open) return;
    function handle(e: MouseEvent) {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-lang-dropdown]")) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [open]);

  const current = LANG_OPTIONS.find((o) => o.value === lang)!;

  return (
    <div className="relative ml-2" data-lang-dropdown="">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-neutral-600 transition-all duration-150 hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)] focus:outline-none"
      >
        {current.label}
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          width={12}
          height={12}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M7 10l5 5 5-5z" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 min-w-[120px] rounded-lg border border-[#f8d7cc] bg-white py-1 shadow-lg z-50">
          {LANG_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => { setLang(opt.value); setOpen(false); }}
              className={`w-full px-4 py-2 text-left text-[13px] font-semibold transition-colors duration-100 ${
                lang === opt.value
                  ? "text-[rgb(255,55,1)]"
                  : "text-neutral-600 hover:bg-[#fff4f0] hover:text-[rgb(255,55,1)]"
              }`}
            >
              {opt.value === lang && (
                <span className="mr-1.5 inline-block w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] align-middle mb-0.5" />
              )}
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const WEEK_DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function useStreak(accessToken: string | undefined) {
  const [streak, setStreak] = useState<number | null>(null);
  const [practicedToday, setPracticedToday] = useState(false);
  const [weekPracticed, setWeekPracticed] = useState<boolean[]>(Array(7).fill(false));

  useEffect(() => {
    if (!accessToken) return;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    fetch(`${apiUrl}/api/v1/streaks/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        if (!data) return;
        setStreak(data.current_streak);
        setPracticedToday(data.practiced_today);
        setWeekPracticed(data.week_practiced ?? []);
      })
      .catch(() => {});
  }, [accessToken]);

  return { streak, practicedToday, weekPracticed };
}

export default function Header() {
  const { data: session, status } = useSession();
  const { streak, practicedToday, weekPracticed } = useStreak(
    status === "authenticated" ? session?.accessToken : undefined
  );
  const pathname = usePathname();
  const [showStreakPopover, setShowStreakPopover] = useState(false);
  const T = useT();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-[#f8d7cc]">
      <div className="mx-auto max-w-6xl px-6 flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo.svg"
            alt="Lingua-e"
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: "auto", height: "52px" }}
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-[17px] font-medium text-neutral-700">
          {status === "authenticated" ? (
            <>
              <Link href="/learn" className="relative rounded-xl bg-[rgb(255,55,1)] px-5 py-2 text-white font-bold hover:scale-105 active:scale-95 transition-all duration-200">
                {pathname.startsWith("/learn") && (
                  <span data-testid="nav-active-indicator" className="absolute left-1/2 -translate-x-1/2 -top-3 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-[rgb(255,55,1)]" />
                )}
                {T.nav.learn}
              </Link>
              <Link href="/progress" className="relative inline-block hover:scale-105 transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[rgb(255,55,1)] after:transition-transform after:duration-200 hover:after:scale-x-100 hover:text-[rgb(255,55,1)]">
                {pathname.startsWith("/progress") && (
                  <span data-testid="nav-active-indicator" className="absolute left-1/2 -translate-x-1/2 -top-3 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-[rgb(255,55,1)]" />
                )}
                {T.nav.progress}
              </Link>
              <Link href="/leaderboard" className="relative inline-block hover:scale-105 transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[rgb(255,55,1)] after:transition-transform after:duration-200 hover:after:scale-x-100 hover:text-[rgb(255,55,1)]">
                {pathname.startsWith("/leaderboard") && (
                  <span data-testid="nav-active-indicator" className="absolute left-1/2 -translate-x-1/2 -top-3 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-[rgb(255,55,1)]" />
                )}
                {T.nav.leaderboard}
              </Link>
              <Link href="/account" className="relative inline-block hover:scale-105 transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[rgb(255,55,1)] after:transition-transform after:duration-200 hover:after:scale-x-100 hover:text-[rgb(255,55,1)]">
                {pathname.startsWith("/account") && (
                  <span data-testid="nav-active-indicator" className="absolute left-1/2 -translate-x-1/2 -top-3 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-[rgb(255,55,1)]" />
                )}
                {T.nav.account}
              </Link>
              <LangDropdown />
            </>
          ) : (
            <>
              <Link href="/" className="relative inline-block hover:scale-105 transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[rgb(255,55,1)] after:transition-transform after:duration-200 hover:after:scale-x-100 hover:text-[rgb(255,55,1)]">
                {pathname === "/" && (
                  <span data-testid="nav-active-indicator" className="absolute left-1/2 -translate-x-1/2 -top-3 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-[rgb(255,55,1)]" />
                )}
                {T.nav.home}
              </Link>
              <Link href="/about" className="relative inline-block hover:scale-105 transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[rgb(255,55,1)] after:transition-transform after:duration-200 hover:after:scale-x-100 hover:text-[rgb(255,55,1)]">
                {pathname === "/about" && (
                  <span data-testid="nav-active-indicator" className="absolute left-1/2 -translate-x-1/2 -top-3 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-[rgb(255,55,1)]" />
                )}
                {T.nav.about}
              </Link>
              <Link href="/pricing" className="relative inline-block hover:scale-105 transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[rgb(255,55,1)] after:transition-transform after:duration-200 hover:after:scale-x-100 hover:text-[rgb(255,55,1)]">
                {pathname === "/pricing" && (
                  <span data-testid="nav-active-indicator" className="absolute left-1/2 -translate-x-1/2 -top-3 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-[rgb(255,55,1)]" />
                )}
                {T.nav.pricing}
              </Link>
              <LangDropdown />
            </>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {status === "authenticated" ? (
            <>
              {streak !== null && (
                <div
                  className="relative"
                  onMouseEnter={() => setShowStreakPopover(true)}
                  onMouseLeave={() => setShowStreakPopover(false)}
                >
                  <div
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[15px] font-bold border cursor-default select-none ${
                      practicedToday
                        ? "bg-orange-50 border-orange-200 text-orange-600"
                        : "bg-neutral-50 border-neutral-200 text-neutral-400"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
                      <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
                    </svg>
                    {streak}
                  </div>

                  {showStreakPopover && (
                    <div className="absolute right-0 top-full mt-2 bg-white rounded-2xl shadow-lg border border-[#f8d7cc] p-5 z-50" style={{ minWidth: "300px" }}>
                      <p className="text-[12px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
                        {T.progress.thisWeek}
                      </p>
                      <div className="flex gap-2">
                        {WEEK_LABELS.map((label, i) => {
                          const practiced = weekPracticed[i] ?? false;
                          const todayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
                          const isToday = i === todayIdx;
                          const isFuture = i > todayIdx;
                          return (
                            <div key={label} className="flex flex-col items-center gap-1">
                              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-bold ${
                                practiced
                                  ? "bg-orange-500 text-white"
                                  : isFuture
                                  ? "bg-neutral-100 text-neutral-300"
                                  : isToday
                                  ? "border-2 border-orange-400 text-orange-400"
                                  : "bg-neutral-100 text-neutral-400"
                              }`}>
                                {practiced ? (
                                  <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
                                    <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
                                  </svg>
                                ) : (
                                  WEEK_DAYS[i]
                                )}
                              </div>
                              <span className={`text-[10px] font-semibold ${isToday ? "text-orange-500" : "text-neutral-400"}`}>
                                {label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <p className="text-[13px] text-neutral-500 mt-4 text-center">
                        {streak === 0
                          ? T.progress.startStreak
                          : T.progress.streakMsg(streak, practicedToday)}
                      </p>
                    </div>
                  )}
                </div>
              )}
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-[17px] font-semibold text-[rgb(255,55,1)] hover:underline"
              >
                {T.nav.logOut}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-[17px] font-semibold text-[rgb(255,55,1)] hover:underline"
              >
                {T.nav.logIn}
              </Link>
              <Link
                href="/signup"
                className="rounded-xl bg-[rgb(255,55,1)] px-6 py-3 text-[17px] font-bold text-white shadow-sm hover:scale-105 active:scale-95 transition-all duration-200"
              >
                {T.nav.signUpFree}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
