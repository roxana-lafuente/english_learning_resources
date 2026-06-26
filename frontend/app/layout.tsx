import type { Metadata } from "next";
import { Geist_Mono, Poppins } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import Providers from "./providers";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.NEXTAUTH_URL ??
  "https://www.lingua-e.com";

export async function generateMetadata(): Promise<Metadata> {
  const locale = ((await headers()).get("x-locale") ?? "en") as "en" | "es";
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: "Lingua-e: Free English for Software Developers",
      template: "%s | Lingua-e",
    },
    description:
      "Interactive English lessons for software developers. Practice standups, code reviews, and technical conversations. Free, no sign-up required.",
    openGraph: {
      siteName: "Lingua-e",
      type: "website",
      locale: locale === "es" ? "es_ES" : "en_US",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Lingua-e: English for Software Developers",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/og-image.png"],
    },
  };
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Lingua-e",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  description:
    "Lingua-e teaches English communication skills to Spanish-speaking software developers through interactive exercises focused on real developer scenarios: standups, code reviews, sprint ceremonies, and technical discussions.",
  founder: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  knowsAbout: [
    "English for software developers",
    "Technical English communication",
    "Developer standup meetings",
    "Code review English",
    "CEFR English levels",
    "English for programmers",
    "Sprint ceremonies in English",
    "Technical interview English",
  ],
  sameAs: [],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Lingua-e",
  url: SITE_URL,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hdrs = await headers();
  const locale = (hdrs.get("x-locale") ?? "en") as "en" | "es";
  const pathname = hdrs.get("x-pathname") ?? "/";
  const suffix = pathname === "/" ? "" : pathname;

  const enUrl = `${SITE_URL}/en${suffix}`;
  const esUrl = `${SITE_URL}/es${suffix}`;
  const canonical = locale === "es" ? esUrl : enUrl;

  return (
    <html lang={locale} className={`${poppins.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="en" href={enUrl} />
        <link rel="alternate" hrefLang="es" href={esUrl} />
        <link rel="alternate" hrefLang="x-default" href={enUrl} />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
