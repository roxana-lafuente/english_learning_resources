import { NextRequest, NextResponse } from "next/server";

type Locale = "en" | "es";
const DEFAULT_LOCALE: Locale = "en";
const COOKIE_NAME = "lingua-e-locale";

const RETIRED_PATHS = new Set([
  "/listening-challenge",
  "/listening-challenge-day-1-pronunciation",
  "/listening-challenge-day-5-fill-the-phrases",
  "/freebie",
  "/standup-freebie-v2",
  "/python-cheatsheet",
]);

function getPreferredLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get(COOKIE_NAME)?.value;
  if (cookie === "en" || cookie === "es") return cookie;

  const accept = req.headers.get("Accept-Language") ?? "";
  if (/\bes\b/i.test(accept)) return "es";

  return DEFAULT_LOCALE;
}

export function proxy(req: NextRequest) {
  const { pathname, hostname } = req.nextUrl;

  if (hostname.startsWith("www.")) {
    const target = req.nextUrl.clone();
    target.hostname = hostname.slice(4);
    return NextResponse.redirect(target, 308);
  }

  if (RETIRED_PATHS.has(pathname)) {
    return new NextResponse("Gone", { status: 410 });
  }

  const localeMatch = pathname.match(/^\/(en|es)(\/.*)?$/);

  if (localeMatch) {
    const locale = localeMatch[1] as Locale;
    const rest = localeMatch[2] ?? "/";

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

  const locale = getPreferredLocale(req);
  const redirectUrl = req.nextUrl.clone();
  redirectUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(redirectUrl, 308);
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next/  (all Next.js internals: static, image, data, etc.)
     * - api/    (NextAuth and any other Next.js API routes)
     * - sitemap.xml, robots.txt, llms.txt (SEO/AI metadata files)
     * - public files (favicon, og-image, images, etc.)
     */
    "/((?!_next/|api/|sitemap\\.xml|robots\\.txt|llms\\.txt|favicon\\.ico|og-image\\.png|.*\\.svg|.*\\.png|.*\\.ico|.*\\.jpg|.*\\.jpeg|.*\\.webp|.*\\.gif).*)",
  ],
};
