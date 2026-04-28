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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL ?? "https://lingua-e.com"),
  title: {
    default: "Lingua-e — English for Software Developers",
    template: "%s — Lingua-e",
  },
  description:
    "Learn the English you actually need at work: code reviews, standups, technical writing, and more. Built for Spanish-speaking software developers.",
  openGraph: {
    siteName: "Lingua-e",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Lingua-e — English for Software Developers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Lingua-e",
  url: "https://lingua-e.com",
  logo: "https://lingua-e.com/logo.svg",
  sameAs: [],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Lingua-e",
  url: "https://lingua-e.com",
};

const BASE = "https://lingua-e.com";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hdrs = await headers();
  const locale = (hdrs.get("x-locale") ?? "en") as "en" | "es";
  const pathname = hdrs.get("x-pathname") ?? "/";

  const canonical = `${BASE}/${locale}${pathname === "/" ? "" : pathname}`;
  const enUrl = `${BASE}/en${pathname}`;
  const esUrl = `${BASE}/es${pathname}`;
  const defaultUrl = `${BASE}${pathname}`;

  return (
    <html lang={locale} className={`${poppins.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="en" href={enUrl} />
        <link rel="alternate" hrefLang="es" href={esUrl} />
        <link rel="alternate" hrefLang="x-default" href={defaultUrl} />
      </head>
      <body className="min-h-full flex flex-col">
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
