"use client";

import dynamic from "next/dynamic";

// ssr:false is only allowed inside a Client Component.
// This wrapper exists solely to own that restriction so page.tsx can remain
// a Server Component.
const HomepageHero = dynamic(() => import("./HomepageHero"), { ssr: false });

export default function HomepageHeroLoader() {
  return <HomepageHero />;
}
