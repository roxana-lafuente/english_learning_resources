"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { EXPERIMENT_EVENT_TYPES } from "@/lib/experiment-events";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type DailyCount = { date: string; count: number };
type DailyRevenue = { date: string; revenue_usd: number };

type CohortRow = {
  month: string;
  cohort_size: number;
  retained_30d: number;
  retained_60d: number;
  retained_90d: number;
  retained_30d_pct: number;
  retained_60d_pct: number;
  retained_90d_pct: number;
};

type AttemptBucket = {
  bucket: string;
  churned_users: number;
  pct_of_churned: number;
};

type AtRiskUser = {
  user_id: string;
  email: string;
  days_inactive: number;
  last_attempt_at: string | null;
};

type TestimonialAdmin = {
  id: string;
  user_id: string;
  email: string;
  rating: number;
  text: string | null;
  consent: boolean;
  is_published: boolean;
  created_at: string;
};

type ExerciseFeedbackStat = {
  exercise_id: string;
  exercise_type: string;
  question: string;
  thumbs_up: number;
  thumbs_down: number;
};

type ExerciseFeedbackData = {
  top_liked: ExerciseFeedbackStat[];
  top_disliked: ExerciseFeedbackStat[];
};

type UserFeedbackItem = {
  id: string;
  user_email: string | null;
  rating: number;
  missing_features: string | null;
  what_didnt_work: string | null;
  source: string;
  created_at: string;
};

type VariantStats = {
  variant_id: string;
  variant_name: string;
  is_control: boolean;
  is_winner: boolean;
  weight: number;
  assignment_count: number;
  event_counts: Record<string, number>;
  conversion_rate: number;
};

type ExperimentItem = {
  id: string;
  slug: string;
  name: string;
  status: string;
  created_at: string;
  primary_metric: string | null;
  user_context: "logged_in" | "logged_out" | "all";
  variants: VariantStats[];
};

type ChurnData = {
  generated_at: string;
  churn: {
    monthly_churn_rate_pct: number;
    churn_after_trial_pct: number;
    churn_after_first_payment_pct: number;
  };
  early_churn: {
    cancel_before_trial_end_pct: number;
    cancel_before_month2_pct: number;
  };
  cohort_retention: { cohort_rows: CohortRow[] };
  ltv: {
    avg_subscription_days: number;
    avg_monthly_price_usd: number;
    monthly_churn_rate_pct: number;
    ltv_usd: number;
  };
  segmentation: {
    churn_by_attempts: AttemptBucket[];
    aha_churned_pct: number;
    no_aha_churned_pct: number;
    referral_churn_rate_pct: number;
    organic_churn_rate_pct: number;
  };
  at_risk_users: AtRiskUser[];
};

type ExerciseTypeStatRow = {
  exercise_type: string;
  total_attempts: number;
  correct_attempts: number;
  success_rate_pct: number;
};
type ExerciseTypeStatsData = { rows: ExerciseTypeStatRow[] };

type TrafficSourceRow = { source: string; count: number };
type AnonSessionDay = { date: string; sessions: number };
type TrafficData = {
  sources: TrafficSourceRow[];
  total_users: number;
  users_by_language: Record<string, number>;
  anon_sessions_total: number;
  anon_sessions_last_30d: number;
  anon_attempts_last_30d: number;
  anon_avg_attempts_per_session: number | null;
  anon_correct_rate_pct: number | null;
  anon_sessions_by_day: AnonSessionDay[];
};

type TopicCompletionRow = {
  topic_title: string;
  level: string | null;
  is_premium: boolean;
  lessons_total: number;
  lessons_started: number;
  lessons_completed: number;
  completion_pct: number;
  avg_score: number | null;
};
type CompletionData = {
  overall_started: number;
  overall_completed: number;
  overall_completion_pct: number;
  topics: TopicCompletionRow[];
};

