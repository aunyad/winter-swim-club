import { Suspense } from "react";
import HowItWorks from "@/components/HowItWorks";
import SafetyTips from "@/components/SafetyTips";
import SwimFinder, { SwimFinderFromUrl } from "@/components/SwimFinder";

export default function HomePage() {
  return (
    <main id="main">
      {/* The page stays static: it ships an empty form, then "Edit search" links fill it in. */}
      <Suspense fallback={<SwimFinder />}>
        <SwimFinderFromUrl />
      </Suspense>
      <HowItWorks />
      <SafetyTips />
    </main>
  );
}
