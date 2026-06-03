"use client";

import { useLang, useT } from "@/lib/i18n";
import { useHasHover } from "@/lib/useHasHover";
import { signOut, useSession } from "next-auth/react";
import { apiFetch } from "@/lib/apiFetch";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const LANG_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
] as const;

function LangDropdown() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function handle(e: MouseEvent) {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-lang-dropdown]")) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [open]);

  return (
    <div className="relative ml-2" data-lang-dropdown="">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Select language"
        className="flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-neutral-500 transition-all duration-150 hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)] focus:outline-none"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
        </svg>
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

function LangToggle({ onClose }: { onClose: () => void }) {
  const { lang, setLang } = useLang();
  return (
    <div className="flex gap-3">
      {LANG_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => { setLang(opt.value); onClose(); }}
          className={`px-5 py-2 rounded-xl border text-[15px] font-semibold transition-all ${
            lang === opt.value
              ? "border-[rgb(255,55,1)] bg-[rgb(255,55,1)] text-white"
              : "border-neutral-200 text-neutral-600"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

const WEEK_DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function useStreak(accessToken: string | undefined) {
  const [streak, setStreak] = useState<number | null>(null);
  const [practicedToday, setPracticedToday] = useState(false);
  const [weekPracticed, setWeekPracticed] = useState<boolean[]>(Array(7).fill(false));
  const [flScore, setFlScore] = useState<number | null>(null);
  const [rank, setRank] = useState<number | null>(null);

  useEffect(() => {
    if (!accessToken) return;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    apiFetch(`${apiUrl}/api/v1/streaks/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        if (!data) return;
        setStreak(data.current_streak);
        setPracticedToday(data.practiced_today);
        setWeekPracticed(data.week_practiced ?? []);
        setFlScore(data.fl_score ?? 0);
        setRank(data.rank ?? null);
      })
      .catch(() => {});
  }, [accessToken]);

  return { streak, practicedToday, weekPracticed, flScore, rank };
}

