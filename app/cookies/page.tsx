import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Cookie Policy | Winter Swim Club",
  description: "Winter Swim Club doesn't use cookies. Here is what it keeps in your browser.",
};

export default function CookiesPage() {
  return (
    <PolicyPage
      title="Cookie Policy"
      summary="Winter Swim Club doesn't use cookies, so there is no cookie banner to deal with."
      updated="23 December 2026"
    >
      <h2>What cookies are</h2>
      <p>
        Cookies are small files that a website saves in your browser. Sites often use them to keep
        you signed in, measure visits or show adverts. We don&apos;t do any of those things.
      </p>

      <h2>What we keep in your browser</h2>
      <p>
        We use two similar technologies, called session storage and local storage, and only when you
        use one of the features below. What they hold stays on your device and isn&apos;t sent to
        us.
      </p>

      <h3>If you choose &ldquo;Use my location&rdquo;</h3>
      <dl className="policy__facts">
        <div>
          <dt>Name</dt>
          <dd>
            <code>winter-swim-club:my-location</code>
          </dd>
        </div>
        <div>
          <dt>What it holds</dt>
          <dd>Your position, as latitude and longitude</dd>
        </div>
        <div>
          <dt>Why we need it</dt>
          <dd>To show how far each venue is from you as you move between pages</dd>
        </div>
        <div>
          <dt>How long it lasts</dt>
          <dd>Until you close the tab</dd>
        </div>
      </dl>
      <p>
        Our <Link href="/privacy">Privacy Policy</Link> explains more about your location.
      </p>

      <h3>If you switch between light and dark mode</h3>
      <dl className="policy__facts">
        <div>
          <dt>Name</dt>
          <dd>
            <code>winter-swim-club:theme</code>
          </dd>
        </div>
        <div>
          <dt>What it holds</dt>
          <dd>The mode you picked, if it differs from your device&apos;s setting</dd>
        </div>
        <div>
          <dt>Why we need it</dt>
          <dd>To show the site the way you chose on your next visit</dd>
        </div>
        <div>
          <dt>How long it lasts</dt>
          <dd>Until you switch back, or clear this site&apos;s data</dd>
        </div>
      </dl>

      <h2>Removing it</h2>
      <p>
        Closing the tab removes your location. To remove everything, clear this site&apos;s data in
        your browser&apos;s settings. The site still works without it: search by town or city
        instead, and it will follow your device&apos;s light or dark setting.
      </p>

      <h2>Other websites</h2>
      <p>
        If you follow a link to another site, such as Google Maps, that site may set its own
        cookies. Its own policy will explain how it uses them.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we start to use cookies, we will update this page first and ask for your consent where
        the law requires it.
      </p>
    </PolicyPage>
  );
}
