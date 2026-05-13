"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useLang } from "@/lib/i18n";

const EFFECTIVE_DATE_EN = "April 20, 2026";
const EFFECTIVE_DATE_ES = "20 de abril de 2026";
const CONTACT_EMAIL = "info@roxanalafuente.com";
const COMPANY_NAME = "Lingua-e";

export default function PrivacyContent() {
  const { lang } = useLang();

  const effectiveDate = lang === "es" ? EFFECTIVE_DATE_ES : EFFECTIVE_DATE_EN;

  return (
    <>
      <Header />
      <main className="bg-[#f8f5f0] min-h-screen py-16 px-6">
        <div className="mx-auto max-w-3xl bg-white rounded-3xl border-2 border-[#f8d7cc] p-8 md:p-14 shadow-sm">
          {lang === "es" ? (
            <>
              <h1 className="text-4xl font-extrabold text-neutral-900 mb-2">Política de Privacidad</h1>
              <p className="text-neutral-500 text-sm mb-10">Fecha de vigencia: {effectiveDate}</p>
              <div className="space-y-10 text-[16px] leading-relaxed text-neutral-700">

                <section>
                  <p>
                    {COMPANY_NAME} (&ldquo;nosotros&rdquo; o &ldquo;nuestro&rdquo;) se compromete a proteger tu privacidad.
                    Esta Política de Privacidad explica qué datos personales recopilamos, por qué los
                    recopilamos, cómo los usamos y cuáles son tus derechos al respecto. Se aplica a todos
                    los usuarios de la plataforma {COMPANY_NAME} en{" "}
                    <span className="font-medium">lingua-e.com</span> (el &ldquo;Servicio&rdquo;).
                  </p>
                  <p className="mt-3">
                    Si te encuentras en el Espacio Económico Europeo (EEE) o el Reino Unido, tus derechos
                    también están regidos por el Reglamento General de Protección de Datos (RGPD). Si eres
                    residente de California, se aplican derechos adicionales bajo la Ley de Privacidad del
                    Consumidor de California (CCPA).
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">1. Responsable del Tratamiento</h2>
                  <p>
                    El responsable del tratamiento de tus datos personales es Roxana Lafuente, que opera
                    bajo la marca {COMPANY_NAME}, contactable en{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-[rgb(255,55,1)] hover:underline">
                      {CONTACT_EMAIL}
                    </a>.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">2. Datos que Recopilamos</h2>

                  <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.1 Datos de cuenta e identidad</h3>
                  <p className="mb-3">Cuando te registras o inicias sesión, recopilamos:</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Dirección de correo electrónico</li>
                    <li>Nombre (opcional, puede ser proporcionado por tu proveedor OAuth)</li>
                    <li>Contraseña (almacenada como hash bcrypt, nunca guardamos tu contraseña en texto plano)</li>
                    <li>Identificador del proveedor OAuth (ID de cuenta de Google o Microsoft) si inicias sesión con OAuth</li>
                    <li>Marca de tiempo de creación de cuenta y último inicio de sesión</li>
                  </ul>

                  <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.2 Datos de aprendizaje y uso</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Lecciones completadas y tu puntuación por lección</li>
                    <li>Intentos de ejercicios individuales, incluidas tus respuestas y si fueron correctas</li>
                    <li>Tu nivel CEFR, puntuación de aprendizaje y racha de práctica diaria</li>
                    <li>Tu configuración de idioma preferida e idioma nativo</li>
                    <li>Fecha de última práctica</li>
                  </ul>

                  <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.3 Datos de suscripción y pago</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Estado de suscripción (gratuito, prueba, activo, cancelado)</li>
                    <li>Fechas de inicio y fin de la suscripción</li>
                    <li>ID de suscripción de PayPal e IDs de transacción</li>
                    <li>Importes de pago y moneda</li>
                  </ul>
                  <p className="mt-2 text-sm text-neutral-500">
                    No almacenamos números de tarjeta de crédito ni datos bancarios. Todo el procesamiento
                    de pagos es gestionado por PayPal.
                  </p>

                  <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.4 Comentarios y testimonios</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Valoraciones y comentarios escritos que envías voluntariamente</li>
                    <li>Testimonios, incluido tu consentimiento para su publicación</li>
                  </ul>

                  <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.5 Datos de referidos</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Tu código de referido único</li>
                    <li>El código de referido que usaste al registrarte (si aplica)</li>
                  </ul>

                  <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.6 Datos analíticos (recopilados por terceros)</h3>
                  <p>Utilizamos las siguientes herramientas de análisis de terceros que recopilan datos automáticamente:</p>
                  <ul className="list-disc pl-6 space-y-2 mt-2">
                    <li>
                      <strong>Google Analytics</strong>: recopila visitas a páginas, duración de sesión,
                      tipo de dispositivo, ubicación aproximada (derivada de IP) y eventos de interacción.
                      Los datos son procesados por Google LLC. Consulta la{" "}
                      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[rgb(255,55,1)] hover:underline">
                        Política de Privacidad de Google
                      </a>.
                    </li>
                    <li>
                      <strong>Microsoft Clarity</strong>: registra repeticiones de sesión anonimizadas y
                      mapas de calor para ayudarnos a entender cómo los usuarios interactúan con el Servicio.
                      Los datos son procesados por Microsoft. Consulta la{" "}
                      <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer" className="text-[rgb(255,55,1)] hover:underline">
                        Declaración de Privacidad de Microsoft
                      </a>.
                    </li>
                  </ul>

                  <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.7 Identificadores de atribución y analítica que establecemos nosotros</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>utm_source</strong>: una breve cadena de atribución de marketing capturada la primera vez que llegas al Servicio desde un enlace rastreado. La conservamos en tu registro de usuario al registrarte, para entender qué canales traen usuarios a {COMPANY_NAME}. Nunca la compartimos externamente.
                    </li>
                    <li>
                      <strong>anon_session_id</strong>: un identificador aleatorio del navegador (UUID) que vincula tu actividad de práctica anterior al registro con tu cuenta autenticada, para que podamos medir si el flujo de prueba gratuita lleva al registro. No es un dato personal. Lo conservamos durante la vida útil de tu cuenta; puedes eliminarlo eliminando tu cuenta.
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">3. Cómo Usamos tus Datos</h2>
                  <table className="w-full border border-[#f8d7cc] rounded-xl overflow-hidden text-[15px]">
                    <thead>
                      <tr className="bg-[rgb(255,239,234)]">
                        <th className="text-left px-4 py-3 font-semibold text-neutral-800 border-b border-[#f8d7cc]">Finalidad</th>
                        <th className="text-left px-4 py-3 font-semibold text-neutral-800 border-b border-[#f8d7cc]">Base legal (RGPD)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f8d7cc]">
                      {[
                        ["Proporcionar y operar el Servicio", "Ejecución del contrato"],
                        ["Autenticar tu identidad", "Ejecución del contrato"],
                        ["Seguir tu progreso de aprendizaje y personalizar tu experiencia", "Ejecución del contrato"],
                        ["Procesar pagos y gestionar suscripciones", "Ejecución del contrato"],
                        ["Gestionar el programa de referidos", "Interés legítimo"],
                        ["Mostrar tu posición en la tabla de clasificación", "Interés legítimo"],
                        ["Analizar el uso para mejorar el Servicio", "Interés legítimo"],
                        ["Detectar y prevenir fraudes o abusos", "Interés legítimo / Obligación legal"],
                        ["Cumplir con obligaciones legales", "Obligación legal"],
                        ["Publicar testimonios (solo con tu consentimiento explícito)", "Consentimiento"],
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
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">4. Compartir Datos y Terceros</h2>
                  <p className="mb-3">No vendemos tus datos personales. Solo compartimos datos de la siguiente manera:</p>
                  <ul className="list-disc pl-6 space-y-3">
                    <li><strong>PayPal</strong>: para procesar pagos de suscripción y verificar transacciones. PayPal actúa como responsable independiente del tratamiento de los datos de pago.</li>
                    <li><strong>Google</strong>: para análisis (Google Analytics) y autenticación OAuth si inicias sesión con Google.</li>
                    <li><strong>Microsoft</strong>: para análisis (Microsoft Clarity) y autenticación OAuth si inicias sesión con Microsoft.</li>
                    <li><strong>Railway</strong>: nuestro proveedor de alojamiento en la nube donde se ejecutan el Servicio y la base de datos. Los datos se almacenan en servidores en Estados Unidos.</li>
                    <li><strong>Requisitos legales</strong>: podemos divulgar tus datos si lo exige la ley, una orden judicial, o para proteger los derechos, la propiedad o la seguridad de {COMPANY_NAME}, nuestros usuarios u otros.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">5. Transferencias Internacionales de Datos</h2>
                  <p>
                    Tus datos se almacenan y procesan en Estados Unidos (a través de Railway). Si te
                    encuentras en el EEE, Reino Unido o Suiza, tus datos se transfieren fuera de tu
                    jurisdicción. Cuando sea necesario, nos basamos en Cláusulas Contractuales Tipo (CCT)
                    u otras garantías apropiadas aprobadas bajo el RGPD.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">6. Retención de Datos</h2>
                  <p>
                    Conservamos tus datos personales mientras tu cuenta esté activa o sea necesario para
                    prestar el Servicio. Si eliminas tu cuenta, todos tus datos personales (incluido el
                    progreso, los intentos y el historial de pagos) se eliminan permanentemente de nuestros
                    sistemas. Los datos anonimizados y agregados pueden conservarse para análisis.
                  </p>
                  <p className="mt-3">
                    Los tokens de acceso expiran después de 7 días. Las cookies de sesión siguen los
                    valores predeterminados del navegador.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">7. Cookies</h2>
                  <p className="mb-3">Utilizamos las siguientes cookies:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Cookies de autenticación</strong>: establecidas por NextAuth para mantener
                      tu sesión. Son estrictamente necesarias y no se pueden desactivar.
                    </li>
                    <li>
                      <strong>Cookies analíticas</strong>: establecidas por Google Analytics y Microsoft
                      Clarity para recopilar datos de uso. Puedes optar por no participar a través de la
                      configuración de tu navegador o extensiones como{" "}
                      <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-[rgb(255,55,1)] hover:underline">
                        Google Analytics Opt-out
                      </a>.
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">8. Tus Derechos</h2>

                  <h3 className="text-[17px] font-semibold text-neutral-800 mt-4 mb-2">Todos los usuarios</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li><strong>Eliminar tu cuenta</strong>: puedes eliminar permanentemente tu cuenta y todos los datos asociados desde la configuración de tu cuenta.</li>
                    <li><strong>Actualizar tu información</strong>: puedes actualizar tu nombre y preferencias desde la configuración de tu cuenta.</li>
                  </ul>

                  <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">Usuarios del EEE y Reino Unido (RGPD)</h3>
                  <p className="mb-2">También tienes derecho a:</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li><strong>Acceso</strong>: solicitar una copia de los datos personales que tenemos sobre ti.</li>
                    <li><strong>Rectificación</strong>: solicitar la corrección de datos inexactos.</li>
                    <li><strong>Supresión</strong>: solicitar la eliminación de tus datos (&ldquo;derecho al olvido&rdquo;).</li>
                    <li><strong>Portabilidad</strong>: recibir tus datos en un formato estructurado y legible por máquina.</li>
                    <li><strong>Limitación</strong>: solicitar que limitemos el tratamiento de tus datos.</li>
                    <li><strong>Oposición</strong>: oponerte al tratamiento basado en intereses legítimos.</li>
                    <li><strong>Retirar el consentimiento</strong>: cuando el tratamiento se base en el consentimiento, retirarlo en cualquier momento.</li>
                    <li><strong>Presentar una reclamación</strong>: ante tu autoridad local de protección de datos.</li>
                  </ul>

                  <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">Residentes de California (CCPA)</h3>
                  <p className="mb-2">Tienes derecho a:</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Saber qué información personal recopilamos y cómo se usa.</li>
                    <li>Solicitar la eliminación de tu información personal.</li>
                    <li>Optar por no participar en la venta de información personal (no vendemos datos personales).</li>
                    <li>No ser discriminado por ejercer tus derechos de privacidad.</li>
                  </ul>

                  <p className="mt-4">
                    Para ejercer cualquiera de estos derechos, contáctanos en{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-[rgb(255,55,1)] hover:underline">
                      {CONTACT_EMAIL}
                    </a>. Responderemos en un plazo de 30 días (o antes si lo exige la ley).
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">9. Seguridad</h2>
                  <p>Tomamos medidas técnicas y organizativas razonables para proteger tus datos personales, incluyendo:</p>
                  <ul className="list-disc pl-6 space-y-1 mt-2">
                    <li>Las contraseñas se almacenan con hash bcrypt.</li>
                    <li>Todos los datos se transmiten por HTTPS.</li>
                    <li>Los tokens de acceso expiran después de 7 días.</li>
                    <li>El acceso a la base de datos está restringido a los servicios internos.</li>
                  </ul>
                  <p className="mt-3">
                    Ningún método de transmisión por internet es 100% seguro. No podemos garantizar la
                    seguridad absoluta, pero te notificaremos de cualquier brecha que afecte a tus datos
                    según lo exija la ley aplicable.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">10. Privacidad de Menores</h2>
                  <p>
                    El Servicio está destinado a usuarios mayores de 18 años. No recopilamos
                    conscientemente datos personales de personas menores de 18 años. Si descubrimos que
                    hemos recopilado datos de un menor, los eliminaremos de inmediato. Si crees que un
                    menor nos ha proporcionado datos, contáctanos en{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-[rgb(255,55,1)] hover:underline">
                      {CONTACT_EMAIL}
                    </a>.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">11. Cambios en esta Política</h2>
                  <p>
                    Podemos actualizar esta Política de Privacidad de vez en cuando. Cuando lo hagamos,
                    actualizaremos la fecha de vigencia en la parte superior de esta página. Si los cambios
                    son sustanciales, te notificaremos por correo electrónico o mediante un aviso destacado
                    en el Servicio al menos 14 días antes de que entren en vigor. El uso continuado del
                    Servicio después de la fecha de vigencia constituye tu aceptación de la política actualizada.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-neutral-900 mb-3">12. Contacto</h2>
                  <p>
                    Si tienes preguntas, solicitudes o quejas sobre esta Política de Privacidad o cómo
                    tratamos tus datos, contáctanos en{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-[rgb(255,55,1)] hover:underline">
                      {CONTACT_EMAIL}
                    </a>.
                  </p>
                </section>

              </div>
            </>
          ) : (
            <>
              <h1 className="text-4xl font-extrabold text-neutral-900 mb-2">Privacy Policy</h1>
              <p className="text-neutral-500 text-sm mb-10">Effective date: {effectiveDate}</p>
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

                  <h3 className="text-[17px] font-semibold text-neutral-800 mt-5 mb-2">2.7 Attribution and analytics identifiers we set</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>utm_source</strong>: a short marketing-attribution string captured the first time you arrive on the Service from a tracked link. We persist it on your user record at signup so we can understand which channels bring users to {COMPANY_NAME}. We never share this value externally.
                    </li>
                    <li>
                      <strong>anon_session_id</strong>: a randomly generated browser identifier (UUID) that links your pre-signup practice activity to your authenticated account so we can measure whether the free-trial flow leads to signup. Not personal data. Retained for the lifetime of your account; you can delete it by deleting your account.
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
                    <li><strong>PayPal</strong>: to process subscription payments and verify transactions. PayPal acts as an independent data controller for payment data.</li>
                    <li><strong>Google</strong>: for analytics (Google Analytics) and OAuth authentication if you sign in with Google.</li>
                    <li><strong>Microsoft</strong>: for analytics (Microsoft Clarity) and OAuth authentication if you sign in with Microsoft.</li>
                    <li><strong>Railway</strong>: our cloud hosting provider where the Service and database run. Data is stored on servers in the United States.</li>
                    <li><strong>Legal requirements</strong>: we may disclose your data if required by law, court order, or to protect the rights, property, or safety of {COMPANY_NAME}, our users, or others.</li>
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
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
