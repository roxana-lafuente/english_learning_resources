"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type DailyCount = { date: string; count: number };
type DailyRevenue = { date: string; revenue_usd: number };

type UserFeedbackItem = {
  id: string;
  user_email: string | null;
  rating: number;
  missing_features: string | null;
  what_didnt_work: string | null;
  source: string;
  created_at: string;
};

type AnalyticsData = {
  generated_at: string;
  total_users: number;
  dau: number;
  wau: number;
  mau: number;
  active_users_count: number;
  active_users_pct: number;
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
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function pct(numerator: number, denominator: number): string {
  if (!denominator) return "0%";
  return `${((numerator / denominator) * 100).toFixed(1)}%`;
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string | number;
  sub?: string;
}) {
  return (
    <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-6 flex flex-col gap-1">
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
        {label}
      </span>
      <span className="text-3xl font-bold text-gray-900">{value}</span>
      {sub && <span className="text-sm text-gray-500">{sub}</span>}
    </div>
  );
}

function BarChart({
  data,
  getValue,
  formatValue,
  label,
}: {
  data: DailyCount[] | DailyRevenue[];
  getValue: (d: DailyCount | DailyRevenue) => number;
  formatValue?: (v: number) => string;
  label: string;
}) {
  const values = data.map(getValue);
  const max = Math.max(...values, 1);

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
                  backgroundColor: "rgb(255,55,1)",
                  opacity: 0.8,
                }}
              />
              {/* Tooltip */}
              <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col items-center z-10 pointer-events-none">
                <div className="bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                  {("date" in d ? d.date : "")}: {formatValue ? formatValue(v) : v}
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
        </span>
        <span className="flex items-center gap-1">
          <span
            className="inline-block w-3 h-3 rounded-full"
            style={{ backgroundColor: "rgb(255,180,100)" }}
          />
          Trial: <strong>{trial}</strong>
        </span>
        <span className="flex items-center gap-1">
          <span
            className="inline-block w-3 h-3 rounded-full"
            style={{ backgroundColor: "rgb(255,55,1)" }}
          />
          Paid: <strong>{paid}</strong>
        </span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

type Tab = "overview" | "feedback";

export default function AdminAnalyticsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

  const [data, setData] = useState<AnalyticsData | null>(null);
  const [feedback, setFeedback] = useState<UserFeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;

    async function fetchAnalytics() {
      const headers = {
        Authorization: `Bearer ${(session as { accessToken?: string })?.accessToken ?? ""}`,
      };
      try {
        const [analyticsRes, feedbackRes] = await Promise.all([
          fetch(`${apiUrl}/api/v1/admin/analytics`, { headers }),
          fetch(`${apiUrl}/api/v1/admin/user-feedback`, { headers }),
        ]);
        if (analyticsRes.status === 403) {
          setError("not_authorized");
          return;
        }
        if (!analyticsRes.ok) {
          setError("fetch_failed");
          return;
        }
        const json: AnalyticsData = await analyticsRes.json();
        setData(json);
        if (feedbackRes.ok) {
          const fb = await feedbackRes.json();
          setFeedback(fb.items ?? []);
        }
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
  const { total_users, dau, wau, mau, active_users_count, active_users_pct, d7_retention_pct, subscription_breakdown } = data;
  const { free, trial, paid } = subscription_breakdown;

  return (
    <div className="min-h-screen bg-[#f8f5f0]">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Admin analytics
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Generated at {generatedAt}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b-2 border-[#f8d7cc]">
          {(["overview", "feedback"] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-semibold capitalize rounded-t-lg transition-colors ${
                activeTab === tab
                  ? "bg-white border-2 border-b-0 border-[#f8d7cc] text-gray-900"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview tab */}
        {activeTab === "overview" && (
          <>
            {/* Row 1: counts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <StatCard label="Total users" value={total_users} />
              <StatCard label="DAU" value={dau} sub="Today" />
              <StatCard label="WAU" value={wau} sub="Last 7 days" />
              <StatCard label="MAU" value={mau} sub="Last 30 days" />
              <StatCard
                label="Active users"
                value={active_users_count}
                sub={`${active_users_pct.toFixed(1)}% of total`}
              />
              <StatCard
                label="Free users"
                value={free}
                sub={pct(free, total_users)}
              />
              <StatCard
                label="Trial users"
                value={trial}
                sub={pct(trial, total_users)}
              />
              <StatCard
                label="Premium users"
                value={paid}
                sub={pct(paid, total_users)}
              />
            </div>

            {/* Row 2: engagement ratios */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              <StatCard
                label="Active users"
                value={`${active_users_pct.toFixed(1)}%`}
                sub="ever attempted"
              />
              <StatCard
                label="DAU / MAU"
                value={pct(dau, mau)}
                sub="stickiness"
              />
              <StatCard
                label="WAU / MAU"
                value={pct(wau, mau)}
                sub="weekly engagement"
              />
              <StatCard
                label="MAU / Total"
                value={pct(mau, total_users)}
                sub="monthly reach"
              />
              <StatCard
                label="D7 retention"
                value={`${d7_retention_pct.toFixed(1)}%`}
                sub="cohort: 14-7 days ago"
              />
            </div>

            {/* Charts row */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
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
                  label="Clicked upgrade, not paid"
                  value={data.clicked_upgrade_not_paid}
                  sub="buyer_intent_at set"
                />
                <StatCard
                  label="Started checkout, not paid"
                  value={data.started_checkout_not_paid}
                  sub="almost_buyer_at set"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
            <section className="mb-8">
              <FunnelBar free={free} trial={trial} paid={paid} />
            </section>
          </>
        )}

        {/* Feedback tab */}
        {activeTab === "feedback" && (
          <section>
            {feedback.length === 0 ? (
              <p className="text-sm text-gray-500">No feedback yet.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {feedback.map((item) => (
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
      </div>
    </div>
  );
}
