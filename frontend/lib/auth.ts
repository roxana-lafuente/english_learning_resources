import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";

const apiUrl =
  process.env.API_URL ?? "http://localhost:8000";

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
        const res = await fetch(`${apiUrl}/api/v1/auth/oauth-signin`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            provider,
            provider_account_id: account.providerAccountId,
            email: token.email,
            name: token.name ?? null,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          token.accessToken = data.access_token as string;
          token.userId = data.user.id as string;
        }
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
