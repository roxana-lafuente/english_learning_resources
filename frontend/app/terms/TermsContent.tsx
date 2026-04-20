"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useLang } from "@/lib/i18n";

const EFFECTIVE_DATE_EN = "April 20, 2026";
const EFFECTIVE_DATE_ES = "20 de abril de 2026";
const CONTACT_EMAIL = "info@roxanalafuente.com";
const COMPANY_NAME = "Lingua-e";

type Item = { label?: string; text: string };

type Section =
  | { heading: string; body: string; hasEmail?: false; intro?: never; items?: never; outro?: never }
  | { heading: string; body: string; hasEmail: true; intro?: never; items?: never; outro?: never }
  | { heading: string; body?: never; hasEmail?: never; intro?: string; items: Item[]; outro?: string };

const content: Record<"en" | "es", { title: string; effectiveDate: string; sections: Section[] }> = {
  en: {
    title: "Terms and Conditions",
    effectiveDate: `Effective date: ${EFFECTIVE_DATE_EN}`,
    sections: [
      {
        heading: "1. Acceptance of Terms",
        body: `By accessing or using ${COMPANY_NAME} (the "Service"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree to these Terms, do not use the Service. These Terms constitute a legally binding agreement between you and ${COMPANY_NAME}.`,
      },
      {
        heading: "2. Description of Service",
        body: `${COMPANY_NAME} is an online English language learning platform aimed at software developers. The Service includes topic-based lessons, exercises, progress tracking, and other educational features. We reserve the right to modify, suspend, or discontinue any part of the Service at any time without notice.`,
      },
      {
        heading: "3. Eligibility",
        body: "You must be at least 18 years old to use the Service. By using the Service, you represent and warrant that you are 18 years of age or older. If you are under 18, you are not permitted to use the Service.",
      },
      {
        heading: "4. Account Registration",
        body: `You may register using an email address and password or via a supported OAuth provider (Google or Microsoft). You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. You agree to notify us immediately at ${CONTACT_EMAIL} if you suspect unauthorized access. We are not liable for any loss resulting from unauthorized use of your account.`,
      },
      {
        heading: "5. Subscriptions and Payments",
        intro: `${COMPANY_NAME} offers free and paid subscription plans. Paid subscriptions are processed through PayPal. By subscribing, you authorize us to charge your payment method on a recurring basis (monthly or yearly) at the rate displayed at the time of purchase.`,
        items: [
          { label: "Free trial:", text: "New accounts receive a 7-day free trial of the paid plan. No payment is required during the trial." },
          { label: "Auto-renewal:", text: "Paid subscriptions renew automatically at the end of each billing period unless cancelled before the renewal date." },
          { label: "Cancellation:", text: "You may cancel your subscription at any time through your account settings or by contacting us. Cancellation takes effect at the end of the current billing period; you retain access until then." },
          { label: "Refunds:", text: "All purchases are final. We do not offer refunds for partial subscription periods, unused features, or change of mind. If you believe you were charged in error, contact us within 14 days of the charge." },
          { label: "Price changes:", text: "We may change subscription prices with at least 30 days notice. Continued use after the notice period constitutes acceptance of the new price." },
        ],
      },
      {
        heading: "6. Acceptable Use",
        intro: "You agree not to:",
        items: [
          { text: "Use the Service for any unlawful purpose or in violation of any applicable law." },
          { text: "Share, resell, or sublicense access to the Service to any third party." },
          { text: "Attempt to reverse-engineer, decompile, or extract the source code of the Service." },
          { text: "Use automated tools (bots, scrapers) to access or collect data from the Service." },
          { text: "Interfere with or disrupt the integrity or performance of the Service." },
          { text: "Upload or transmit malicious code, viruses, or harmful content." },
          { text: "Impersonate another person or entity." },
        ],
        outro: "We reserve the right to suspend or terminate accounts that violate these rules without notice or refund.",
      },
      {
        heading: "7. Intellectual Property",
        body: `All content on the Service, including but not limited to lessons, exercises, text, graphics, logos, and software, is owned by or licensed to ${COMPANY_NAME} and is protected by applicable intellectual property laws. You are granted a limited, non-exclusive, non-transferable, revocable license to access and use the Service for personal, non-commercial educational purposes. You may not reproduce, distribute, modify, or create derivative works from any content without our prior written consent.`,
      },
      {
        heading: "8. No Guarantee of Results",
        body: `${COMPANY_NAME} provides educational content and tools to support language learning. We do not guarantee any specific learning outcomes, improvements in English proficiency, career advancement, or other results from using the Service. Individual results depend on factors outside our control, including effort, consistency, and prior knowledge.`,
      },
      {
        heading: "9. Disclaimer of Warranties",
        body: `The Service is provided "as is" and "as available" without warranties of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Service will be uninterrupted, error-free, or free of viruses or other harmful components. Your use of the Service is at your sole risk.`,
      },
      {
        heading: "10. Limitation of Liability",
        body: `To the fullest extent permitted by applicable law, ${COMPANY_NAME} and its owners, employees, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising out of or related to your use of or inability to use the Service, even if advised of the possibility of such damages. In no event shall our total liability to you exceed the amount you paid us in the 12 months preceding the claim, or $10 USD, whichever is greater.`,
      },
      {
        heading: "11. Indemnification",
        body: `You agree to indemnify, defend, and hold harmless ${COMPANY_NAME} and its owners, employees, and affiliates from and against any claims, liabilities, damages, losses, and expenses (including reasonable legal fees) arising out of or in any way connected with your use of the Service, your violation of these Terms, or your violation of any rights of another person.`,
      },
      {
        heading: "12. Privacy",
        body: "Your use of the Service is also governed by our Privacy Policy, which is incorporated into these Terms by reference. By using the Service, you consent to the collection and use of your information as described in the Privacy Policy.",
      },
      {
        heading: "13. Termination",
        body: "We may suspend or terminate your account and access to the Service at our sole discretion, with or without cause, and with or without notice. Upon termination, your right to use the Service will immediately cease. Provisions of these Terms that by their nature should survive termination shall survive, including but not limited to Sections 7, 9, 10, and 11.",
      },
      {
        heading: "14. Governing Law and Disputes",
        body: `These Terms shall be governed by and construed in accordance with the laws of Argentina, without regard to its conflict of law provisions. Any dispute arising from or relating to these Terms or the Service shall first be attempted to be resolved informally by contacting us at ${CONTACT_EMAIL}. If not resolved within 30 days, disputes shall be submitted to the competent courts of Buenos Aires, Argentina.`,
      },
      {
        heading: "15. Changes to These Terms",
        body: "We may update these Terms from time to time. When we do, we will update the effective date at the top of this page. If the changes are material, we will notify you by email or through a prominent notice in the Service at least 14 days before the changes take effect. Your continued use of the Service after the effective date constitutes your acceptance of the updated Terms.",
      },
      {
        heading: "16. Miscellaneous",
        items: [
          { label: "Entire agreement:", text: `These Terms constitute the entire agreement between you and ${COMPANY_NAME} regarding the Service.` },
          { label: "Severability:", text: "If any provision of these Terms is found unenforceable, the remaining provisions will remain in full force and effect." },
          { label: "No waiver:", text: "Our failure to enforce any right or provision of these Terms will not be considered a waiver of that right." },
          { label: "Assignment:", text: "You may not assign your rights or obligations under these Terms. We may assign ours without restriction." },
        ],
      },
      {
        heading: "17. Contact",
        body: `If you have any questions about these Terms, please contact us at ${CONTACT_EMAIL}.`,
      },
    ],
  },
  es: {
    title: "Términos y Condiciones",
    effectiveDate: `Fecha de vigencia: ${EFFECTIVE_DATE_ES}`,
    sections: [
      {
        heading: "1. Aceptación de los Términos",
        body: `Al acceder o utilizar ${COMPANY_NAME} (el "Servicio"), aceptas quedar vinculado por estos Términos y Condiciones ("Términos"). Si no estás de acuerdo con estos Términos, no utilices el Servicio. Estos Términos constituyen un acuerdo legalmente vinculante entre tú y ${COMPANY_NAME}.`,
      },
      {
        heading: "2. Descripción del Servicio",
        body: `${COMPANY_NAME} es una plataforma de aprendizaje de inglés en línea dirigida a desarrolladores de software. El Servicio incluye lecciones temáticas, ejercicios, seguimiento del progreso y otras funciones educativas. Nos reservamos el derecho de modificar, suspender o discontinuar cualquier parte del Servicio en cualquier momento sin previo aviso.`,
      },
      {
        heading: "3. Elegibilidad",
        body: "Debes tener al menos 18 años para utilizar el Servicio. Al utilizar el Servicio, declaras y garantizas que tienes 18 años o más. Si eres menor de 18 años, no tienes permitido utilizar el Servicio.",
      },
      {
        heading: "4. Registro de Cuenta",
        body: "Puedes registrarte utilizando una dirección de correo electrónico y contraseña, o a través de un proveedor OAuth compatible (Google o Microsoft). Eres responsable de mantener la confidencialidad de las credenciales de tu cuenta y de toda la actividad que ocurra bajo tu cuenta. Acepta notificarnos de inmediato si sospechas un acceso no autorizado. No somos responsables de ninguna pérdida derivada del uso no autorizado de tu cuenta.",
      },
      {
        heading: "5. Suscripciones y Pagos",
        intro: `${COMPANY_NAME} ofrece planes de suscripción gratuitos y de pago. Las suscripciones de pago se procesan a través de PayPal. Al suscribirte, nos autorizas a cobrar tu método de pago de forma recurrente (mensual o anual) a la tarifa mostrada en el momento de la compra.`,
        items: [
          { label: "Prueba gratuita:", text: "Las nuevas cuentas reciben 7 días de prueba gratuita del plan de pago. No se requiere pago durante el período de prueba." },
          { label: "Renovación automática:", text: "Las suscripciones de pago se renuevan automáticamente al final de cada período de facturación, a menos que se cancelen antes de la fecha de renovación." },
          { label: "Cancelación:", text: "Puedes cancelar tu suscripción en cualquier momento desde la configuración de tu cuenta o contactándonos. La cancelación tiene efecto al final del período de facturación actual; conservas el acceso hasta entonces." },
          { label: "Reembolsos:", text: "Todas las compras son definitivas. No ofrecemos reembolsos por períodos de suscripción parciales, funciones no utilizadas ni cambio de opinión. Si crees que se te cobró por error, contáctanos dentro de los 14 días posteriores al cobro." },
          { label: "Cambios de precio:", text: "Podemos cambiar los precios de suscripción con al menos 30 días de aviso. El uso continuado después del período de aviso constituye la aceptación del nuevo precio." },
        ],
      },
      {
        heading: "6. Uso Aceptable",
        intro: "Aceptas no:",
        items: [
          { text: "Utilizar el Servicio para cualquier propósito ilegal o en violación de cualquier ley aplicable." },
          { text: "Compartir, revender o sublicenciar el acceso al Servicio a terceros." },
          { text: "Intentar hacer ingeniería inversa, descompilar o extraer el código fuente del Servicio." },
          { text: "Usar herramientas automatizadas (bots, scrapers) para acceder o recopilar datos del Servicio." },
          { text: "Interferir o interrumpir la integridad o el rendimiento del Servicio." },
          { text: "Cargar o transmitir código malicioso, virus o contenido dañino." },
          { text: "Hacerte pasar por otra persona o entidad." },
        ],
        outro: "Nos reservamos el derecho de suspender o cancelar cuentas que violen estas reglas sin previo aviso ni reembolso.",
      },
      {
        heading: "7. Propiedad Intelectual",
        body: `Todo el contenido del Servicio, incluyendo pero no limitado a lecciones, ejercicios, texto, gráficos, logotipos y software, es propiedad de o tiene licencia de ${COMPANY_NAME} y está protegido por las leyes de propiedad intelectual aplicables. Se te otorga una licencia limitada, no exclusiva, intransferible y revocable para acceder y utilizar el Servicio con fines educativos personales y no comerciales. No puedes reproducir, distribuir, modificar ni crear obras derivadas de ningún contenido sin nuestro consentimiento previo por escrito.`,
      },
      {
        heading: "8. Sin Garantía de Resultados",
        body: `${COMPANY_NAME} proporciona contenido educativo y herramientas para apoyar el aprendizaje de idiomas. No garantizamos ningún resultado de aprendizaje específico, mejoras en el dominio del inglés, avance profesional u otros resultados del uso del Servicio. Los resultados individuales dependen de factores fuera de nuestro control, incluidos el esfuerzo, la constancia y el conocimiento previo.`,
      },
      {
        heading: "9. Exclusión de Garantías",
        body: `El Servicio se proporciona "tal cual" y "según disponibilidad" sin garantías de ningún tipo, expresas o implícitas, incluidas, entre otras, las garantías de comerciabilidad, idoneidad para un propósito particular y no infracción. No garantizamos que el Servicio sea ininterrumpido, sin errores ni libre de virus u otros componentes dañinos. El uso del Servicio es bajo tu propio riesgo.`,
      },
      {
        heading: "10. Limitación de Responsabilidad",
        body: `En la medida máxima permitida por la ley aplicable, ${COMPANY_NAME} y sus propietarios, empleados y afiliados no serán responsables por daños indirectos, incidentales, especiales, consecuentes o punitivos, incluida la pérdida de beneficios, datos o buena voluntad, que surjan de o estén relacionados con tu uso o incapacidad para usar el Servicio, incluso si se advirtió de la posibilidad de dichos daños. En ningún caso nuestra responsabilidad total hacia ti superará el monto que nos pagaste en los 12 meses anteriores a la reclamación, o $10 USD, lo que sea mayor.`,
      },
      {
        heading: "11. Indemnización",
        body: `Aceptas indemnizar, defender y eximir de responsabilidad a ${COMPANY_NAME} y a sus propietarios, empleados y afiliados frente a cualquier reclamación, responsabilidad, daño, pérdida y gasto (incluidos honorarios legales razonables) que surja de o esté relacionado con tu uso del Servicio, tu violación de estos Términos o tu violación de los derechos de otra persona.`,
      },
      {
        heading: "12. Privacidad",
        body: "El uso del Servicio también está regido por nuestra Política de Privacidad, que se incorpora a estos Términos por referencia. Al utilizar el Servicio, consientes la recopilación y el uso de tu información según se describe en la Política de Privacidad.",
      },
      {
        heading: "13. Rescisión",
        body: "Podemos suspender o cancelar tu cuenta y el acceso al Servicio a nuestra sola discreción, con o sin causa, y con o sin previo aviso. Tras la rescisión, tu derecho a utilizar el Servicio cesará de inmediato. Las disposiciones de estos Términos que por su naturaleza deban sobrevivir a la rescisión lo harán, incluidas, entre otras, las Secciones 7, 9, 10 y 11.",
      },
      {
        heading: "14. Ley Aplicable y Disputas",
        body: `Estos Términos se regirán e interpretarán de acuerdo con las leyes de Argentina, sin tener en cuenta sus disposiciones sobre conflicto de leyes. Cualquier disputa que surja de o esté relacionada con estos Términos o el Servicio se intentará resolver primero de manera informal contactándonos en ${CONTACT_EMAIL}. Si no se resuelve en 30 días, las disputas se someterán a los tribunales competentes de Buenos Aires, Argentina.`,
      },
      {
        heading: "15. Cambios en estos Términos",
        body: "Podemos actualizar estos Términos de vez en cuando. Cuando lo hagamos, actualizaremos la fecha de vigencia en la parte superior de esta página. Si los cambios son sustanciales, te notificaremos por correo electrónico o mediante un aviso destacado en el Servicio al menos 14 días antes de que los cambios entren en vigor. El uso continuado del Servicio después de la fecha de vigencia constituye tu aceptación de los Términos actualizados.",
      },
      {
        heading: "16. Disposiciones Generales",
        items: [
          { label: "Acuerdo completo:", text: `Estos Términos constituyen el acuerdo completo entre tú y ${COMPANY_NAME} con respecto al Servicio.` },
          { label: "Divisibilidad:", text: "Si alguna disposición de estos Términos se considera inaplicable, las disposiciones restantes permanecerán en plena vigencia." },
          { label: "Sin renuncia:", text: "El hecho de que no apliquemos algún derecho o disposición de estos Términos no se considerará una renuncia a ese derecho." },
          { label: "Cesión:", text: "No puedes ceder tus derechos u obligaciones bajo estos Términos. Nosotros podemos ceder los nuestros sin restricciones." },
        ],
      },
      {
        heading: "17. Contacto",
        body: `Si tienes alguna pregunta sobre estos Términos, contáctanos en ${CONTACT_EMAIL}.`,
      },
    ],
  },
};

export default function TermsContent() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <>
      <Header />
      <main className="bg-[#f8f5f0] min-h-screen py-16 px-6">
        <div className="mx-auto max-w-3xl bg-white rounded-3xl border-2 border-[#f8d7cc] p-8 md:p-14 shadow-sm">
          <h1 className="text-4xl font-extrabold text-neutral-900 mb-2">{t.title}</h1>
          <p className="text-neutral-500 text-sm mb-10">{t.effectiveDate}</p>

          <div className="prose prose-neutral max-w-none space-y-10 text-[16px] leading-relaxed text-neutral-700">
            {t.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold text-neutral-900 mb-3">{section.heading}</h2>

                {"body" in section && section.body && (
                  <p>{section.body}</p>
                )}

                {"intro" in section && section.intro && (
                  <p className="mb-3">{section.intro}</p>
                )}

                {"items" in section && section.items && (
                  <ul className="list-disc pl-6 space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i}>
                        {item.label && <strong>{item.label} </strong>}
                        {item.text}
                      </li>
                    ))}
                  </ul>
                )}

                {"outro" in section && section.outro && (
                  <p className="mt-3">{section.outro}</p>
                )}
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
