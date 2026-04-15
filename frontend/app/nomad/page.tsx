"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type DailyCount = { date: string; count: number };
type DailyRevenue = { date: string; revenue_usd: number };

type AnalyticsData = {
  generated_at: string;
  total_users: number;
  dau: number;
  wau: number;
  mau: number;
  new_users_last_30d: number;
  d7_retention_pct: number;
  signups_by_day: DailyCount[];
  attempts_by_day: DailyCount[];
  subscription_breakdown: { free: number; trial: number; paid: number };
  trial_to_paid_pct: number;
  intent_not_paid: number;
  almost_buyer_not_paid: number;
  revenue_last_30d_usd: number;
  payments_last_30d: number;
  revenue_by_day: DailyRevenue[];
  active_users_count: number;
  active_users_pct: number;
  d14_retention_pct: number;
  d21_retention_pct: number;
};

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function Tooltip({ text }: { text: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div
      className="relative inline-flex items-center ml-1 cursor-default"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-gray-200 text-gray-500 text-[10px] font-bold leading-none select-none">
        ?
      </span>
      {visible && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 z-50 pointer-events-none">
          <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 leading-relaxed whitespace-pre-line shadow-xl">
            {text}
          </div>
          <div className="w-2 h-2 bg-gray-900 rotate-45 mx-auto -mt-1" />
        </div>
      )}
    </div>
  );
}

type HealthColor = "green" | "orange" | "red" | "default";


const HEALTH_BADGE_COLOR: Record<HealthColor, string> = {
  green: "bg-emerald-100 text-emerald-700",
  orange: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-600",
  default: "bg-gray-100 text-gray-500",
};

const HEALTH_VALUE_COLOR: Record<HealthColor, string> = {
  green: "text-emerald-600",
  orange: "text-amber-600",
  red: "text-red-600",
  default: "text-gray-900",
};

function StatCard({
  label,
  value,
  pctLabel,
  sub,
  tooltip,
  health,
}: {
  label: string;
  value: string | number;
  pctLabel?: string;
  sub?: string;
  tooltip?: string;
  health?: HealthColor;
}) {
  const badgeColor = HEALTH_BADGE_COLOR[health ?? "default"];
  const valueColor = pctLabel ? "text-gray-900" : HEALTH_VALUE_COLOR[health ?? "default"];
  return (
    <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6 flex flex-col gap-1">
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide flex items-center">
        {label}
        {tooltip && <Tooltip text={tooltip} />}
      </span>
      <div className="flex items-baseline gap-2">
        <span className={`text-3xl font-bold ${valueColor}`}>{value}</span>
        {pctLabel && (
          <span className={`text-sm font-semibold px-2.5 py-0.5 rounded-full ${badgeColor}`}>
            {pctLabel}
          </span>
        )}
      </div>
      {sub && <span className="text-sm text-gray-500">{sub}</span>}
    </div>
  );
}