export default function Header() {
  const { data: session, status } = useSession();
  const { streak, practicedToday, weekPracticed, flScore, rank } = useStreak(
    status === "authenticated" ? session?.accessToken : undefined
  );
  const rawPathname = usePathname();
  // Strip locale prefix so active-state checks work regardless of /en/ or /es/ prefix.
  const pathname = rawPathname.replace(/^\/(en|es)/, "") || "/";
  const [showStreakPopover, setShowStreakPopover] = useState(false);
  const [showPointsPopover, setShowPointsPopover] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const hasHover = useHasHover();
  const streakWrapperRef = useRef<HTMLDivElement | null>(null);
  const T = useT();

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // On touch devices the streak popover opens on tap, so close it when the
  // user taps outside the wrapper or presses Escape.
  useEffect(() => {
    if (hasHover || !showStreakPopover) return;
    function handlePointer(e: PointerEvent) {
      const node = streakWrapperRef.current;
      if (node && !node.contains(e.target as Node)) {
        setShowStreakPopover(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setShowStreakPopover(false);
    }
    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [hasHover, showStreakPopover]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-[#f8d7cc]">
        <div className="w-full relative flex h-20 items-center justify-between px-4 md:px-[100px]">
          <div className="flex items-center h-full">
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

          </div>

          {/* Desktop nav — centered between equal-width left/right sides */}
          <nav className="hidden md:flex items-center gap-10 text-[17px] font-medium text-neutral-700 ml-[50px]">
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
                <Link href="/a1" className="relative inline-block hover:scale-105 transition-all duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-[rgb(255,55,1)] after:transition-transform after:duration-200 hover:after:scale-x-100 hover:text-[rgb(255,55,1)]">
                  {pathname.startsWith("/a1") && (
                    <span data-testid="nav-active-indicator" className="absolute left-1/2 -translate-x-1/2 -top-3 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-[rgb(255,55,1)]" />
                  )}
                  {T.nav.freeLessons}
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

          {/* Desktop right side */}
          <div className="flex-1 hidden md:flex items-center justify-end gap-4">
            {status === "authenticated" ? (
              <>
                {streak !== null && (
                  <div className="flex items-center gap-2">
                  <div
                    ref={streakWrapperRef}
                    className="relative"
                    onMouseEnter={hasHover ? () => setShowStreakPopover(true) : undefined}
                    onMouseLeave={hasHover ? () => setShowStreakPopover(false) : undefined}
                  >
                    {hasHover ? (
                      <div
                        data-testid="streak-badge"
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
                    ) : (
                      <button
                        type="button"
                        data-testid="streak-badge"
                        aria-expanded={showStreakPopover}
                        aria-label={T.progress.thisWeek}
                        onClick={() => setShowStreakPopover((v) => !v)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[15px] font-bold border select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 ${
                          practicedToday
                            ? "bg-orange-50 border-orange-200 text-orange-600"
                            : "bg-neutral-50 border-neutral-200 text-neutral-400"
                        }`}
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
                          <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
                        </svg>
                        {streak}
                      </button>
                    )}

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
                  {flScore !== null && (
                    <div
                      className="relative"
                      onMouseEnter={() => setShowPointsPopover(true)}
                      onMouseLeave={() => setShowPointsPopover(false)}
                    >
                      <div
                        data-testid="points-badge"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[15px] font-bold border bg-yellow-50 border-yellow-200 text-yellow-600 cursor-default select-none"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                        {flScore}
                      </div>
                      {showPointsPopover && rank !== null && (
                        <div className="absolute right-0 top-full mt-2 bg-white rounded-2xl shadow-lg border border-[#f8d7cc] p-5 z-50 whitespace-nowrap">
                          <p className="text-[12px] font-bold text-neutral-400 uppercase tracking-wider mb-3">
                            {T.progress.yourRank}
                          </p>
                          <p className="text-[28px] font-bold text-neutral-900 leading-none">
                            #{rank}
                          </p>
                          <p className="text-[13px] text-neutral-500 mt-1">{T.progress.allTimeLeaderboard}</p>
                        </div>
                      )}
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

          {/* Mobile right side: streak badge + burger */}
          <div className="flex md:hidden items-center gap-3">
            {status === "authenticated" && streak !== null && (
              <div className="flex items-center gap-1.5">
                <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-bold border ${
                  practicedToday
                    ? "bg-orange-50 border-orange-200 text-orange-600"
                    : "bg-neutral-50 border-neutral-200 text-neutral-400"
                }`}>
                  <svg viewBox="0 0 24 24" fill="currentColor" width={13} height={13}>
                    <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
                  </svg>
                  {streak}
                </div>
                {flScore !== null && (
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-bold border bg-yellow-50 border-yellow-200 text-yellow-600">
                    <svg viewBox="0 0 24 24" fill="currentColor" width={13} height={13}>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                    {flScore}
                  </div>
                )}
              </div>
            )}
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="flex flex-col justify-center items-center gap-[5px] w-10 h-10 rounded-lg"
            >
              <span className="w-6 h-0.5 bg-neutral-700 rounded-full" />
              <span className="w-6 h-0.5 bg-neutral-700 rounded-full" />
              <span className="w-6 h-0.5 bg-neutral-700 rounded-full" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col">
          {/* Top bar */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-100">
            <Link href="/" onClick={closeMenu}>
              <Image
                src="/logo.svg"
                alt="Lingua-e"
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: "auto", height: "44px" }}
                priority
              />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-neutral-500"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" width={24} height={24}>
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex-1 flex flex-col justify-center px-8 gap-2">
            {status === "authenticated" ? (
              <>
                <MobileNavLink href="/learn" active={true} onClick={closeMenu}>
                  {T.nav.learn}
                </MobileNavLink>
                <MobileNavLink href="/progress" active={false} onClick={closeMenu}>
                  {T.nav.progress}
                </MobileNavLink>
                <MobileNavLink href="/leaderboard" active={false} onClick={closeMenu}>
                  {T.nav.leaderboard}
                </MobileNavLink>
                <MobileNavLink href="/account" active={false} onClick={closeMenu}>
                  {T.nav.account}
                </MobileNavLink>
                <button
                  onClick={() => { closeMenu(); signOut({ callbackUrl: "/" }); }}
                  className="py-4 text-[28px] font-bold text-neutral-800 border-b border-neutral-100 text-left"
                >
                  {T.nav.logOut}
                </button>
              </>
            ) : (
              <>
                <MobileNavLink href="/" active={pathname === "/"} onClick={closeMenu}>
                  {T.nav.home}
                </MobileNavLink>
                <MobileNavLink href="/about" active={pathname === "/about"} onClick={closeMenu}>
                  {T.nav.about}
                </MobileNavLink>
                <MobileNavLink href="/a1" active={pathname.startsWith("/a1")} onClick={closeMenu}>
                  {T.nav.freeLessons}
                </MobileNavLink>
                <MobileNavLink href="/pricing" active={pathname === "/pricing"} onClick={closeMenu}>
                  {T.nav.pricing}
                </MobileNavLink>
              </>
            )}
          </nav>

          {/* Footer: auth */}
          <div className="px-8 pb-12 flex flex-col items-start gap-6 border-t border-neutral-100 pt-8">
            {status !== "authenticated" && (
              <div className="flex gap-4 items-center">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="text-[17px] font-semibold text-[rgb(255,55,1)]"
                >
                  {T.nav.logIn}
                </Link>
                <Link
                  href="/signup"
                  onClick={closeMenu}
                  className="rounded-xl bg-[rgb(255,55,1)] px-6 py-3 text-[17px] font-bold text-white"
                >
                  {T.nav.signUpFree}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function MobileNavLink({
  href,
  active,
  onClick,
  children,
}: {
  href: string;
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`py-4 text-[28px] font-bold transition-colors border-b border-neutral-100 ${
        active ? "text-[rgb(255,55,1)]" : "text-neutral-800"
      }`}
    >
      {children}
    </Link>
  );
}
