"use client";

import Header from "@/components/layout/Header";
import { useT } from "@/lib/i18n";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

function CheckoutContent() {
  const T = useT();
  const C = T.checkout;
  const params = useSearchParams();
  const billing = params.get("billing") === "yearly" ? "yearly" : "monthly";
  const period = billing === "yearly" ? C.perMonthYearly : C.perMonth;
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace(`/login?callbackUrl=/checkout?billing=${billing}`);
    }
  }, [status, billing, router]);

  if (status === "loading" || status === "unauthenticated") {
    return null;
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  const authHeader = { Authorization: `Bearer ${session?.accessToken}` };

  const planId = billing === "yearly"
    ? process.env.NEXT_PUBLIC_PAYPAL_PLAN_ID_YEARLY ?? ""
    : process.env.NEXT_PUBLIC_PAYPAL_PLAN_ID_MONTHLY ?? "";

  async function onApprove(data: { subscriptionID?: string | null }) {
    const res = await fetch(`${apiUrl}/api/v1/payments/paypal/subscription/activate`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeader },
      body: JSON.stringify({ subscription_id: data.subscriptionID, billing }),
    });
    if (!res.ok) {
      router.push("/checkout/failure");
      return;
    }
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
                <p className="text-[14px] text-neutral-400">{billing === "yearly" ? C.billingYearly : C.billingMonthly}</p>
              </div>
              <div className="text-right">
                {billing === "yearly" ? (
                  <>
                    <p className="text-[32px] font-extrabold text-neutral-900">$120</p>
                    <p className="text-[13px] text-neutral-400">$10 / month</p>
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
