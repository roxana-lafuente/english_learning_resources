import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";
import { cookies } from "next/headers";

const apiUrl =
  process.env.API_URL ?? "http://localhost:8000";

const ANON_SESSION_COOKIE = "lingua-e-anon-id";
const UTM_SOURCE_COOKIE = "pending_utm_source";

async function readAnonSessionIdCookie(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get(ANON_SESSION_COOKIE)?.value ?? null;
  } catch {
    return null;
  }
}

async function clearAnonSessionIdCookie(): Promise<void> {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(ANON_SESSION_COOKIE);
  } catch {
    // Cookie deletion is best-effort: if cookies() is unavailable in this
    // request context, the short max-age will let the cookie expire on its own.
  }
}

async function readUtmSourceCookie(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get(UTM_SOURCE_COOKIE)?.value ?? null;
  } catch {
    return null;
  }
}

async function clearUtmSourceCookie(): Promise<void> {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(UTM_SOURCE_COOKIE);
  } catch {
    // best-effort
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET ?? "changeme",
  trustHost: true,
  providers: [
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [Google({
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        })]
      : []),
    ...(process.env.MICROSOFT_CLIENT_ID && process.env.MICROSOFT_CLIENT_SECRET && process.env.MICROSOFT_TENANT_ID
      ? [MicrosoftEntraID({
          clientId: process.env.MICROSOFT_CLIENT_ID,
          clientSecret: process.env.MICROSOFT_CLIENT_SECRET,
          issuer: `https://login.microsoftonline.com/${process.env.MICROSOFT_TENANT_ID}/v2.0`,
        })]
      : []),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const { email, password } = credentials as {
          email: string;
          password: string;
        };
        const res = await fetch(`${apiUrl}/api/v1/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        if (!res.ok) return null;
        const data = await res.json();
        return {
          id: data.user.id as string,
          email: data.user.email as string,
          name: (data.user.name ?? data.user.email.split("@")[0]) as string,
          accessToken: data.access_token as string,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      // Credentials login: user is present on first call, carries accessToken from authorize()
      if (user?.accessToken) {
        token.accessToken = user.accessToken;
        token.userId = user.id;
      }
      // OAuth login: account is present on first call
      if (
        account?.provider === "google" ||
        account?.provider === "microsoft-entra-id"
      ) {
        const provider =
          account.provider === "google" ? "google" : "microsoft";
        const [anonSessionId, utmSource] = await Promise.all([
          readAnonSessionIdCookie(),
          readUtmSourceCookie(),
        ]);
        const res = await fetch(`${apiUrl}/api/v1/auth/oauth-signin`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            provider,
            provider_account_id: account.providerAccountId,
            email: token.email,
            name: token.name ?? null,
            ...(anonSessionId ? { anon_session_id: anonSessionId } : {}),
            ...(utmSource ? { utm_source: utmSource } : {}),
          }),
        });
        if (res.ok) {
          const data = await res.json();
          token.accessToken = data.access_token as string;
          token.userId = data.user.id as string;
        }
        await Promise.all([clearAnonSessionIdCookie(), clearUtmSourceCookie()]);
      }
      return token;
    },
    async session({ session, token }) {
      return {
        ...session,
        accessToken: token.accessToken,
        user: {
          ...session.user,
          id: token.userId ?? "",
        },
      };
    },
  },
});
