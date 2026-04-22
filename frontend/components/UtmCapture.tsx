"use client";

import { useEffect } from "react";

/**
 * Reads ?utm_source from the current URL on first visit and stores it in
 * localStorage so it can be attached to the user account at signup time.
 * Only stores the first value seen — never overwrites an existing one.
 */
export default function UtmCapture() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const utm = params.get("utm_source");
    if (utm && !localStorage.getItem("pending_utm_source")) {
      localStorage.setItem("pending_utm_source", utm);
    }
  }, []);

  return null;
}
