import { signOut } from "next-auth/react";

/**
 * Drop-in replacement for `fetch` in authenticated client components.
 * If the backend returns 401 (expired or invalid token), signs the user out
 * and redirects to /login so they never see a silently broken state.
 */
export async function apiFetch(
  url: string,
  options?: RequestInit
): Promise<Response> {
  const res = await fetch(url, options);
  if (res.status === 401) {
    await signOut({ callbackUrl: "/login" });
  }
  return res;
}