type ReferralWeekRow = { week: string; count: number };
type TopReferrerRow = {
  email: string;
  referral_count: number;
  rewarded_count: number;
};
type ReferralData = {
  total_referrers: number;
  total_referrals: number;
  referral_rate_pct: number;
  rewarded_count: number;
  reward_redemption_rate_pct: number;
  referrals_by_week: ReferralWeekRow[];
  top_referrers: TopReferrerRow[];
};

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
  clicked_upgrade_not_paid: number;
  started_checkout_not_paid: number;
  revenue_last_30d_usd: number;
  payments_last_30d: number;
  revenue_by_day: DailyRevenue[];
  active_users_count: number;
  active_users_pct: number;
  avg_attempts_per_active_user: number | null;
  median_attempts_per_active_user: number | null;
  d14_retention_pct: number;
  d21_retention_pct: number;
  cancellations_last_30d: number;
  cancellations_last_30d_pct: number;
  cancellations_total: number;
  cancellations_total_pct: number;
  monthly_churn_rate_pct: number;
  monthly_retention_rate_pct: number;
  avg_subscription_days: number;
  arpu_usd: number;
  revenue_total_usd: number;
  ltv_usd: number;
  users_by_level: Record<string, number>;
  funnel_index_visitors_30d: number | null;
  funnel_signup_page_visitors_30d: number | null;
  funnel_signed_up_and_practiced_30d: number;
  funnel_index_to_signup_page_pct: number | null;
  funnel_signup_page_to_signup_pct: number | null;
  funnel_index_to_signup_pct: number | null;
  funnel_signup_to_practice_pct: number | null;
  bounce_rate_30d_pct: number | null;
};

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function Tooltip({ text, below }: { text: string; below?: boolean }) {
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
        <div className={`absolute left-1/2 -translate-x-1/2 w-64 z-50 pointer-events-none ${below ? "top-full mt-2" : "bottom-full mb-2"}`}>
          {below && <div className="w-2 h-2 bg-gray-900 rotate-45 mx-auto -mb-1" />}
          <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 leading-relaxed whitespace-pre-line shadow-xl">
            {text}
          </div>
          {!below && <div className="w-2 h-2 bg-gray-900 rotate-45 mx-auto -mt-1" />}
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
  const mid = max / 2;
  const barColor = color ?? "rgb(255,55,1)";
  const fmt = formatValue ?? ((v: number) => String(v));

  return (
    <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
        {label}
      </h3>
      <div className="flex gap-2">
        {/* Y-axis labels */}
        <div className="flex flex-col justify-between text-[10px] text-gray-400 text-right pr-1 shrink-0" style={{ height: "96px" }}>
          <span>{fmt(max)}</span>
          <span>{fmt(Math.round(mid))}</span>
          <span>0</span>
        </div>
        {/* Bars + grid lines */}
        <div className="relative flex-1">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
            <div className="border-t border-gray-100" />
            <div className="border-t border-gray-100" />
            <div className="border-t border-gray-100" />
          </div>
          <div className="flex gap-[2px] h-24">
            {data.map((d, i) => {
              const v = getValue(d);
              const heightPct = max > 0 ? (v / max) * 100 : 0;
              return (
                <div key={i} className="group relative flex-1 h-full">
                  <div
                    className="absolute bottom-0 left-0 right-0 rounded-t-sm"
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
                      {fmt(v)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex justify-between text-xs text-gray-400 mt-1 pl-8">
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

function AcquisitionFunnel({
  indexVisitors,
  signupPageVisitors,
  signups,
  signedUpAndPracticed,
  indexToSignupPagePct,
  signupPageToSignupPct,
  indexToSignupPct,
  signupToPracticePct,
  bounceRatePct,
}: {
  indexVisitors: number | null;
  signupPageVisitors: number | null;
  signups: number;
  signedUpAndPracticed: number;
  indexToSignupPagePct: number | null;
  signupPageToSignupPct: number | null;
  indexToSignupPct: number | null;
  signupToPracticePct: number | null;
  bounceRatePct: number | null;
}) {
  const fmt = (n: number) => n.toLocaleString();
  const fmtPct = (p: number | null) => (p == null ? "—" : `${p}%`);

  // Build the list of steps. If GA is unavailable we only have the
  // bottom half (signups + activation), so the funnel degrades to two
  // steps rather than disappearing entirely.
  type Step = { label: string; count: number; color: string };
  type Edge = { pct: number | null };

  const steps: Step[] = [];
  const edges: Edge[] = [];

  if (indexVisitors != null) {
    steps.push({
      label: "Saw index page",
      count: indexVisitors,
      color: "rgb(255,55,1)",
    });
    edges.push({ pct: indexToSignupPagePct });
    steps.push({
      label: "Visited signup page",
      count: signupPageVisitors ?? 0,
      color: "rgb(255,110,55)",
    });
    edges.push({ pct: signupPageToSignupPct });
  }
  steps.push({
    label: "Signed up",
    count: signups,
    color: "rgb(255,165,110)",
  });
  edges.push({ pct: signupToPracticePct });
  steps.push({
    label: "Signed up and practiced",
    count: signedUpAndPracticed,
    color: "rgb(255,205,170)",
  });

  // Always-tapering widths. A purely proportional layout breaks down
  // when a later step has more unique visitors than an earlier one
  // (which happens here: people land on /signup from ads without ever
  // visiting /). Force each bar to be at least STEP_DECREMENT_PCT
  // narrower than the one above, clamped to MIN_WIDTH_PCT so labels
  // stay readable.
  const STEP_DECREMENT_PCT = 12;
  const MIN_WIDTH_PCT = 22;
  const top = Math.max(steps[0]?.count ?? 1, 1);
  const widths: number[] = [];
  let prevWidth = 100;
  for (const step of steps) {
    const proportional = (step.count / top) * 100;
    const maxAllowed = prevWidth - STEP_DECREMENT_PCT;
    const width = Math.max(
      MIN_WIDTH_PCT,
      Math.min(proportional, maxAllowed),
    );
    widths.push(width);
    prevWidth = width;
  }

  const headerParts: string[] = [];
  if (indexVisitors == null) {
    headerParts.push("GA unavailable — top of funnel hidden");
  } else {
    headerParts.push(`Index → signup: ${fmtPct(indexToSignupPct)}`);
  }
  if (bounceRatePct != null) {
    headerParts.push(`Bounce: ${bounceRatePct}%`);
  }
  const headerHint = headerParts.join(" · ");

  return (
    <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-5">
      <div className="flex items-baseline justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Acquisition funnel (last 30 days)
        </h3>
        <span className="text-xs text-gray-400">{headerHint}</span>
      </div>

      <div className="flex flex-col items-center">
        {steps.map((step, i) => (
          <div key={step.label} className="w-full flex flex-col items-center">
            <div
              className="h-9 rounded-md flex items-center justify-between px-3 shadow-sm"
              style={{
                width: `${widths[i]}%`,
                backgroundColor: step.color,
              }}
              title={`${step.label}: ${fmt(step.count)}`}
            >
              <span className="text-[12px] font-semibold text-white truncate">
                {step.label}
              </span>
              <span className="text-[13px] font-bold text-white tabular-nums ml-2 shrink-0">
                {fmt(step.count)}
              </span>
            </div>
            {i < edges.length && (
              <span className="text-[11px] text-gray-500 my-1 tabular-nums">
                ↓ <strong className="text-gray-700">{fmtPct(edges[i].pct)}</strong>
              </span>
            )}
          </div>
        ))}
      </div>

      <p className="text-[11px] text-gray-400 mt-3 leading-relaxed">
        {indexVisitors == null
          ? "Set GA4_PROPERTY_ID and credentials on the backend to unlock the top of the funnel."
          : "GA-sourced steps (first three) are directional, not per-user. The activation step is DB-only and exact."}
      </p>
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

// Trial to paid conversion: >30% good, 15-30% watch, <15% problem.
function trialToPaidHealth(p: number): HealthColor {
  if (p >= 30) return "green";
  if (p >= 15) return "orange";
  return "red";
}

// Revenue (30d): >$1000 good, $500-1000 watch, <$500 problem.
function revenueHealth(usd: number): HealthColor {
  if (usd > 1000) return "green";
  if (usd > 500) return "orange";
  return "red";
}

// Monthly churn: <2% good, 2-5% watch, >5% problem.
function churnHealth(p: number): HealthColor {
  if (p < 2) return "green";
  if (p <= 5) return "orange";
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

// Churn after trial: <20% good, 20-50% watch, >50% problem.
function churnAfterTrialHealth(p: number): HealthColor {
  if (p < 20) return "green";
  if (p <= 50) return "orange";
  return "red";
}

// Churn after first payment: <10% good, 10-30% watch, >30% problem.
function churnAfterFirstPaymentHealth(p: number): HealthColor {
  if (p < 10) return "green";
  if (p <= 30) return "orange";
  return "red";
}

// Cohort retention %: >70% good, 40-70% watch, <40% problem.
function cohortRetentionHealth(p: number): HealthColor {
  if (p >= 70) return "green";
  if (p >= 40) return "orange";
  return "red";
}

function CohortTable({ rows }: { rows: CohortRow[] }) {
  if (rows.length === 0) {
    return (
      <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6 text-sm text-gray-400">
        No cohort data available yet.
      </div>
    );
  }
  const retentionCell = (pct: number, col: number) => {
    const color = cohortRetentionHealth(pct);
    const bg =
      color === "green"
        ? "bg-emerald-50 text-emerald-700"
        : color === "orange"
          ? "bg-amber-50 text-amber-700"
          : "bg-red-50 text-red-600";
    return (
      <td key={col} className={`px-3 py-2 text-right text-sm font-semibold rounded ${bg}`}>
        {pct.toFixed(1)}%
      </td>
    );
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6 overflow-x-auto">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4 flex items-center">
        Cohort retention (last 6 months)
        <Tooltip below text={`Each row is a cohort of paid/active subscribers who started in that calendar month.\n\nRetention at 30, 60, and 90 days means the subscription was still active at that point: either no end date, or end date is at least N days after the start date.\n\nTrial subscriptions are excluded.`} />
      </h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-xs text-gray-400 uppercase tracking-wide">
            <th className="px-3 py-2 text-left">Month</th>
            <th className="px-3 py-2 text-right">Cohort</th>
            <th className="px-3 py-2 text-right">30d</th>
            <th className="px-3 py-2 text-right">60d</th>
            <th className="px-3 py-2 text-right">90d</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {rows.map((row) => (
            <tr key={row.month} className="hover:bg-gray-50">
              <td className="px-3 py-2 font-medium text-gray-700">{row.month}</td>
              <td className="px-3 py-2 text-right text-gray-600">{row.cohort_size}</td>
              {retentionCell(row.retained_30d_pct, 0)}
              {retentionCell(row.retained_60d_pct, 1)}
              {retentionCell(row.retained_90d_pct, 2)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AtRiskTable({ users }: { users: AtRiskUser[] }) {
  if (users.length === 0) {
    return (
      <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6 text-sm text-gray-400">
        No at-risk users right now.
      </div>
    );
  }
  return (
    <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6 overflow-x-auto">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
        At-risk paid users (inactive 7+ days)
      </h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-xs text-gray-400 uppercase tracking-wide">
            <th className="px-3 py-2 text-left">Email</th>
            <th className="px-3 py-2 text-right">Days inactive</th>
            <th className="px-3 py-2 text-right">Last attempt</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {users.map((u) => (
            <tr key={u.user_id} className="hover:bg-gray-50">
              <td className="px-3 py-2 text-gray-700">{u.email}</td>
              <td className={`px-3 py-2 text-right font-semibold ${u.days_inactive >= 30 ? "text-red-600" : u.days_inactive >= 14 ? "text-amber-600" : "text-gray-600"}`}>
                {u.days_inactive >= 999 ? "Never" : `${u.days_inactive}d`}
              </td>
              <td className="px-3 py-2 text-right text-gray-400">
                {u.last_attempt_at
                  ? new Date(u.last_attempt_at).toLocaleDateString()
                  : "Never"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ExperimentCard({
  experiment,
  apiUrl,
  accessToken,
  onUpdate,
  onDelete,
}: {
  experiment: ExperimentItem;
  apiUrl: string;
  accessToken: string;
  onUpdate: (updated: ExperimentItem) => void;
  onDelete: (slug: string) => void;
}) {
  const [stoppingInFlight, setStoppingInFlight] = useState(false);
  const [startingInFlight, setStartingInFlight] = useState(false);
  const [deletingInFlight, setDeletingInFlight] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [pickingWinnerIds, setPickingWinnerIds] = useState<Set<string>>(new Set());

  const statusBadgeClass =
    experiment.status === "running"
      ? "bg-emerald-100 text-emerald-700"
      : experiment.status === "stopped"
      ? "bg-gray-100 text-gray-500"
      : "bg-amber-100 text-amber-700";

  async function handleStart() {
    setStartingInFlight(true);
    try {
      const res = await fetch(`${apiUrl}/api/v1/admin/experiments/${experiment.slug}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: "running" }),
      });
      if (res.ok) {
        const updated: ExperimentItem = await res.json();
        onUpdate(updated);
      }
    } finally {
      setStartingInFlight(false);
    }
  }

  async function handleStop() {
    setStoppingInFlight(true);
    try {
      const res = await fetch(`${apiUrl}/api/v1/admin/experiments/${experiment.slug}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: "stopped" }),
      });
      if (res.ok) {
        const updated: ExperimentItem = await res.json();
        onUpdate(updated);
      }
    } finally {
      setStoppingInFlight(false);
    }
  }

  async function handleDelete() {
    setDeletingInFlight(true);
    try {
      const res = await fetch(`${apiUrl}/api/v1/admin/experiments/${experiment.slug}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.ok) {
        onDelete(experiment.slug);
      }
    } finally {
      setDeletingInFlight(false);
      setConfirmDelete(false);
    }
  }

  async function handlePickWinner(variantId: string) {
    setPickingWinnerIds((prev) => new Set(prev).add(variantId));
    try {
      const res = await fetch(`${apiUrl}/api/v1/admin/experiments/${experiment.slug}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ winner_variant_id: variantId }),
      });
      if (res.ok) {
        const updated: ExperimentItem = await res.json();
        onUpdate(updated);
      }
    } finally {
      setPickingWinnerIds((prev) => {
        const next = new Set(prev);
        next.delete(variantId);
        return next;
      });
    }
  }

  return (
    <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-5">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <p className="font-semibold text-gray-900">{experiment.name}</p>
          <p className="text-xs text-gray-400 mt-0.5">{experiment.slug}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-gray-400">
            Metric: {experiment.primary_metric ?? "all events"}
          </span>
          <span className="text-xs text-gray-400">
            Audience:{" "}
            {experiment.user_context === "logged_in"
              ? "Logged-in only"
              : experiment.user_context === "logged_out"
              ? "Logged-out only"
              : "All users"}
          </span>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusBadgeClass}`}>
            {experiment.status}
          </span>
          {experiment.status === "stopped" && (
            <button
              type="button"
              disabled={startingInFlight}
              onClick={handleStart}
              className="text-sm font-semibold px-3 py-1.5 rounded-xl border-2 border-emerald-200 text-emerald-600 hover:border-emerald-300 hover:text-emerald-700 transition-colors disabled:opacity-50"
            >
              Start
            </button>
          )}
          {experiment.status === "running" && (
            <button
              type="button"
              disabled={stoppingInFlight}
              onClick={handleStop}
              className="text-sm font-semibold px-3 py-1.5 rounded-xl border-2 border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700 transition-colors disabled:opacity-50"
            >
              Stop
            </button>
          )}
          {confirmDelete ? (
            <div className="flex items-center gap-1">
              <span className="text-xs text-red-500 font-medium">Delete?</span>
              <button
                type="button"
                disabled={deletingInFlight}
                onClick={handleDelete}
                className="text-sm font-semibold px-2 py-1 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors disabled:opacity-50"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="text-sm font-semibold px-2 py-1 rounded-lg border-2 border-gray-200 text-gray-500 hover:border-gray-300 transition-colors"
              >
                No
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="text-sm font-semibold px-3 py-1.5 rounded-xl border-2 border-red-200 text-red-400 hover:border-red-300 hover:text-red-500 transition-colors"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {/* Total visitors summary */}
      {(() => {
        const totalVisitors = experiment.variants.reduce(
          (sum, v) => sum + (v.assignment_count ?? 0),
          0,
        );
        return (
          <p className="text-xs text-gray-400 mb-3">
            {totalVisitors === 0
              ? "No visitors yet — wire useExperiment() to start tracking."
              : `${totalVisitors} total visitor${totalVisitors !== 1 ? "s" : ""} across all variants`}
          </p>
        );
      })()}

      <div className="flex flex-col gap-2">
        {experiment.variants.map((v) => {
          const primaryCount =
            experiment.primary_metric != null
              ? (v.event_counts?.[experiment.primary_metric] ?? 0)
              : null;
          const otherEvents = Object.entries(v.event_counts ?? {}).filter(
            ([type]) => type !== experiment.primary_metric,
          );

          return (
            <div
              key={v.variant_id}
              className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 ${v.is_winner ? "bg-amber-50 border border-amber-200" : "bg-gray-50"}`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-gray-800">{v.variant_name}</span>
                  {v.is_control && (
                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full bg-gray-200 text-gray-600">
                      Control
                    </span>
                  )}
                  {v.is_winner && (
                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700">
                      Winner
                    </span>
                  )}
                </div>
                <div className="flex gap-4 mt-1.5 flex-wrap text-xs text-gray-500">
                  <span>
                    <span className="font-semibold text-gray-700">{v.assignment_count}</span>
                    {" visitors"}
                  </span>
                  {primaryCount !== null && (
                    <span>
                      <span className="font-semibold text-gray-700">{primaryCount}</span>
                      {` ${experiment.primary_metric ?? "events"} `}
                      <span className="text-gray-400">
                        ({typeof v.conversion_rate === "number"
                          ? `${(v.conversion_rate * 100).toFixed(1)}%`
                          : "—"})
                      </span>
                    </span>
                  )}
                  {primaryCount === null && typeof v.conversion_rate === "number" && (
                    <span>{(v.conversion_rate * 100).toFixed(1)}% conversion</span>
                  )}
                  {otherEvents.map(([type, n]) => (
                    <span key={type} className="text-gray-400">{type}: {n}</span>
                  ))}
                </div>
              </div>
              {experiment.status !== "winner_picked" && (
                <button
                  type="button"
                  disabled={stoppingInFlight || pickingWinnerIds.size > 0}
                  onClick={() => handlePickWinner(v.variant_id)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-[rgb(255,55,1)] text-white hover:opacity-90 transition-opacity disabled:opacity-50 shrink-0"
                >
                  Make winner
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tooltip copy
// ---------------------------------------------------------------------------

const DAU_TOOLTIP = `Daily Practice Users\n\nDistinct users who completed at least one exercise today.\n\nLogin-only sessions are not counted — this measures learning activity.`;
const WAU_TOOLTIP = `Weekly Practice Users\n\nDistinct users who completed at least one exercise in the last 7 days.\n\nLogin-only sessions are not counted — this measures learning activity.`;
const MAU_TOOLTIP = `Monthly Practice Users\n\nDistinct users who completed at least one exercise in the last 30 days.\n\nLogin-only sessions are not counted — this measures learning activity.`;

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

  const [activeTab, setActiveTab] = useState<"traffic" | "usage" | "conversion" | "actions" | "churn" | "content" | "feedback" | "experiments" | "referral">("traffic");
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [churnData, setChurnData] = useState<ChurnData | null>(null);
  const [churnLoading, setChurnLoading] = useState(false);
  const [churnError, setChurnError] = useState<string | null>(null);
  const [testimonials, setTestimonials] = useState<TestimonialAdmin[] | null>(null);
  const [testimonialsLoading, setTestimonialsLoading] = useState(false);
  const [exerciseFeedback, setExerciseFeedback] = useState<ExerciseFeedbackData | null>(null);
  const [exerciseFeedbackLoading, setExerciseFeedbackLoading] = useState(false);
  const [userFeedback, setUserFeedback] = useState<UserFeedbackItem[] | null>(null);
  const [userFeedbackLoading, setUserFeedbackLoading] = useState(false);
  const [experiments, setExperiments] = useState<ExperimentItem[] | null>(null);
  const [experimentsLoading, setExperimentsLoading] = useState(false);
  const [trafficData, setTrafficData] = useState<TrafficData | null>(null);
  const [trafficLoading, setTrafficLoading] = useState(false);
  const [trafficError, setTrafficError] = useState(false);
  const [completionData, setCompletionData] = useState<CompletionData | null>(null);
  const [completionLoading, setCompletionLoading] = useState(false);
  const [exerciseTypeStats, setExerciseTypeStats] = useState<ExerciseTypeStatsData | null>(null);
  const [exerciseTypeStatsLoading, setExerciseTypeStatsLoading] = useState(false);
  const [referralData, setReferralData] = useState<ReferralData | null>(null);
  const [referralLoading, setReferralLoading] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [creatingExperiment, setCreatingExperiment] = useState(false);
  const [createName, setCreateName] = useState("");
  const [createSlug, setCreateSlug] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [createPrimaryMetric, setCreatePrimaryMetric] = useState("");
  const [createUserContext, setCreateUserContext] = useState<"logged_in" | "logged_out" | "all">("all");
  const [createError, setCreateError] = useState<string | null>(null);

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

  useEffect(() => {
    if (status !== "authenticated" || activeTab !== "churn" || churnData || churnLoading) return;

    setChurnLoading(true);
    async function fetchChurn() {
      try {
        const res = await fetch(`${apiUrl}/api/v1/admin/churn`, {
          headers: {
            Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}`,
          },
        });
        if (!res.ok) {
          setChurnError("fetch_failed");
          return;
        }
        const json: ChurnData = await res.json();
        setChurnData(json);
      } catch {
        setChurnError("fetch_failed");
      } finally {
        setChurnLoading(false);
      }
    }
    fetchChurn();
  }, [status, session, apiUrl, activeTab, churnData, churnLoading]);

  useEffect(() => {
    if (status !== "authenticated" || activeTab !== "actions" || testimonials || testimonialsLoading) return;

    setTestimonialsLoading(true);
    async function fetchTestimonials() {
      try {
        const res = await fetch(`${apiUrl}/api/v1/admin/testimonials`, {
          headers: {
            Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}`,
          },
        });
        if (res.ok) {
          setTestimonials(await res.json());
        }
      } finally {
        setTestimonialsLoading(false);
      }
    }
    fetchTestimonials();
  }, [status, session, apiUrl, activeTab, testimonials, testimonialsLoading]);

  useEffect(() => {
    if (status !== "authenticated" || activeTab !== "content" || exerciseFeedback || exerciseFeedbackLoading) return;

    setExerciseFeedbackLoading(true);
    async function fetchExerciseFeedback() {
      try {
        const res = await fetch(`${apiUrl}/api/v1/admin/exercise-feedback`, {
          headers: {
            Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}`,
          },
        });
        if (res.ok) {
          setExerciseFeedback(await res.json());
        }
      } finally {
        setExerciseFeedbackLoading(false);
      }
    }
    fetchExerciseFeedback();
  }, [status, session, apiUrl, activeTab, exerciseFeedback, exerciseFeedbackLoading]);

  useEffect(() => {
    if (status !== "authenticated" || activeTab !== "feedback" || userFeedback || userFeedbackLoading) return;

    setUserFeedbackLoading(true);
    async function fetchUserFeedback() {
      try {
        const res = await fetch(`${apiUrl}/api/v1/admin/user-feedback`, {
          headers: {
            Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}`,
          },
        });
        if (res.ok) {
          const json = await res.json();
          setUserFeedback(json.items ?? []);
        }
      } finally {
        setUserFeedbackLoading(false);
      }
    }
    fetchUserFeedback();
  }, [status, session, apiUrl, activeTab, userFeedback, userFeedbackLoading]);

  useEffect(() => {
    if (status !== "authenticated" || activeTab !== "experiments" || experiments !== null || experimentsLoading) return;
    setExperimentsLoading(true);
    fetch(`${apiUrl}/api/v1/admin/experiments`, {
      headers: { Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}` },
    })
      .then((r) => { if (!r.ok) throw new Error("fetch failed"); return r.json(); })
      .then(setExperiments)
      .catch(() => {})
      .finally(() => setExperimentsLoading(false));
  }, [status, session, apiUrl, activeTab, experiments, experimentsLoading]);

  useEffect(() => {
    if (status !== "authenticated" || activeTab !== "traffic" || trafficData || trafficLoading || trafficError) return;
    setTrafficLoading(true);
    fetch(`${apiUrl}/api/v1/admin/traffic`, {
      headers: { Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}` },
    })
      .then((r) => { if (!r.ok) throw new Error("fetch failed"); return r.json(); })
      .then(setTrafficData)
      .catch(() => setTrafficError(true))
      .finally(() => setTrafficLoading(false));
  }, [status, session, apiUrl, activeTab, trafficData, trafficLoading, trafficError]);

  useEffect(() => {
    if (status !== "authenticated" || activeTab !== "content" || completionData || completionLoading) return;
    setCompletionLoading(true);
    fetch(`${apiUrl}/api/v1/admin/completion`, {
      headers: { Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}` },
    })
      .then((r) => { if (!r.ok) throw new Error("fetch failed"); return r.json(); })
      .then(setCompletionData)
      .catch(() => {})
      .finally(() => setCompletionLoading(false));
  }, [status, session, apiUrl, activeTab, completionData, completionLoading]);

  useEffect(() => {
    if (status !== "authenticated" || activeTab !== "content" || exerciseTypeStats || exerciseTypeStatsLoading) return;
    setExerciseTypeStatsLoading(true);
    fetch(`${apiUrl}/api/v1/admin/exercise-type-stats`, {
      headers: { Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}` },
    })
      .then((r) => { if (!r.ok) throw new Error("fetch failed"); return r.json(); })
      .then(setExerciseTypeStats)
      .catch(() => {})
      .finally(() => setExerciseTypeStatsLoading(false));
  }, [status, session, apiUrl, activeTab, exerciseTypeStats, exerciseTypeStatsLoading]);

  useEffect(() => {
    if (status !== "authenticated" || activeTab !== "referral" || referralData || referralLoading) return;
    setReferralLoading(true);
    async function fetchReferral() {
      try {
        const res = await fetch(`${apiUrl}/api/v1/admin/referral`, {
          headers: { Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}` },
        });
        if (res.ok) setReferralData(await res.json());
      } finally {
        setReferralLoading(false);
      }
    }
    fetchReferral();
  }, [status, session, apiUrl, activeTab, referralData, referralLoading]);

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

  const TABS = [
    { id: "traffic", label: "Traffic" },
    { id: "conversion", label: "Conversion" },
    { id: "usage", label: "Lingua-e usage" },
    { id: "content", label: "Content" },
    { id: "churn", label: "Churn" },
    { id: "referral", label: "Referral" },
    { id: "actions", label: "Actions" },
    { id: "feedback", label: "Feedback" },
    { id: "experiments", label: "A/B Tests" },
  ] as const;

  return (
    <div className="min-h-screen bg-[#f8f5f0]">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Admin analytics</h1>
          <p className="text-sm text-gray-400 mt-1">Generated at {generatedAt}</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-white border-2 border-[#f8d7cc] rounded-2xl p-1 w-fit">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                activeTab === tab.id
                  ? "bg-[rgb(255,55,1)] text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab: Traffic */}
        {activeTab === "traffic" && (
          <>
            <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6 mb-4">
              <h2 className="text-lg font-bold text-gray-900 mb-1">Traffic sources</h2>
              <p className="text-sm text-gray-400 mb-6">How users found Lingua-e, based on utm_source at signup.</p>
              {trafficLoading ? (
                <div className="flex justify-center py-12">
                  <div className="w-6 h-6 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
                </div>
              ) : !trafficData || trafficData.sources.length === 0 ? (
                <p className="text-gray-400 text-center py-12">No data yet.</p>
              ) : (
                <div className="space-y-3">
                  {trafficData.sources.map((row) => {
                    const pctVal = trafficData.total_users > 0 ? (row.count / trafficData.total_users) * 100 : 0;
                    return (
                      <div key={row.source}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700 capitalize">{row.source}</span>
                          <span className="text-sm tabular-nums text-gray-500">
                            {row.count} <span className="text-gray-300">·</span> {pctVal.toFixed(1)}%
                          </span>
                        </div>
                        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[rgb(255,55,1)] rounded-full"
                            style={{ width: `${pctVal}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                  <p className="text-xs text-gray-400 pt-2">{trafficData.total_users} total users</p>
                </div>
              )}
            </div>
            {trafficData && (
              <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6 mb-4">
                <h2 className="text-lg font-bold text-gray-900 mb-1">UI language</h2>
                <p className="text-sm text-gray-400 mb-4">Which language registered users have selected in the app.</p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { key: "es", label: "Spanish" },
                    { key: "en", label: "English" },
                    { key: "unknown", label: "Not set" },
                  ].map(({ key, label }) => {
                    const count = trafficData.users_by_language[key] ?? 0;
                    const pct = trafficData.total_users > 0 ? Math.round(count / trafficData.total_users * 100) : 0;
                    return (
                      <StatCard
                        key={key}
                        label={label}
                        value={count}
                        pctLabel={`${pct}%`}
                      />
                    );
                  })}
                </div>
              </div>
            )}
            {data && (
              <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6 mb-4">
                <h2 className="text-lg font-bold text-gray-900 mb-1">Users by level</h2>
                <p className="text-sm text-gray-400 mb-4">CEFR level set at signup or after level test.</p>
                <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
                  {["A1", "A2", "B1", "B2", "C1", "C2", "unknown"].map((lvl) => {
                    const count = data.users_by_level[lvl] ?? 0;
                    const pct = data.total_users > 0 ? `${Math.round(count / data.total_users * 100)}%` : "0%";
                    return (
                      <StatCard
                        key={lvl}
                        label={lvl === "unknown" ? "Not set" : lvl}
                        value={count}
                        pctLabel={pct}
                      />
                    );
                  })}
                </div>
              </div>
            )}
            {trafficData && (
              <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-1">Anonymous (pre-signup) activity</h2>
                <p className="text-sm text-gray-400 mb-6">
                  How much free-tier users practice before creating an account. Each session is a unique browser visiting the free A1 lessons.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <StatCard
                    label="Total sessions"
                    value={trafficData.anon_sessions_total}
                    sub="All time"
                  />
                  <StatCard
                    label="Sessions (30d)"
                    value={trafficData.anon_sessions_last_30d}
                    sub="Unique browsers"
                  />
                  <StatCard
                    label="Avg attempts / session"
                    value={trafficData.anon_avg_attempts_per_session ?? "—"}
                    sub="Last 30 days"
                    health={
                      trafficData.anon_avg_attempts_per_session === null ? undefined :
                      trafficData.anon_avg_attempts_per_session >= 5 ? "green" :
                      trafficData.anon_avg_attempts_per_session >= 2 ? "orange" : "red"
                    }
                  />
                  <StatCard
                    label="Correct rate"
                    value={trafficData.anon_correct_rate_pct !== null ? `${trafficData.anon_correct_rate_pct}%` : "—"}
                    sub="Last 30 days"
                    health={
                      trafficData.anon_correct_rate_pct === null ? undefined :
                      trafficData.anon_correct_rate_pct >= 60 ? "green" :
                      trafficData.anon_correct_rate_pct >= 40 ? "orange" : "red"
                    }
                  />
                </div>
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Daily anonymous sessions (last 30 days)</h3>
                {trafficData.anon_sessions_by_day.every((d) => d.sessions === 0) ? (
                  <p className="text-sm text-gray-400">No anonymous activity yet.</p>
                ) : (
                  <div className="flex items-end gap-0.5 h-20">
                    {trafficData.anon_sessions_by_day.map((d) => {
                      const maxSessions = Math.max(...trafficData.anon_sessions_by_day.map((x) => x.sessions), 1);
                      const heightPct = (d.sessions / maxSessions) * 100;
                      return (
                        <div key={d.date} className="flex-1 flex flex-col items-center justify-end h-full group relative">
                          <div
                            className="w-full bg-[rgb(255,55,1)] rounded-t opacity-70 group-hover:opacity-100 transition-opacity"
                            style={{ height: `${heightPct}%`, minHeight: d.sessions > 0 ? "2px" : "0" }}
                          />
                          <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] rounded px-1.5 py-0.5 opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-10">
                            {d.date}: {d.sessions}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* Tab: Lingua-e usage */}
        {activeTab === "usage" && (
          <>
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
              <StatCard
                label="Exercises per active user"
                value={
                  data.median_attempts_per_active_user == null
                    ? "—"
                    : data.median_attempts_per_active_user.toLocaleString()
                }
                sub={
                  data.avg_attempts_per_active_user == null
                    ? "No active users yet"
                    : `Median · mean ${data.avg_attempts_per_active_user}`
                }
                tooltip="Median (and mean) attempts per user who has completed at least one exercise. Scoped to active users so the long tail of never-active signups doesn't bury the signal. Median is the typical user; mean is inflated by power users."
              />
              <StatCard label="DAU" value={data.dau} pctLabel={`${pct(data.dau, data.total_users)}%`} sub="Practiced today" tooltip={DAU_TOOLTIP} />
              <StatCard label="WAU" value={data.wau} pctLabel={`${pct(data.wau, data.total_users)}%`} sub="Practiced last 7d" tooltip={WAU_TOOLTIP} />
              <StatCard label="MAU" value={data.mau} pctLabel={`${pct(data.mau, data.total_users)}%`} sub="Practiced last 30d" tooltip={MAU_TOOLTIP} />
            </div>
            {/* Row 2: engagement ratios */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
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
            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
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
            </div>
            <BarChart
              data={usersOverTime}
              getValue={(d) => (d as DailyCount).count}
              label="Total users over time (30d)"
              color="rgb(99,102,241)"
            />
          </>
        )}

        {/* Tab: Conversion */}
        {activeTab === "conversion" && (
          <>
            <div className="mb-8">
              <AcquisitionFunnel
                indexVisitors={data.funnel_index_visitors_30d}
                signupPageVisitors={data.funnel_signup_page_visitors_30d}
                signups={data.new_users_last_30d}
                signedUpAndPracticed={data.funnel_signed_up_and_practiced_30d}
                indexToSignupPagePct={data.funnel_index_to_signup_page_pct}
                signupPageToSignupPct={data.funnel_signup_page_to_signup_pct}
                indexToSignupPct={data.funnel_index_to_signup_pct}
                signupToPracticePct={data.funnel_signup_to_practice_pct}
                bounceRatePct={data.bounce_rate_30d_pct}
              />
            </div>

            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
              Conversion to paid
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
              <StatCard
                label="Revenue (30d)"
                value={`$${data.revenue_last_30d_usd.toFixed(2)}`}
                health={revenueHealth(data.revenue_last_30d_usd)}
              />
              <StatCard label="Payments (30d)" value={data.payments_last_30d} />
              <StatCard
                label="Trial to paid"
                value={`${data.trial_to_paid_pct}%`}
                health={trialToPaidHealth(data.trial_to_paid_pct)}
              />
              <StatCard
                label="Clicked upgrade, not paid"
                value={data.clicked_upgrade_not_paid}
                pctLabel={`${pct(data.clicked_upgrade_not_paid, data.total_users)}%`}
                sub="Clicked upgrade, still free"
              />
              <StatCard
                label="Started checkout, not paid"
                value={data.started_checkout_not_paid}
                pctLabel={`${pct(data.started_checkout_not_paid, data.total_users)}%`}
                sub="Started checkout, didn't pay"
              />
            </div>
            <div className="mb-4">
              <BarChart
                data={data.revenue_by_day}
                getValue={(d) => (d as DailyRevenue).revenue_usd}
                formatValue={(v) => `$${v.toFixed(2)}`}
                label="Daily revenue (30d)"
              />
            </div>
            <FunnelBar
              free={data.subscription_breakdown.free}
              trial={data.subscription_breakdown.trial}
              paid={data.subscription_breakdown.paid}
            />
          </>
        )}

        {/* Tab: Churn */}
        {activeTab === "churn" && (
          <>
            {churnLoading && (
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
              </div>
            )}
            {churnError && (
              <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-8 text-center">
                <p className="text-lg font-semibold text-gray-700">Failed to load churn data</p>
                <p className="text-sm text-gray-500 mt-1">Please try again later.</p>
              </div>
            )}
            {churnData && (
              <>
                {/* Cancellations */}
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                  Cancellations
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <StatCard
                    label="Cancellations (30d)"
                    value={data.cancellations_last_30d}
                    pctLabel={`${data.cancellations_last_30d_pct}%`}
                    sub="of ever-paid users"
                  />
                  <StatCard
                    label="Cancellations (all time)"
                    value={data.cancellations_total}
                    pctLabel={`${data.cancellations_total_pct}%`}
                    sub="of ever-paid users"
                  />
                </div>

                {/* Churn rates */}
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                  Churn rates
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                  <StatCard
                    label="Monthly churn"
                    value={`${churnData.churn.monthly_churn_rate_pct}%`}
                    sub="Cancellations last 30d / subscribers"
                    health={churnHealth(churnData.churn.monthly_churn_rate_pct)}
                  />
                  <StatCard
                    label="Churn after trial"
                    value={`${churnData.churn.churn_after_trial_pct}%`}
                    sub="Trial users who never paid"
                    health={churnAfterTrialHealth(churnData.churn.churn_after_trial_pct)}
                  />
                  <StatCard
                    label="Churn after first payment"
                    value={`${churnData.churn.churn_after_first_payment_pct}%`}
                    sub="Paid once, then canceled"
                    health={churnAfterFirstPaymentHealth(churnData.churn.churn_after_first_payment_pct)}
                  />
                </div>

                {/* Early churn */}
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                  Early churn
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-4 mb-8">
                  <StatCard
                    label="Canceled before trial ended"
                    value={`${churnData.early_churn.cancel_before_trial_end_pct}%`}
                    sub="Trial subscriptions with an early end date"
                    health={churnAfterTrialHealth(churnData.early_churn.cancel_before_trial_end_pct)}
                  />
                  <StatCard
                    label="Canceled before month 2"
                    value={`${churnData.early_churn.cancel_before_month2_pct}%`}
                    sub="Subscriptions lasting under 30 days"
                    health={churnAfterFirstPaymentHealth(churnData.early_churn.cancel_before_month2_pct)}
                  />
                </div>

                {/* Cohort retention table */}
                <div className="mb-8">
                  <CohortTable rows={churnData.cohort_retention.cohort_rows} />
                </div>

                {/* LTV */}
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                  Customer lifetime value
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                  <StatCard
                    label="ARPU (30d)"
                    value={`$${data.arpu_usd.toFixed(2)}`}
                    sub="Revenue per paying user"
                    tooltip="Average Revenue Per User: total revenue collected in the last 30 days divided by the number of active paid subscribers."
                  />
                  <StatCard
                    label="Total revenue"
                    value={`$${data.revenue_total_usd.toFixed(2)}`}
                    sub="All-time completed payments"
                  />
                  <StatCard
                    label="LTV"
                    value={churnData.ltv.ltv_usd > 0 ? `$${churnData.ltv.ltv_usd.toFixed(2)}` : "—"}
                    sub="Avg price / monthly churn rate"
                    tooltip="Customer Lifetime Value: estimated total revenue per paying user over their subscription lifetime."
                  />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                  <StatCard
                    label="Avg subscription length"
                    value={`${churnData.ltv.avg_subscription_days}d`}
                    sub="Churned subscriptions only"
                  />
                  <StatCard
                    label="Avg monthly price"
                    value={`$${churnData.ltv.avg_monthly_price_usd.toFixed(2)}`}
                    sub="Completed payments"
                  />
                  <StatCard
                    label="Monthly churn rate"
                    value={`${churnData.ltv.monthly_churn_rate_pct}%`}
                    health={churnHealth(churnData.ltv.monthly_churn_rate_pct)}
                  />
                </div>

                {/* Segmentation */}
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                  Churn segmentation
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                      Churned users by exercises completed
                    </h3>
                    <div className="flex flex-col gap-3">
                      {churnData.segmentation.churn_by_attempts.map((b) => (
                        <div key={b.bucket}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600 font-medium">{b.bucket} exercises</span>
                            <span className="text-gray-500">{b.churned_users} ({b.pct_of_churned.toFixed(1)}%)</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2">
                            <div
                              className="h-2 rounded-full"
                              style={{
                                width: `${b.pct_of_churned}%`,
                                backgroundColor: "rgb(255,55,1)",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6">
                      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                        Aha moment (5+ exercises)
                      </h3>
                      <div className="flex gap-4">
                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-wide">Reached aha, then churned</p>
                          <p className={`text-2xl font-bold ${churnAfterFirstPaymentHealth(churnData.segmentation.aha_churned_pct) === "green" ? "text-emerald-600" : churnAfterFirstPaymentHealth(churnData.segmentation.aha_churned_pct) === "orange" ? "text-amber-600" : "text-red-600"}`}>
                            {churnData.segmentation.aha_churned_pct.toFixed(1)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-wide">Never reached aha, churned</p>
                          <p className="text-2xl font-bold text-gray-900">
                            {churnData.segmentation.no_aha_churned_pct.toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6">
                      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                        Churn by acquisition
                      </h3>
                      <div className="flex gap-4">
                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-wide">Referred</p>
                          <p className={`text-2xl font-bold ${churnHealth(churnData.segmentation.referral_churn_rate_pct) === "green" ? "text-emerald-600" : churnHealth(churnData.segmentation.referral_churn_rate_pct) === "orange" ? "text-amber-600" : "text-red-600"}`}>
                            {churnData.segmentation.referral_churn_rate_pct.toFixed(1)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-wide">Organic</p>
                          <p className={`text-2xl font-bold ${churnHealth(churnData.segmentation.organic_churn_rate_pct) === "green" ? "text-emerald-600" : churnHealth(churnData.segmentation.organic_churn_rate_pct) === "orange" ? "text-amber-600" : "text-red-600"}`}>
                            {churnData.segmentation.organic_churn_rate_pct.toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* At-risk users */}
                <AtRiskTable users={churnData.at_risk_users} />
              </>
            )}
          </>
        )}

        {/* Tab: Content */}
        {activeTab === "content" && (
          <div className="flex flex-col gap-8">
            {/* Lesson / topic completion */}
            <section>
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                Lesson completion
              </h2>
              {completionLoading && (
                <div className="flex items-center justify-center py-10">
                  <div className="w-6 h-6 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
                </div>
              )}
              {completionData && (
                <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6">
                  {/* Overall summary */}
                  <div className="flex items-center gap-6 mb-6 pb-4 border-b border-gray-100">
                    <div>
                      <p className="text-3xl font-bold text-[rgb(255,55,1)]">{completionData.overall_completion_pct}%</p>
                      <p className="text-xs text-gray-400 mt-0.5">Overall completion rate</p>
                    </div>
                    <div className="text-sm text-gray-500">
                      <span className="font-semibold text-gray-700">{completionData.overall_completed}</span> lessons completed out of{" "}
                      <span className="font-semibold text-gray-700">{completionData.overall_started}</span> started
                    </div>
                  </div>
                  {/* Per-topic table */}
                  {completionData.topics.length === 0 ? (
                    <p className="text-sm text-gray-400">No lesson progress recorded yet.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left text-xs text-gray-400 uppercase tracking-wide border-b border-gray-100">
                            <th className="pb-2 pr-4 font-medium">Topic</th>
                            <th className="pb-2 pr-4 font-medium text-center">Level</th>
                            <th className="pb-2 pr-4 font-medium text-right">Lessons</th>
                            <th className="pb-2 pr-4 font-medium text-right">Started</th>
                            <th className="pb-2 pr-4 font-medium text-right">Completed</th>
                            <th className="pb-2 pr-4 font-medium text-right">Rate</th>
                            <th className="pb-2 font-medium text-right">Avg score</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {completionData.topics.map((row) => (
                            <tr key={row.topic_title} className="hover:bg-gray-50">
                              <td className="py-2 pr-4 font-medium text-gray-800">
                                {row.topic_title}
                                {row.is_premium && (
                                  <span className="ml-2 text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">PRO</span>
                                )}
                              </td>
                              <td className="py-2 pr-4 text-center">
                                {row.level ? (
                                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#f8d7cc] text-[rgb(255,55,1)]">{row.level}</span>
                                ) : (
                                  <span className="text-gray-300">—</span>
                                )}
                              </td>
                              <td className="py-2 pr-4 text-right tabular-nums text-gray-600">{row.lessons_total}</td>
                              <td className="py-2 pr-4 text-right tabular-nums text-gray-600">{row.lessons_started}</td>
                              <td className="py-2 pr-4 text-right tabular-nums text-gray-600">{row.lessons_completed}</td>
                              <td className="py-2 pr-4 text-right tabular-nums font-semibold" style={{
                                color: row.completion_pct >= 60 ? "rgb(22,163,74)" : row.completion_pct >= 30 ? "rgb(234,179,8)" : "rgb(239,68,68)"
                              }}>
                                {row.lessons_started === 0 ? <span className="text-gray-300 font-normal">—</span> : `${row.completion_pct}%`}
                              </td>
                              <td className="py-2 text-right tabular-nums text-gray-600">
                                {row.avg_score !== null ? `${row.avg_score}` : <span className="text-gray-300">—</span>}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Exercise success rate by type */}
            <section>
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                Success rate by exercise type
              </h2>
              {exerciseTypeStatsLoading && (
                <div className="flex items-center justify-center py-10">
                  <div className="w-6 h-6 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
                </div>
              )}
              {exerciseTypeStats && (
                <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6">
                  {exerciseTypeStats.rows.length === 0 ? (
                    <p className="text-sm text-gray-400">No attempt data yet.</p>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {exerciseTypeStats.rows.map((row) => {
                        const health =
                          row.success_rate_pct >= 70 ? "rgb(16,185,129)" :
                          row.success_rate_pct >= 50 ? "rgb(245,158,11)" :
                          "rgb(239,68,68)";
                        return (
                          <div key={row.exercise_type}>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium text-gray-700">
                                {row.exercise_type.replace(/_/g, " ")}
                              </span>
                              <span className="text-sm tabular-nums text-gray-500">
                                <span className="font-semibold" style={{ color: health }}>{row.success_rate_pct}%</span>
                                <span className="text-gray-300 mx-1">·</span>
                                {row.correct_attempts}/{row.total_attempts} attempts
                              </span>
                            </div>
                            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all"
                                style={{ width: `${row.success_rate_pct}%`, backgroundColor: health }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </section>

            {exerciseFeedbackLoading && (
              <div className="flex items-center justify-center py-10">
                <div className="w-6 h-6 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
              </div>
            )}
            {exerciseFeedback && (
              <>
                <section>
                  <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                    Top 10 most liked exercises
                  </h2>
                  {exerciseFeedback.top_liked.length === 0 ? (
                    <p className="text-sm text-gray-400">No feedback collected yet.</p>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {exerciseFeedback.top_liked.map((ex) => (
                        <div
                          key={ex.exercise_id}
                          className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-4 flex items-center gap-4"
                        >
                          <div className="flex-1 min-w-0">
                            <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full bg-[#f8d7cc] text-[rgb(255,55,1)] mb-1">
                              {ex.exercise_type.replace(/_/g, " ")}
                            </span>
                            <p className="text-sm text-gray-700 truncate" title={ex.question}>
                              {ex.question}
                            </p>
                          </div>
                          <span className="shrink-0 flex items-center gap-1 text-sm font-semibold text-emerald-600">
                            <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
                              <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
                            </svg>
                            {ex.thumbs_up}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section>
                  <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                    Top 10 most disliked exercises
                  </h2>
                  {exerciseFeedback.top_disliked.length === 0 ? (
                    <p className="text-sm text-gray-400">No feedback collected yet.</p>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {exerciseFeedback.top_disliked.map((ex) => (
                        <div
                          key={ex.exercise_id}
                          className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-4 flex items-center gap-4"
                        >
                          <div className="flex-1 min-w-0">
                            <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full bg-[#f8d7cc] text-[rgb(255,55,1)] mb-1">
                              {ex.exercise_type.replace(/_/g, " ")}
                            </span>
                            <p className="text-sm text-gray-700 truncate" title={ex.question}>
                              {ex.question}
                            </p>
                          </div>
                          <span className="shrink-0 flex items-center gap-1 text-sm font-semibold text-red-400">
                            <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
                              <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z" />
                            </svg>
                            {ex.thumbs_down}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </>
            )}
          </div>
        )}

        {/* Tab: Feedback */}
        {activeTab === "feedback" && (
          <section>
            {userFeedbackLoading && (
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
              </div>
            )}
            {userFeedback && userFeedback.length === 0 && (
              <p className="text-sm text-gray-400">No feedback yet.</p>
            )}
            {userFeedback && userFeedback.length > 0 && (
              <div className="flex flex-col gap-3">
                {userFeedback.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        {item.user_email ?? "Anonymous"}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold" style={{ color: "rgb(255,55,1)" }}>
                          {item.rating}/5
                        </span>
                        <span className="text-xs text-gray-400">
                          {new Date(item.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    {item.missing_features && (
                      <div className="mb-1">
                        <span className="text-xs font-semibold text-gray-400 uppercase">Missing: </span>
                        <span className="text-sm text-gray-700">{item.missing_features}</span>
                      </div>
                    )}
                    {item.what_didnt_work && (
                      <div>
                        <span className="text-xs font-semibold text-gray-400 uppercase">What didn&apos;t work: </span>
                        <span className="text-sm text-gray-700">{item.what_didnt_work}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Tab: Referral */}
        {activeTab === "referral" && (
          <div className="flex flex-col gap-8">
            {referralLoading && (
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
              </div>
            )}
            {referralData && (
              <>
                {/* Summary stat cards */}
                <section>
                  <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Overview</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard label="Total referrals" value={referralData.total_referrals} />
                    <StatCard label="Referring users" value={referralData.total_referrers} />
                    <StatCard
                      label="Referral rate"
                      value={`${referralData.referral_rate_pct}%`}
                      sub="of all users"
                      health={referralData.referral_rate_pct >= 10 ? "green" : referralData.referral_rate_pct >= 3 ? "orange" : "red"}
                    />
                    <StatCard
                      label="Reward redemption"
                      value={`${referralData.reward_redemption_rate_pct}%`}
                      sub={`${referralData.rewarded_count} rewards earned`}
                      health={referralData.reward_redemption_rate_pct >= 50 ? "green" : referralData.reward_redemption_rate_pct >= 20 ? "orange" : "red"}
                    />
                  </div>
                </section>

                {/* Referrals per week */}
                <section>
                  <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Referrals per week (last 8 weeks)</h2>
                  <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-5">
                    {referralData.referrals_by_week.length === 0 ? (
                      <p className="text-sm text-gray-400">No referrals yet.</p>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {referralData.referrals_by_week.map((row) => {
                          const max = Math.max(...referralData.referrals_by_week.map((r) => r.count), 1);
                          const pct = (row.count / max) * 100;
                          return (
                            <div key={row.week} className="flex items-center gap-3">
                              <span className="text-xs text-gray-400 w-16 shrink-0">{row.week}</span>
                              <div className="flex-1 bg-[#f8d7cc] rounded-full h-2">
                                <div className="bg-[rgb(255,55,1)] h-2 rounded-full" style={{ width: `${pct}%` }} />
                              </div>
                              <span className="text-xs tabular-nums text-gray-600 w-6 text-right">{row.count}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </section>

                {/* Top referrers */}
                <section>
                  <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Top referrers</h2>
                  <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] overflow-hidden">
                    {referralData.top_referrers.length === 0 ? (
                      <p className="text-sm text-gray-400 p-5">No referrals yet.</p>
                    ) : (
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-[#f8d7cc]">
                            <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wide">User</th>
                            <th className="text-right py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wide">Referrals</th>
                            <th className="text-right py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wide">Rewards earned</th>
                          </tr>
                        </thead>
                        <tbody>
                          {referralData.top_referrers.map((r, i) => (
                            <tr key={r.email} className={i % 2 === 0 ? "bg-white" : "bg-[#fdf8f6]"}>
                              <td className="py-2 px-4 text-gray-700">{r.email}</td>
                              <td className="py-2 px-4 text-right tabular-nums font-semibold text-gray-800">{r.referral_count}</td>
                              <td className="py-2 px-4 text-right tabular-nums text-gray-600">{r.rewarded_count}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </section>
              </>
            )}
          </div>
        )}

        {/* Tab: Actions */}
        {activeTab === "actions" && (
          <div className="flex flex-col gap-8">
            {/* Testimonial moderation */}
            <section>
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                Testimonials
              </h2>
              {testimonialsLoading && (
                <div className="flex items-center justify-center py-10">
                  <div className="w-6 h-6 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
                </div>
              )}
              {testimonials && testimonials.length === 0 && (
                <p className="text-sm text-gray-400">No testimonials submitted yet.</p>
              )}
              {testimonials && testimonials.length > 0 && (
                <div className="flex flex-col gap-3">
                  {testimonials.map((t) => (
                    <div
                      key={t.id}
                      className={`bg-white rounded-2xl border-2 p-5 flex gap-4 items-start ${t.is_published ? "border-emerald-200" : "border-[#f8d7cc]"}`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-gray-500">{t.email}</span>
                          <span className="text-xs text-gray-400">{new Date(t.created_at).toLocaleDateString()}</span>
                          {t.is_published && (
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                              Published
                            </span>
                          )}
                          {t.consent ? (
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                              Consent given
                            </span>
                          ) : (
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                              No consent
                            </span>
                          )}
                        </div>
                        <div className="flex gap-0.5 mb-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span key={i} className={i < t.rating ? "text-amber-400" : "text-gray-200"}>
                              ★
                            </span>
                          ))}
                        </div>
                        {t.text ? (
                          <p className="text-sm text-gray-700 leading-relaxed">{t.text}</p>
                        ) : (
                          <p className="text-sm text-gray-400 italic">No text</p>
                        )}
                      </div>
                      <div className="shrink-0">
                        {t.is_published ? (
                          <button
                            type="button"
                            onClick={async () => {
                              const res = await fetch(`${apiUrl}/api/v1/admin/testimonials/${t.id}/unpublish`, {
                                method: "PATCH",
                                headers: { Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}` },
                              });
                              if (res.ok) {
                                const updated: TestimonialAdmin = await res.json();
                                setTestimonials((prev) => prev?.map((x) => x.id === updated.id ? updated : x) ?? null);
                              }
                            }}
                            className="text-sm font-semibold px-4 py-2 rounded-xl border-2 border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700 transition-colors"
                          >
                            Unpublish
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={async () => {
                              const res = await fetch(`${apiUrl}/api/v1/admin/testimonials/${t.id}/publish`, {
                                method: "PATCH",
                                headers: { Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}` },
                              });
                              if (res.ok) {
                                const updated: TestimonialAdmin = await res.json();
                                setTestimonials((prev) => prev?.map((x) => x.id === updated.id ? updated : x) ?? null);
                              }
                            }}
                            className="text-sm font-semibold px-4 py-2 rounded-xl bg-[rgb(255,55,1)] text-white hover:opacity-90 transition-opacity"
                          >
                            Publish
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* Tab: A/B Tests */}
        {activeTab === "experiments" && (
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                A/B Tests
              </h2>
              <button
                type="button"
                onClick={() => {
                  if (showCreateForm) {
                    setCreateName("");
                    setCreateSlug("");
                    setSlugManuallyEdited(false);
                    setCreatePrimaryMetric("");
                    setCreateUserContext("all");
                    setCreateError(null);
                    setCreatingExperiment(false);
                  }
                  setShowCreateForm((v) => !v);
                }}
                className="text-sm font-semibold px-3 py-1.5 rounded-xl bg-[rgb(255,55,1)] text-white hover:opacity-90 transition-opacity"
              >
                + New experiment
              </button>
            </div>

            {showCreateForm && (
              <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-5 mb-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">New experiment</h3>
                <div className="flex flex-col gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                      Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={createName}
                      onChange={(e) => {
                        const name = e.target.value;
                        setCreateName(name);
                        if (!slugManuallyEdited) {
                          setCreateSlug(
                            name
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, "-")
                              .replace(/-{2,}/g, "-")
                              .replace(/^-|-$/g, ""),
                          );
                        }
                      }}
                      placeholder="My experiment"
                      className="w-full rounded-xl border-2 border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[rgb(255,55,1)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                      Slug <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={createSlug}
                      onChange={(e) => {
                        const sanitized = e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-|-$/g, "")
                          .replace(/-{2,}/g, "-");
                        setCreateSlug(sanitized);
                        setSlugManuallyEdited(true);
                      }}
                      placeholder="my-experiment"
                      className="w-full rounded-xl border-2 border-gray-200 px-3 py-2 text-sm font-mono focus:outline-none focus:border-[rgb(255,55,1)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                      Primary metric
                    </label>
                    <select
                      value={createPrimaryMetric}
                      onChange={(e) => setCreatePrimaryMetric(e.target.value)}
                      className="w-full rounded-xl border-2 border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[rgb(255,55,1)] bg-white"
                    >
                      <option value="">None (use all events)</option>
                      {EXPERIMENT_EVENT_TYPES.map((et) => (
                        <option key={et.value} value={et.value}>
                          {et.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                      Audience
                    </label>
                    <select
                      value={createUserContext}
                      onChange={(e) => setCreateUserContext(e.target.value as "logged_in" | "logged_out" | "all")}
                      className="w-full rounded-xl border-2 border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[rgb(255,55,1)] bg-white"
                    >
                      <option value="all">All users</option>
                      <option value="logged_in">Logged-in users only</option>
                      <option value="logged_out">Logged-out users only</option>
                    </select>
                  </div>
                  {createError && (
                    <p className="text-sm text-red-500">{createError}</p>
                  )}
                  <button
                    type="button"
                    disabled={creatingExperiment}
                    onClick={async () => {
                      setCreatingExperiment(true);
                      setCreateError(null);
                      if (!createName.trim()) {
                        setCreateError("Name is required.");
                        setCreatingExperiment(false);
                        return;
                      }
                      if (!createSlug.trim()) {
                        setCreateError("Slug is required.");
                        setCreatingExperiment(false);
                        return;
                      }
                      try {
                        const res = await fetch(`${apiUrl}/api/v1/admin/experiments`, {
                          method: "POST",
                          headers: {
                            Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}`,
                            "Content-Type": "application/json",
                          },
                          body: JSON.stringify({
                            slug: createSlug,
                            name: createName,
                            primary_metric: createPrimaryMetric || undefined,
                            user_context: createUserContext,
                            variants: [
                              { name: "control", is_control: true, weight: 50 },
                              { name: "treatment", is_control: false, weight: 50 },
                            ],
                          }),
                        });
                        if (res.status === 409) {
                          setCreateError("Slug already in use");
                          return;
                        }
                        if (!res.ok) {
                          setCreateError("Something went wrong");
                          return;
                        }
                        const created: ExperimentItem = await res.json();
                        setExperiments((prev) => (prev ? [created, ...prev] : [created]));
                        setShowCreateForm(false);
                        setCreateName("");
                        setCreateSlug("");
                        setSlugManuallyEdited(false);
                        setCreatePrimaryMetric("");
                        setCreateUserContext("all");
                      } finally {
                        setCreatingExperiment(false);
                      }
                    }}
                    className="self-start text-sm font-semibold px-4 py-2 rounded-xl bg-[rgb(255,55,1)] text-white hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {creatingExperiment ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </div>
            )}

            {experimentsLoading && (
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
              </div>
            )}
            {experiments !== null && experiments.length === 0 && (
              <p className="text-sm text-gray-400">No experiments yet.</p>
            )}
            {experiments !== null && experiments.length > 0 && (
              <div className="flex flex-col gap-4">
                {experiments.map((exp) => (
                  <ExperimentCard
                    key={exp.id}
                    experiment={exp}
                    apiUrl={apiUrl}
                    accessToken={(session as { accessToken?: string })?.accessToken ?? ""}
                    onUpdate={(updated) =>
                      setExperiments((prev) =>
                        prev?.map((x) => x.slug === updated.slug ? updated : x) ?? null
                      )
                    }
                    onDelete={(slug) =>
                      setExperiments((prev) => prev?.filter((x) => x.slug !== slug) ?? null)
                    }
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
