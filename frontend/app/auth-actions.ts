"use server";

import { cookies } from "next/headers";
import { signIn } from "@/lib/auth";

const ANON_SESSION_COOKIE = "lingua-e-anon-id";

async function rememberAnonSessionId(formData: FormData): Promise<void> {
  const raw = formData.get("anonSessionId");
  if (typeof raw !== "string" || raw.length === 0) return;
  const cookieStore = await cookies();
  cookieStore.set({
    name: ANON_SESSION_COOKIE,
    value: raw,
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 10,
  });
}

export async function signInWithGoogle(formData: FormData) {
  const redirectTo = (formData.get("redirectTo") as string | null) ?? "/learn";
  await rememberAnonSessionId(formData);
  await signIn("google", { redirectTo });
}

export async function signInWithMicrosoft(formData: FormData) {
  const redirectTo = (formData.get("redirectTo") as string | null) ?? "/learn";
  await rememberAnonSessionId(formData);
  await signIn("microsoft-entra-id", { redirectTo });
}
