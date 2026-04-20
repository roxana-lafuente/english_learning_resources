import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions — Lingua-e",
  description: "Terms and Conditions for using the Lingua-e platform.",
};

const EFFECTIVE_DATE = "April 20, 2026";
const CONTACT_EMAIL = "hello@lingua-e.com";
const COMPANY_NAME = "Lingua-e";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-[#f8f5f0] min-h-screen py-16 px-6">
        <div className="mx-auto max-w-3xl bg-white rounded-3xl border-2 border-[#f8d7cc] p-8 md:p-14 shadow-sm">
          <h1 className="text-4xl font-extrabold text-neutral-900 mb-2">Terms and Conditions</h1>
          <p className="text-neutral-500 text-sm mb-10">Effective date: {EFFECTIVE_DATE}</p>

          <div className="prose prose-neutral max-w-none space-y-10 text-[16px] leading-relaxed text-neutral-700">

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing or using {COMPANY_NAME} (the &ldquo;Service&rdquo;), you agree to be bound by these
                Terms and Conditions (&ldquo;Terms&rdquo;). If you do not agree to these Terms, do not use the
                Service. These Terms constitute a legally binding agreement between you and {COMPANY_NAME}.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">2. Description of Service</h2>
              <p>
                {COMPANY_NAME} is an online English language learning platform aimed at software
                developers. The Service includes topic-based lessons, exercises, progress tracking,
                and other educational features. We reserve the right to modify, suspend, or discontinue
                any part of the Service at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">3. Eligibility</h2>
              <p>
                You must be at least 13 years old to use the Service. By using the Service, you
                represent and warrant that you meet this requirement. If you are under 18, you
                represent that your parent or guardian has reviewed and agreed to these Terms on
                your behalf.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">4. Account Registration</h2>
              <p>
                You may register using an email address and password or via a supported OAuth
                provider (Google or Microsoft). You are responsible for maintaining the
                confidentiality of your account credentials and for all activity that occurs under
                your account. You agree to notify us immediately at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[rgb(255,55,1)] hover:underline">{CONTACT_EMAIL}</a>{" "}
                if you suspect unauthorized access. We are not liable for any loss resulting from
                unauthorized use of your account.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">5. Subscriptions and Payments</h2>
              <p className="mb-3">
                {COMPANY_NAME} offers free and paid subscription plans. Paid subscriptions are
                processed through PayPal. By subscribing, you authorize us to charge your payment
                method on a recurring basis (monthly or yearly) at the rate displayed at the time
                of purchase.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Free trial:</strong> New accounts receive a 7-day free trial of the paid
                  plan. No payment is required during the trial.
                </li>
                <li>
                  <strong>Auto-renewal:</strong> Paid subscriptions renew automatically at the end
                  of each billing period unless cancelled before the renewal date.
                </li>
                <li>
                  <strong>Cancellation:</strong> You may cancel your subscription at any time through
                  your account settings or by contacting us. Cancellation takes effect at the end of
                  the current billing period; you retain access until then.
                </li>
                <li>
                  <strong>Refunds:</strong> All purchases are final. We do not offer refunds for
                  partial subscription periods, unused features, or change of mind. If you believe
                  you were charged in error, contact us within 14 days of the charge.
                </li>
                <li>
                  <strong>Price changes:</strong> We may change subscription prices with at least
                  30 days notice. Continued use after the notice period constitutes acceptance of
                  the new price.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">6. Acceptable Use</h2>
              <p className="mb-3">You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Use the Service for any unlawful purpose or in violation of any applicable law.</li>
                <li>Share, resell, or sublicense access to the Service to any third party.</li>
                <li>Attempt to reverse-engineer, decompile, or extract the source code of the Service.</li>
                <li>Use automated tools (bots, scrapers) to access or collect data from the Service.</li>
                <li>Interfere with or disrupt the integrity or performance of the Service.</li>
                <li>Upload or transmit malicious code, viruses, or harmful content.</li>
                <li>Impersonate another person or entity.</li>
              </ul>
              <p className="mt-3">
                We reserve the right to suspend or terminate accounts that violate these rules
                without notice or refund.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">7. Intellectual Property</h2>
              <p>
                All content on the Service, including but not limited to lessons, exercises, text,
                graphics, logos, and software, is owned by or licensed to {COMPANY_NAME} and is
                protected by applicable intellectual property laws. You are granted a limited,
                non-exclusive, non-transferable, revocable license to access and use the Service
                for personal, non-commercial educational purposes. You may not reproduce,
                distribute, modify, or create derivative works from any content without our prior
                written consent.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">8. No Guarantee of Results</h2>
              <p>
                {COMPANY_NAME} provides educational content and tools to support language learning.
                We do not guarantee any specific learning outcomes, improvements in English
                proficiency, career advancement, or other results from using the Service.
                Individual results depend on factors outside our control, including effort,
                consistency, and prior knowledge.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">9. Disclaimer of Warranties</h2>
              <p>
                THE SERVICE IS PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; WITHOUT WARRANTIES OF
                ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF
                MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO
                NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF
                VIRUSES OR OTHER HARMFUL COMPONENTS. YOUR USE OF THE SERVICE IS AT YOUR SOLE RISK.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">10. Limitation of Liability</h2>
              <p>
                TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, {COMPANY_NAME.toUpperCase()} AND
                ITS OWNERS, EMPLOYEES, AND AFFILIATES SHALL NOT BE LIABLE FOR ANY INDIRECT,
                INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS,
                DATA, OR GOODWILL, ARISING OUT OF OR RELATED TO YOUR USE OF OR INABILITY TO USE
                THE SERVICE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. IN NO EVENT SHALL
                OUR TOTAL LIABILITY TO YOU EXCEED THE AMOUNT YOU PAID US IN THE 12 MONTHS
                PRECEDING THE CLAIM, OR $10 USD, WHICHEVER IS GREATER.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">11. Indemnification</h2>
              <p>
                You agree to indemnify, defend, and hold harmless {COMPANY_NAME} and its owners,
                employees, and affiliates from and against any claims, liabilities, damages, losses,
                and expenses (including reasonable legal fees) arising out of or in any way connected
                with your use of the Service, your violation of these Terms, or your violation of
                any rights of another person.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">12. Privacy</h2>
              <p>
                Your use of the Service is also governed by our Privacy Policy, which is
                incorporated into these Terms by reference. By using the Service, you consent to
                the collection and use of your information as described in the Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">13. Termination</h2>
              <p>
                We may suspend or terminate your account and access to the Service at our sole
                discretion, with or without cause, and with or without notice. Upon termination,
                your right to use the Service will immediately cease. Provisions of these Terms
                that by their nature should survive termination shall survive, including but not
                limited to Sections 7, 9, 10, and 11.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">14. Governing Law and Disputes</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of
                Argentina, without regard to its conflict of law provisions. Any dispute arising
                from or relating to these Terms or the Service shall first be attempted to be
                resolved informally by contacting us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[rgb(255,55,1)] hover:underline">{CONTACT_EMAIL}</a>.
                If not resolved within 30 days, disputes shall be submitted to the competent
                courts of Buenos Aires, Argentina.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">15. Changes to These Terms</h2>
              <p>
                We may update these Terms from time to time. When we do, we will update the
                effective date at the top of this page. If the changes are material, we will notify
                you by email or through a prominent notice in the Service at least 14 days before
                the changes take effect. Your continued use of the Service after the effective date
                constitutes your acceptance of the updated Terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">16. Miscellaneous</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Entire agreement:</strong> These Terms constitute the entire agreement
                  between you and {COMPANY_NAME} regarding the Service.
                </li>
                <li>
                  <strong>Severability:</strong> If any provision of these Terms is found
                  unenforceable, the remaining provisions will remain in full force and effect.
                </li>
                <li>
                  <strong>No waiver:</strong> Our failure to enforce any right or provision of
                  these Terms will not be considered a waiver of that right.
                </li>
                <li>
                  <strong>Assignment:</strong> You may not assign your rights or obligations under
                  these Terms. We may assign ours without restriction.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">17. Contact</h2>
              <p>
                If you have any questions about these Terms, please contact us at{" "}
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
