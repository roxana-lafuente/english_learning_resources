import { useSyncExternalStore } from "react";

const HOVER_QUERY = "(hover: hover)";

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mql = window.matchMedia(HOVER_QUERY);
  if (typeof mql.addEventListener === "function") {
    mql.addEventListener("change", callback);
    return () => mql.removeEventListener("change", callback);
  }
  // Older Safari fallback.
  mql.addListener(callback);
  return () => mql.removeListener(callback);
}

function getSnapshot(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }
  return window.matchMedia(HOVER_QUERY).matches;
}

function getServerSnapshot(): boolean {
  // Default to hover-capable on the server so initial markup matches the
  // most common desktop rendering; the client effect corrects this on mount.
  return true;
}

/**
 * Returns true when the user's primary input device can hover.
 * Touch-only devices report false, allowing UI to switch to tap-based affordances.
 */
export function useHasHover(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
