"use client";

/**
 * Minimal page used only by Playwright E2E tests for the A/B experiment system.
 * Not linked from any navigation.
 */

import { useExperiment } from "@/lib/useExperiment";

export default function ExperimentTestPage() {
  const { variant } = useExperiment("e2e-test");

  return (
    <main style={{ padding: "2rem" }}>
      <p data-testid="experiment-variant">
        {variant === "treatment" ? "Text B" : "Text A"}
      </p>
    </main>
  );
}
