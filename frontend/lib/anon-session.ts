"use client";

import { useSyncExternalStore } from "react";

const ANON_SESSION_KEY = "lingua-e-anon-id";

/** Return the anon session id, creating and persisting one if absent. */
function readAnonSessionId(): string {
  if (typeof window === "undefined") return "";
  const existing = window.localStorage.getItem(ANON_SESSION_KEY);
  if (existing) return existing;
  const id = crypto.randomUUID();
  window.localStorage.setItem(ANON_SESSION_KEY, id);
  return id;
}

/** Subscribe to localStorage changes for the anon session id key.
 *
 * `useSyncExternalStore` requires a subscribe function. The native `storage`
 * event only fires across tabs; for our case (the value is set elsewhere on
 * the same tab) the initial-render snapshot is what matters and the
 * subscription is mostly a no-op. */
function subscribe(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = (event: StorageEvent): void => {
    if (event.key === ANON_SESSION_KEY) onChange();
  };
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}

/** Hydration-safe hook that returns the localStorage `lingua-e-anon-id`,
 *  or an empty string when absent or running on the server. */
export function useAnonSessionId(): string {
  return useSyncExternalStore(
    subscribe,
    readAnonSessionId,
    () => "",
  );
}
