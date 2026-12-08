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
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero__inner">
            <p className="eyebrow">Cold water, warm welcome</p>
            <h1 id="hero-title" className="hero__title">
              Find your winter swim
            </h1>
            <p className="hero__lead">
              Discover managed lidos, lakes, rivers and sea swims near you, open on the days that
              suit you.
            </p>
          </div>
          <svg
            className="hero__wave"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M0 64c120-32 240-48 360-32s240 64 360 64 240-48 360-64 240 0 360 32v56H0z" />
          </svg>
        </section>

        <SwimFinder />
        <HowItWorks />
        <SafetyTips />
      </main>
      <Footer />
    </>
  );
}
