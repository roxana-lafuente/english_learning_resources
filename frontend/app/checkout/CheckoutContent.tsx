"use client";

import Header from "@/components/layout/Header";
import { useT } from "@/lib/i18n";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useSession } from "next-auth/react";
import { apiFetch } from "@/lib/apiFetch";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

type Billing = "monthly" | "yearly" | "test";

function resolveBilling(
  planParam: string | null,
  billingParam: string | null,
): Billing | null {
  if (planParam === "pro_yearly" || billingParam === "yearly") return "yearly";
  if (planParam === "pro_monthly" || billingParam === "monthly") return "monthly";
  if (planParam === "test" || billingParam === "test") return "test";
  return null;
}

function CheckoutContent() {
  const T = useT();
  const C = T.checkout;
  const params = useSearchParams();
  const { data: session, status } = useSession();
  const router = useRouter();
  const urlBilling = resolveBilling(params.get("plan"), params.get("billing"));
  const [storedBilling] = useState<Billing | null>(() => {
    if (typeof window === "undefined") return null;
    return resolveBilling(localStorage.getItem("pending_plan"), null);
  });
  const billing = urlBilling ?? storedBilling;

  useEffect(() => {
    if (urlBilling) {
      const planKey =
        urlBilling === "yearly"
          ? "pro_yearly"
          : urlBilling === "test"
            ? "test"
            : "pro_monthly";
      localStorage.setItem("pending_plan", planKey);
      return;
    }
    if (!storedBilling) {
      router.replace("/pricing");
    }
  }, [urlBilling, storedBilling, router]);

  useEffect(() => {
    if (status === "unauthenticated" && billing) {
      const planId =
        billing === "yearly" ? "pro_yearly" : billing === "test" ? "test" : "pro_monthly";
      router.replace(`/login?callbackUrl=/checkout?plan=${planId}`);
    }
  }, [status, billing, router]);

  useEffect(() => {
    if (!session?.accessToken) return;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    apiFetch(`${apiUrl}/api/v1/users/me/intent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({ intent_type: "almost_buyer" }),
    }).catch(() => {});
  }, [session?.accessToken]);

  if (billing === null || status === "loading" || status === "unauthenticated") {
    return null;
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  const authHeader = { Authorization: `Bearer ${session?.accessToken}` };
  const period = billing === "yearly" ? C.perMonthYearly : C.perMonth;

  const planId =
    billing === "yearly"
      ? process.env.NEXT_PUBLIC_PAYPAL_PLAN_ID_YEARLY ?? ""
      : billing === "test"
        ? process.env.NEXT_PUBLIC_PAYPAL_PLAN_ID_TEST ?? ""
        : process.env.NEXT_PUBLIC_PAYPAL_PLAN_ID_MONTHLY ?? "";

  async function onApprove(data: { subscriptionID?: string | null }) {
    const res = await apiFetch(
      `${apiUrl}/api/v1/payments/paypal/subscription/activate`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeader },
        body: JSON.stringify({ subscription_id: data.subscriptionID, billing }),
      },
    );
    if (!res.ok) {
      router.push("/checkout/failure");
      return;
    }
    localStorage.removeItem("pending_plan");
    router.push("/checkout/success");
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f8f5f0] px-6 py-14">
        <div className="mx-auto max-w-md">
          <h1 className="text-[32px] font-extrabold text-neutral-900 mb-2 mt-8">
            {C.heading}
          </h1>
          <p className="text-neutral-500 text-[16px] mb-10">{C.subheading}</p>

          {/* Order summary */}
          <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] px-6 py-5 mb-8">
            <p className="text-[13px] font-bold text-neutral-400 uppercase tracking-wider mb-3">
              {C.orderSummary}
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[17px] font-bold text-neutral-900">Lingua-e Pro</p>
                <p className="text-[14px] text-neutral-400">
                  {billing === "yearly" ? C.billingYearly : C.billingMonthly}
                </p>
              </div>
              <div className="text-right">
                {billing === "yearly" ? (
                  <>
                    <p className="text-[32px] font-extrabold text-neutral-900">$120</p>
                    <p className="text-[13px] text-neutral-400">$10 / month</p>
                  </>
                ) : billing === "test" ? (
                  <>
                    <p className="text-[32px] font-extrabold text-neutral-900">$1</p>
                    <p className="text-[13px] text-neutral-400">/ month</p>
                  </>
                ) : (
                  <>
                    <p className="text-[32px] font-extrabold text-neutral-900">$25</p>
                    <p className="text-[13px] text-neutral-400">{period}</p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Payment options */}
          <p className="text-[13px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
            {C.payWith}
          </p>

          <PayPalButtons
            style={{ layout: "vertical", color: "gold", shape: "rect", label: "subscribe" }}
            createSubscription={(_data, actions) =>
              actions.subscription.create({ plan_id: planId })
            }
            onApprove={onApprove}
            onError={() => router.push("/checkout/failure")}
          />

          <p className="text-center text-[12px] text-neutral-400 mt-6">{C.secureNote}</p>
        </div>
      </main>
    </>
  );
}

export default function CheckoutPage() {
  return (
    <PayPalScriptProvider
      options={{
        clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID ?? "",
        currency: "USD",
        vault: true,
        intent: "subscription",
        dataNamespace: "paypal",
      }}
    >
      <Suspense>
        <CheckoutContent />
      </Suspense>
    </PayPalScriptProvider>
  );
}
