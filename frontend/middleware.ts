import { getToken } from "next-auth/jwt";
import { type NextRequest, NextResponse } from "next/server";

// NextAuth v5 changed the default cookie name from "next-auth.session-token"
// to "authjs.session-token" (prefixed with "__Secure-" over HTTPS).
// Using getToken() with the correct name reads the JWT without refreshing it,
// so signOut() clears the session cleanly.
const SESSION_COOKIE =
  process.env.NODE_ENV === "production"
    ? "__Secure-authjs.session-token"
    : "authjs.session-token";

export async function middleware(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.AUTH_SECRET ?? "changeme",
    cookieName: SESSION_COOKIE,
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
