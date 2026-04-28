import { NextRequest, NextResponse } from "next/server";

type Locale = "en" | "es";
const DEFAULT_LOCALE: Locale = "en";
const COOKIE_NAME = "lingua-e-locale";

function getPreferredLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get(COOKIE_NAME)?.value;
  if (cookie === "en" || cookie === "es") return cookie;

  const accept = req.headers.get("Accept-Language") ?? "";
  if (/\bes\b/i.test(accept)) return "es";

  return DEFAULT_LOCALE;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Check if path starts with a locale prefix: /en, /en/, /en/anything, /es, etc.
  const localeMatch = pathname.match(/^\/(en|es)(\/.*)?$/);

  if (localeMatch) {
    const locale = localeMatch[1] as Locale;
    const rest = localeMatch[2] ?? "/";

    // Rewrite to path without locale prefix (browser URL keeps /en/ or /es/)
    const rewriteUrl = req.nextUrl.clone();
    rewriteUrl.pathname = rest;

    const response = NextResponse.rewrite(rewriteUrl);
    response.headers.set("x-locale", locale);
    response.headers.set("x-pathname", rest);
    response.cookies.set(COOKIE_NAME, locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  }

  // No locale prefix — redirect to locale-prefixed URL
  const locale = getPreferredLocale(req);
  const redirectUrl = req.nextUrl.clone();
  redirectUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next/  (all Next.js internals: static, image, data, etc.)
     * - api/    (NextAuth and any other Next.js API routes)
     * - public files (favicon, og-image, images, etc.)
     */
    "/((?!_next/|api/|sitemap\\.xml|favicon\\.ico|og-image\\.png|.*\\.svg|.*\\.png|.*\\.ico|.*\\.jpg|.*\\.jpeg|.*\\.webp|.*\\.gif).*)",
  ],
};

