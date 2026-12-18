import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HowItWorks from "@/components/HowItWorks";
import SafetyTips from "@/components/SafetyTips";
import SwimFinder from "@/components/SwimFinder";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <SwimFinder />
        <HowItWorks />
        <SafetyTips />
      </main>
      <Footer />
    </>
  );
}
