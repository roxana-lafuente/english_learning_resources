import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Lingua-e",
  description: "Privacy Policy for the Lingua-e platform.",
};

const EFFECTIVE_DATE = "April 20, 2026";
const CONTACT_EMAIL = "info@roxanalafuente.com";
const COMPANY_NAME = "Lingua-e";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-[#f8f5f0] min-h-screen py-16 px-6">
        <div className="mx-auto max-w-3xl bg-white rounded-3xl border-2 border-[#f8d7cc] p-8 md:p-14 shadow-sm">
          <h1 className="text-4xl font-extrabold text-neutral-900 mb-2">Privacy Policy</h1>
          <p className="text-neutral-500 text-sm mb-10">Effective date: {EFFECTIVE_DATE}</p>

          <div className="space-y-10 text-[16px] leading-relaxed text-neutral-700">

            <section>
              <p>
                {COMPANY_NAME} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting your
                privacy. This Privacy Policy explains what personal data we collect, why we
                collect it, how we use it, and your rights regarding it. It applies to all users
                of the {COMPANY_NAME} platform at{" "}
                <span className="font-medium">lingua-e.com</span> (the &ldquo;Service&rdquo;).
              </p>
              <p className="mt-3">
                If you are located in the European Economic Area (EEA) or the United Kingdom,
                your rights are also governed by the General Data Protection Regulation (GDPR).
                If you are a California resident, additional rights apply under the California
                Consumer Privacy Act (CCPA).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">1. Data Controller</h2>
              <p>
                The data controller responsible for your personal data is Roxana Lafuente,
                operating under the {COMPANY_NAME} brand, reachable at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[rgb(255,55,1)] hover:underline">
                  {CONTACT_EMAIL}
                </a>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">2. Data We Collect</h2>

              <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.1 Account and identity data</h3>
              <p className="mb-3">When you register or sign in, we collect:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Email address</li>
                <li>Name (optional, may be provided by your OAuth provider)</li>
                <li>Password (stored as a bcrypt hash — we never store your plain-text password)</li>
                <li>OAuth provider identifier (Google or Microsoft account ID) if you sign in via OAuth</li>
                <li>Account creation and last login timestamps</li>
              </ul>

              <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.2 Learning and usage data</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Lessons completed and your score per lesson</li>
                <li>Individual exercise attempts, including your answers and whether they were correct</li>
                <li>Your CEFR level, learning score, and daily practice streak</li>
                <li>Your preferred language setting and native language</li>
                <li>Last practice date</li>
              </ul>

              <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.3 Subscription and payment data</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Subscription status (free, trial, active, cancelled)</li>
                <li>Subscription start and end dates</li>
                <li>PayPal subscription ID and transaction IDs</li>
                <li>Payment amounts and currency</li>
              </ul>
              <p className="mt-2 text-sm text-neutral-500">
                We do not store credit card numbers or bank details. All payment processing is
                handled by PayPal.
              </p>

              <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.4 Feedback and testimonials</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Ratings and written feedback you submit voluntarily</li>
                <li>Testimonials, including your consent for publication</li>
              </ul>

              <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.5 Referral data</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Your unique referral code</li>
                <li>The referral code you used when signing up (if any)</li>
              </ul>

              <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.6 Analytics data (collected by third parties)</h3>
              <p>We use the following third-party analytics tools that collect data automatically:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>
                  <strong>Google Analytics</strong>: collects pageviews, session duration, device
                  type, approximate location (derived from IP), and interaction events. Data is
                  processed by Google LLC. See{" "}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[rgb(255,55,1)] hover:underline">
                    Google&apos;s Privacy Policy
                  </a>.
                </li>
                <li>
                  <strong>Microsoft Clarity</strong>: records anonymized session replays and
                  heatmaps to help us understand how users interact with the Service. Data is
                  processed by Microsoft. See{" "}
                  <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer" className="text-[rgb(255,55,1)] hover:underline">
                    Microsoft&apos;s Privacy Statement
                  </a>.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">3. How We Use Your Data</h2>
              <table className="w-full border border-[#f8d7cc] rounded-xl overflow-hidden text-[15px]">
                <thead>
                  <tr className="bg-[rgb(255,239,234)]">
                    <th className="text-left px-4 py-3 font-semibold text-neutral-800 border-b border-[#f8d7cc]">Purpose</th>
                    <th className="text-left px-4 py-3 font-semibold text-neutral-800 border-b border-[#f8d7cc]">Legal basis (GDPR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f8d7cc]">
                  {[
                    ["Provide and operate the Service", "Contract performance"],
                    ["Authenticate your identity", "Contract performance"],
                    ["Track your learning progress and personalize your experience", "Contract performance"],
                    ["Process payments and manage subscriptions", "Contract performance"],
                    ["Manage the referral program", "Legitimate interest"],
                    ["Show your position on the leaderboard", "Legitimate interest"],
                    ["Analyze usage to improve the Service", "Legitimate interest"],
                    ["Detect and prevent fraud or abuse", "Legitimate interest / Legal obligation"],
                    ["Comply with legal obligations", "Legal obligation"],
                    ["Publish testimonials (only with your explicit consent)", "Consent"],
                  ].map(([purpose, basis], i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[rgb(255,248,246)]"}>
                      <td className="px-4 py-3 text-neutral-700">{purpose}</td>
                      <td className="px-4 py-3 text-neutral-500">{basis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">4. Data Sharing and Third Parties</h2>
              <p className="mb-3">We do not sell your personal data. We share data only as follows:</p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong>PayPal</strong>: to process subscription payments and verify
                  transactions. PayPal acts as an independent data controller for payment data.
                </li>
                <li>
                  <strong>Google</strong>: for analytics (Google Analytics) and OAuth
                  authentication if you sign in with Google.
                </li>
                <li>
                  <strong>Microsoft</strong>: for analytics (Microsoft Clarity) and OAuth
                  authentication if you sign in with Microsoft.
                </li>
                <li>
                  <strong>Railway</strong>: our cloud hosting provider where the Service and
                  database run. Data is stored on servers in the United States.
                </li>
                <li>
                  <strong>Legal requirements</strong>: we may disclose your data if required by
                  law, court order, or to protect the rights, property, or safety of {COMPANY_NAME},
                  our users, or others.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">5. International Data Transfers</h2>
              <p>
                Your data is stored and processed in the United States (via Railway). If you are
                located in the EEA, UK, or Switzerland, your data is transferred outside your
                jurisdiction. Where required, we rely on Standard Contractual Clauses (SCCs) or
                other appropriate safeguards approved under GDPR.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">6. Data Retention</h2>
              <p>
                We retain your personal data for as long as your account is active or as needed
                to provide the Service. If you delete your account, all your personal data
                (including progress, attempts, and payment history) is permanently deleted from
                our systems. Anonymized, aggregated data may be retained for analytics.
              </p>
              <p className="mt-3">
                Access tokens expire after 7 days. Session cookies follow browser defaults.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">7. Cookies</h2>
              <p className="mb-3">We use the following cookies:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Authentication cookies</strong>: set by NextAuth to maintain your
                  session. These are strictly necessary and cannot be disabled.
                </li>
                <li>
                  <strong>Analytics cookies</strong>: set by Google Analytics and Microsoft
                  Clarity to collect usage data. You can opt out via your browser settings or
                  browser extensions such as{" "}
                  <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-[rgb(255,55,1)] hover:underline">
                    Google Analytics Opt-out
                  </a>.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">8. Your Rights</h2>

              <h3 className="text-[17px] font-semibold text-neutral-800 mt-4 mb-2">All users</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Delete your account</strong>: you can permanently delete your account and all associated data from your account settings.</li>
                <li><strong>Update your information</strong>: you can update your name and preferences from your account settings.</li>
              </ul>

              <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">EEA and UK users (GDPR)</h3>
              <p className="mb-2">You also have the right to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Access</strong>: request a copy of the personal data we hold about you.</li>
                <li><strong>Rectification</strong>: request correction of inaccurate data.</li>
                <li><strong>Erasure</strong>: request deletion of your data (&ldquo;right to be forgotten&rdquo;).</li>
                <li><strong>Portability</strong>: receive your data in a structured, machine-readable format.</li>
                <li><strong>Restriction</strong>: request that we restrict processing of your data.</li>
                <li><strong>Object</strong>: object to processing based on legitimate interests.</li>
                <li><strong>Withdraw consent</strong>: where processing is based on consent, withdraw it at any time.</li>
                <li><strong>Lodge a complaint</strong>: with your local data protection authority.</li>
              </ul>

              <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">California residents (CCPA)</h3>
              <p className="mb-2">You have the right to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Know what personal information we collect and how it is used.</li>
                <li>Request deletion of your personal information.</li>
                <li>Opt out of the sale of personal information (we do not sell personal data).</li>
                <li>Non-discrimination for exercising your privacy rights.</li>
              </ul>

              <p className="mt-4">
                To exercise any of these rights, contact us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[rgb(255,55,1)] hover:underline">
                  {CONTACT_EMAIL}
                </a>. We will respond within 30 days (or sooner if required by law).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">9. Security</h2>
              <p>
                We take reasonable technical and organizational measures to protect your personal
                data, including:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Passwords are stored using bcrypt hashing.</li>
                <li>All data is transmitted over HTTPS.</li>
                <li>Access tokens expire after 7 days.</li>
                <li>Database access is restricted to internal services.</li>
              </ul>
              <p className="mt-3">
                No method of transmission over the internet is 100% secure. We cannot guarantee
                absolute security, but we will notify you of any breach affecting your data as
                required by applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">10. Children&apos;s Privacy</h2>
              <p>
                The Service is intended for users who are 18 years of age or older. We do not
                knowingly collect personal data from anyone under 18. If we learn that we have
                collected data from a minor, we will delete it promptly. If you believe a minor
                has provided us with data, please contact us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[rgb(255,55,1)] hover:underline">
                  {CONTACT_EMAIL}
                </a>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">11. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. When we do, we will update
                the effective date at the top of this page. If the changes are material, we will
                notify you by email or through a prominent notice in the Service at least 14 days
                before they take effect. Your continued use of the Service after the effective
                date constitutes your acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">12. Contact</h2>
              <p>
                If you have any questions, requests, or complaints about this Privacy Policy or
                how we handle your data, please contact us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[rgb(255,55,1)] hover:underline">
                  {CONTACT_EMAIL}
                </a>.
              </p>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
