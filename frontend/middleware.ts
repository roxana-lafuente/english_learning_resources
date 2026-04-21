import { getToken } from "next-auth/jwt";
import { type NextRequest, NextResponse } from "next/server";

const PROTECTED_PATHS = ["/leaderboard", "/progress", "/account"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED_PATHS.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );

  if (!isProtected) return;

  const token = await getToken({
    req,
    secret: process.env.AUTH_SECRET ?? "changeme",
  });

  if (!token) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }
}

export const config = {
  matcher: ["/leaderboard/:path*", "/progress/:path*", "/account/:path*"],
};
