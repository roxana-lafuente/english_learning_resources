/**
 * Creates a valid NextAuth v5 JWE session token that can be injected as the
 * `authjs.session-token` cookie in Playwright tests, bypassing the full OAuth
 * redirect flow.
 *
 * The encryption matches exactly what Auth.js does internally:
 *   - HKDF-SHA-256 key derivation with the cookie name as the salt
 *   - AES-CBC-HS512 (A256CBC-HS512) JWE encryption
 *   - 64-byte derived key (512 bits, required by A256CBC-HS512)
 */

import { EncryptJWT } from "jose";
// @ts-expect-error — no types shipped with this sub-path
import hkdf from "@panva/hkdf";

const AUTH_SECRET = "playwright-test-secret";
// NextAuth uses the cookie name as the HKDF salt.
const SALT = "authjs.session-token";

export async function createSessionToken(payload: {
  userId: string;
  email: string;
  name: string;
  accessToken?: string;
}): Promise<string> {
  const encKey = await hkdf(
    "sha256",
    AUTH_SECRET,
    "",
    `Auth.js Generated Encryption Key (${SALT})`,
    64 // A256CBC-HS512 needs 512 bits
  );

  return new EncryptJWT({
    sub: payload.userId,
    email: payload.email,
    name: payload.name,
    accessToken: payload.accessToken ?? "mock-access-token",
    userId: payload.userId,
  })
    .setProtectedHeader({ alg: "dir", enc: "A256CBC-HS512" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .setJti(crypto.randomUUID())
    .encrypt(encKey);
}

/** Convenience: the cookie definition to pass to `context.addCookies()`. */
export async function sessionCookie(payload: Parameters<typeof createSessionToken>[0]) {
  return {
    name: "authjs.session-token",
    value: await createSessionToken(payload),
    domain: "localhost",
    path: "/",
    httpOnly: true,
    secure: false,
    sameSite: "Lax" as const,
  };
}
