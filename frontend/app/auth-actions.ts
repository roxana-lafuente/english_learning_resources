"use server";

import { signIn } from "@/lib/auth";

export async function signInWithGoogle(formData: FormData) {
  const redirectTo = (formData.get("redirectTo") as string | null) ?? "/learn";
  await signIn("google", { redirectTo });
}

export async function signInWithMicrosoft(formData: FormData) {
  const redirectTo = (formData.get("redirectTo") as string | null) ?? "/learn";
  await signIn("microsoft-entra-id", { redirectTo });
}
