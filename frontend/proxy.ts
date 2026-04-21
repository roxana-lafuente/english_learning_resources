import { getToken } from "next-auth/jwt";
import { type NextRequest, NextResponse } from "next/server";

export async function proxy(req: NextRequest) {
  // secureCookie derives the correct cookie name based on the connection:
  // true  → "__Secure-authjs.session-token" (HTTPS production)
  // false → "authjs.session-token" (HTTP dev/CI)
  // Using NODE_ENV for this is wrong: CI sets NODE_ENV=production but runs on
  // plain HTTP, which causes a cookie name mismatch with test-injected cookies.
  const token = await getToken({
    req,
    secret: process.env.AUTH_SECRET ?? "changeme",
    secureCookie: req.nextUrl.protocol === "https:",
  });

  if (!token) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
}

export const config = {
  matcher: ["/leaderboard/:path*", "/progress/:path*", "/account/:path*"],
};
