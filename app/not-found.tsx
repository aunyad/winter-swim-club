import type { Metadata } from "next";
import Link from "next/link";
import HeroBackdrop from "@/components/HeroBackdrop";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Page not found | Winter Swim Club",
};

export default function NotFound() {
  return (
    <main id="main">
      <section className="hero__banner not-found" aria-labelledby="not-found-title">
        <HeroBackdrop />
        <div className="container hero__intro">
          <p className="eyebrow">Error 404</p>
          <h1 id="not-found-title" className="hero__title">
            You&apos;ve drifted off course
          </h1>
          <p className="hero__lead">
            We can&apos;t find that page. The link may be out of date, or the address may have a
            typo.
          </p>
          <Link href="/" className="button button--primary">
            <Icon name="search" />
            Find a swim
          </Link>
        </div>
      </section>
    </main>
  );
}