function BarChart({
  data,
  getValue,
  formatValue,
  label,
  color,
}: {
  data: DailyCount[] | DailyRevenue[];
  getValue: (d: DailyCount | DailyRevenue) => number;
  formatValue?: (v: number) => string;
  label: string;
  color?: string;
}) {
  const values = data.map(getValue);
  const max = Math.max(...values, 1);
  const barColor = color ?? "rgb(255,55,1)";

  return (
    <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
        {label}
      </h3>
      <div className="flex items-end gap-[2px] h-24">
        {data.map((d, i) => {
          const v = getValue(d);
          const heightPct = max > 0 ? (v / max) * 100 : 0;
          return (
            <div
              key={i}
              className="group relative flex-1 flex flex-col items-center justify-end"
            >
              <div
                className="w-full rounded-t-sm"
                style={{
                  height: `${heightPct}%`,
                  minHeight: v > 0 ? "2px" : "0",
                  backgroundColor: barColor,
                  opacity: 0.8,
                }}
              />
              <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col items-center z-10 pointer-events-none">
                <div className="bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                  {("date" in d ? d.date : "")}:{" "}
                  {formatValue ? formatValue(v) : v}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-between text-xs text-gray-400 mt-1">
        <span>{data[0]?.date?.slice(5) ?? ""}</span>
        <span>{data[data.length - 1]?.date?.slice(5) ?? ""}</span>
      </div>
    </div>
  );
}

function FunnelBar({
  free,
  trial,
  paid,
}: {
  free: number;
  trial: number;
  paid: number;
}) {
  const total = free + trial + paid || 1;
  const freePct = (free / total) * 100;
  const trialPct = (trial / total) * 100;
  const paidPct = (paid / total) * 100;

  return (
    <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
        Subscription breakdown
      </h3>
      <div className="flex rounded-full overflow-hidden h-6">
        <div
          className="bg-gray-200 transition-all"
          style={{ width: `${freePct}%` }}
          title={`Free: ${free}`}
        />
        <div
          className="transition-all"
          style={{ width: `${trialPct}%`, backgroundColor: "rgb(255,180,100)" }}
          title={`Trial: ${trial}`}
        />
        <div
          className="transition-all"
          style={{ width: `${paidPct}%`, backgroundColor: "rgb(255,55,1)" }}
          title={`Paid: ${paid}`}
        />
      </div>
      <div className="flex gap-4 mt-3 text-sm">
        <span className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded-full bg-gray-300" />
          Free: <strong>{free}</strong>
          <span className="text-gray-400">({freePct.toFixed(1)}%)</span>
        </span>
        <span className="flex items-center gap-1">
          <span
            className="inline-block w-3 h-3 rounded-full"
            style={{ backgroundColor: "rgb(255,180,100)" }}
          />
          Trial: <strong>{trial}</strong>
          <span className="text-gray-400">({trialPct.toFixed(1)}%)</span>
        </span>
        <span className="flex items-center gap-1">
          <span
            className="inline-block w-3 h-3 rounded-full"
            style={{ backgroundColor: "rgb(255,55,1)" }}
          />
          Paid: <strong>{paid}</strong>
          <span className="text-gray-400">({paidPct.toFixed(1)}%)</span>
        </span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function pct(n: number, total: number): number {
  return total > 0 ? Math.round((n / total) * 1000) / 10 : 0;
}

// DAU/MAU stickiness: >20% good, 10-20% watch, <10% problem.
function dauMauHealth(p: number): HealthColor {
  if (p >= 20) return "green";
  if (p >= 10) return "orange";
  return "red";
}

// WAU/MAU stickiness: >50% good, 30-50% watch, <30% problem.
function wauMauHealth(p: number): HealthColor {
  if (p >= 50) return "green";
  if (p >= 30) return "orange";
  return "red";
}

// MAU/Total reach: >40% good, 20-40% watch, <20% problem.
function mauTotalHealth(p: number): HealthColor {
  if (p >= 40) return "green";
  if (p >= 20) return "orange";
  return "red";
}

// Active users ever: >70% excellent, 50-70% ok, <50% most users never tried.
function activeUsersPctHealth(p: number): HealthColor {
  if (p >= 70) return "green";
  if (p >= 50) return "orange";
  return "red";
}

// Free users %: fewer free = more conversion. <60% good, 60-80% watch, >80% problem.
function freeUsersPctHealth(p: number): HealthColor {
  if (p < 60) return "green";
  if (p <= 80) return "orange";
  return "red";
}

// Trial users %: healthy pipeline. >15% good, 5-15% watch, <5% problem.
function trialUsersPctHealth(p: number): HealthColor {
  if (p >= 15) return "green";
  if (p >= 5) return "orange";
  return "red";
}

// Premium users %: more paid = better. >20% good, 10-20% watch, <10% problem.
function premiumUsersPctHealth(p: number): HealthColor {
  if (p >= 20) return "green";
  if (p >= 10) return "orange";
  return "red";
}

// D7 retention: >40% good, 20-40% watch, <20% problem.
function d7RetentionHealth(p: number): HealthColor {
  if (p >= 40) return "green";
  if (p >= 20) return "orange";
  return "red";
}

function buildUsersOverTime(
  totalUsers: number,
  signupsByDay: DailyCount[],
): DailyCount[] {
  const totalSignupsInWindow = signupsByDay.reduce((s, d) => s + d.count, 0);
  let running = totalUsers - totalSignupsInWindow;
  return signupsByDay.map((d) => {
    running += d.count;
    return { date: d.date, count: running };
  });
}

// ---------------------------------------------------------------------------
// Tooltip copy
// ---------------------------------------------------------------------------

const DAU_TOOLTIP = `Daily Active Users\n\nNumber of distinct users who completed at least one exercise today.`;
const WAU_TOOLTIP = `Weekly Active Users\n\nNumber of distinct users who completed at least one exercise in the last 7 days.`;
const MAU_TOOLTIP = `Monthly Active Users\n\nNumber of distinct users who completed at least one exercise in the last 30 days.`;

const DAU_MAU_TOOLTIP = `DAU / MAU — Daily Stickiness\n\nOf all users active this month, how many come back every day.\n\nGreen: >20% — strong daily habit\nOrange: 10–20% — room to improve\nRed: <10% — most monthly users are not returning daily`;

const WAU_MAU_TOOLTIP = `WAU / MAU — Weekly Stickiness\n\nOf all users active this month, how many come back every week.\n\nGreen: >50% — users return most weeks\nOrange: 30–50% — irregular engagement\nRed: <30% — most monthly users only visit once a month`;

const MAU_TOTAL_TOOLTIP = `MAU / Total Users — Monthly Reach\n\nWhat percentage of all registered users are actually active in a given month.\n\nGreen: >40% — most users are engaged\nOrange: 20–40% — typical for ed-tech\nRed: <20% — most users have gone dormant`;

const ACTIVE_PCT_TOOLTIP = `Ever Active Users\n\nPercentage of registered users who have completed at least one exercise ever.\n\nGood: >50% means most users tried the product.\nExcellent: >70%.`;

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function AdminAnalyticsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;

    async function fetchAnalytics() {
      try {
        const res = await fetch(`${apiUrl}/api/v1/admin/analytics`, {
          headers: {
            Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}`,
          },
        });
        if (res.status === 403) {
          setError("not_authorized");
          return;
        }
        if (!res.ok) {
          setError("fetch_failed");
          return;
        }
        const json: AnalyticsData = await res.json();
        setData(json);
      } catch {
        setError("fetch_failed");
      } finally {
        setLoading(false);
      }
    }

    fetchAnalytics();
  }, [status, session, apiUrl]);

  if (status === "loading" || (status === "authenticated" && loading)) {
    return (
      <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (error === "not_authorized") {
    return (
      <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center">
        <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-8 text-center">
          <p className="text-lg font-semibold text-gray-700">Not authorized</p>
          <p className="text-sm text-gray-500 mt-1">
            Admin access is required to view this page.
          </p>
        </div>
      </div>
    );
  }

  if (error === "fetch_failed" || !data) {
    return (
      <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center">
        <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-8 text-center">
          <p className="text-lg font-semibold text-gray-700">
            Failed to load analytics
          </p>
          <p className="text-sm text-gray-500 mt-1">Please try again later.</p>
        </div>
      </div>
    );
  }

  const generatedAt = new Date(data.generated_at).toLocaleString();
  const usersOverTime = buildUsersOverTime(data.total_users, data.signups_by_day);

  const dauMauPct = pct(data.dau, data.mau);
  const wauMauPct = pct(data.wau, data.mau);
  const mauTotalPct = pct(data.mau, data.total_users);

  return (
    <div className="min-h-screen bg-[#f8f5f0]">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Admin analytics</h1>
          <p className="text-sm text-gray-400 mt-1">
            Generated at {generatedAt}
          </p>
        </div>

        {/* Engagement: stat cards */}
        <section className="mb-8">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
            Lingua-e Usage
          </h2>
          {/* Row 1: absolute counts */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <StatCard label="Total users" value={data.total_users} />
            <StatCard
              label="Free users"
              value={data.subscription_breakdown.free}
              pctLabel={`${pct(data.subscription_breakdown.free, data.total_users)}%`}
              health={freeUsersPctHealth(pct(data.subscription_breakdown.free, data.total_users))}
            />
            <StatCard
              label="Trial users"
              value={data.subscription_breakdown.trial}
              pctLabel={`${pct(data.subscription_breakdown.trial, data.total_users)}%`}
              health={trialUsersPctHealth(pct(data.subscription_breakdown.trial, data.total_users))}
            />
            <StatCard
              label="Premium users"
              value={data.subscription_breakdown.paid}
              pctLabel={`${pct(data.subscription_breakdown.paid, data.total_users)}%`}
              health={premiumUsersPctHealth(pct(data.subscription_breakdown.paid, data.total_users))}
            />
            <StatCard
              label="Active users"
              value={data.active_users_count}
              pctLabel={`${data.active_users_pct}%`}
              sub="Ever completed an exercise"
              tooltip={ACTIVE_PCT_TOOLTIP}
              health={activeUsersPctHealth(data.active_users_pct)}
            />
            <StatCard label="DAU" value={data.dau} sub="Today" tooltip={DAU_TOOLTIP} />
            <StatCard label="WAU" value={data.wau} sub="Last 7 days" tooltip={WAU_TOOLTIP} />
            <StatCard label="MAU" value={data.mau} sub="Last 30 days" tooltip={MAU_TOOLTIP} />
          </div>
          {/* Row 2: engagement ratios */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <StatCard
              label="DAU/MAU"
              value={`${dauMauPct}%`}
              sub="Daily stickiness"
              tooltip={DAU_MAU_TOOLTIP}
              health={dauMauHealth(dauMauPct)}
            />
            <StatCard
              label="WAU/MAU"
              value={`${wauMauPct}%`}
              sub="Weekly stickiness"
              tooltip={WAU_MAU_TOOLTIP}
              health={wauMauHealth(wauMauPct)}
            />
            <StatCard
              label="MAU/Total"
              value={`${mauTotalPct}%`}
              sub="Monthly reach"
              tooltip={MAU_TOTAL_TOOLTIP}
              health={mauTotalHealth(mauTotalPct)}
            />
            <StatCard
              label="7-day retention"
              value={`${data.d7_retention_pct}%`}
              sub="Cohort: signed up 14-7 days ago"
              health={d7RetentionHealth(data.d7_retention_pct)}
            />
            <StatCard
              label="14-day retention"
              value={`${data.d14_retention_pct}%`}
              sub="Cohort: signed up 28-14 days ago"
              health={d7RetentionHealth(data.d14_retention_pct)}
            />
            <StatCard
              label="21-day retention"
              value={`${data.d21_retention_pct}%`}
              sub="Cohort: signed up 42-21 days ago"
              health={d7RetentionHealth(data.d21_retention_pct)}
            />
          </div>
        </section>

        {/* Charts row */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <BarChart
            data={data.signups_by_day}
            getValue={(d) => (d as DailyCount).count}
            label="Daily signups (30d)"
          />
          <BarChart
            data={data.attempts_by_day}
            getValue={(d) => (d as DailyCount).count}
            label="Daily attempts (30d)"
          />
        </section>
        <section className="mb-8">
          <BarChart
            data={usersOverTime}
            getValue={(d) => (d as DailyCount).count}
            label="Total users over time (30d)"
            color="rgb(99,102,241)"
          />
        </section>

        {/* Conversion */}
        <section className="mb-8">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
            Conversion
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <StatCard
              label="Revenue (30d)"
              value={`$${data.revenue_last_30d_usd.toFixed(2)}`}
            />
            <StatCard label="Payments (30d)" value={data.payments_last_30d} />
            <StatCard
              label="Trial to paid"
              value={`${data.trial_to_paid_pct}%`}
            />
            <StatCard
              label="Intent, not paid"
              value={data.intent_not_paid}
              sub="buyer_intent_at set"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard
              label="Almost buyer, not paid"
              value={data.almost_buyer_not_paid}
              sub="almost_buyer_at set"
            />
            <div className="md:col-span-2">
              <BarChart
                data={data.revenue_by_day}
                getValue={(d) => (d as DailyRevenue).revenue_usd}
                formatValue={(v) => `$${v.toFixed(2)}`}
                label="Daily revenue (30d)"
              />
            </div>
          </div>
        </section>

        {/* Subscription breakdown */}
        <section>
          <FunnelBar
            free={data.subscription_breakdown.free}
            trial={data.subscription_breakdown.trial}
            paid={data.subscription_breakdown.paid}
          />
        </section>
      </div>
    </div>
  );
}
