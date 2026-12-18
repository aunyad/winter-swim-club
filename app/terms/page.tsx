import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Terms of Use | Winter Swim Club",
  description: "The terms for using Winter Swim Club, including venue information and safety.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms of Use"
      summary="Use Winter Swim Club to find ideas for a swim, and always check the details with the venue before you go."
      updated="18 December 2026"
    >
      <h2>Using this site</h2>
      <p>
        By using Winter Swim Club you agree to these terms. If you don&apos;t agree with them,
        please don&apos;t use the site.
      </p>

      <h2>Venue information</h2>
      <p>
        This site is a demo. The venues, session times, prices, facilities and supervision details
        are sample data, not real listings. Distances are measured in a straight line, so your
        journey will usually be longer.
      </p>
      <p>
        We don&apos;t run any venues or take bookings or payments. Always check directly with a
        venue before you travel.
      </p>

      <h2>Swimming safely</h2>
      <p>
        Cold water can be dangerous, even for strong swimmers. The{" "}
        <Link href="/#safety">safety tips</Link> and cold-water notes on this site are general
        information. They are not medical advice, and they don&apos;t replace instructions from
        lifeguards or venue staff.
      </p>
      <ul>
        <li>Talk to a doctor before you start if you have a health condition or are pregnant.</li>
        <li>Check the conditions on the day and follow the venue&apos;s rules.</li>
        <li>You are responsible for deciding whether it is safe for you to swim.</li>
      </ul>
      <p>In an emergency in the UK, call 999. On the coast, ask for the Coastguard.</p>

      <h2>Links to other websites</h2>
      <p>
        Some links, such as directions, open websites run by other people. We don&apos;t control
        those sites and aren&apos;t responsible for what is on them.
      </p>

      <h2>Our responsibility to you</h2>
      <p>
        We provide the site as it is, and can&apos;t promise that it will always be available or
        free from mistakes. As far as the law allows, we aren&apos;t responsible for losses caused
        by relying on the information here. Nothing in these terms limits any responsibility that
        the law doesn&apos;t allow us to limit, or affects your legal rights as a consumer.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The date at the top shows when they last
        changed.
      </p>
    </PolicyPage>
  );
}
