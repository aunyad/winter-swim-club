import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Winter Swim Club",
  description: "What Winter Swim Club does, and doesn't do, with your information.",
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      summary="You can use Winter Swim Club without an account, and we don't use analytics, advertising or tracking."
      updated="23 December 2026"
    >
      <h2>What you search for</h2>
      <p>
        When you search, the town or city, distance, days and type of water you choose are added to
        the page&apos;s web address. This lets you refresh, bookmark or share your results. Anyone
        you send that link to can see the search in it.
      </p>

      <h2>Your location</h2>
      <p>
        We only ask for your location if you choose &ldquo;Use my location&rdquo;, and your browser
        will check that you agree. Your position is then used on your own device to work out how far
        away each venue is.
      </p>
      <ul>
        <li>It is not sent to us or added to the web address.</li>
        <li>It is kept in your browser for that tab, and cleared when you close the tab.</li>
        <li>You can withdraw permission at any time in your browser&apos;s settings.</li>
      </ul>

      <h2 id="newsletter-details">Our newsletter</h2>
      <p>
        If you subscribe, we ask for your first name and email address. We use them only to send
        you the newsletter and address you by name, and only because you asked us to.
      </p>
      <ul>
        <li>We don&apos;t sell your details or use them for anyone else&apos;s marketing.</li>
        <li>You can change your mind and unsubscribe at any time.</li>
        <li>We keep your details until you unsubscribe.</li>
      </ul>

      <h2>Technical information</h2>
      <p>
        Like any website, ours runs on a server that receives basic details with each request, such
        as your IP address, browser type and the address of the page you asked for, including any
        search in it. The hosting provider may keep these details in its logs to run the site and
        keep it secure.
      </p>

      <h2>Links to other websites</h2>
      <p>
        &ldquo;Get directions&rdquo; opens Google Maps in a new tab. The link contains the
        venue&apos;s position, not yours. Once you are there, Google&apos;s own privacy policy
        applies.
      </p>

      <h2>Your rights</h2>
      <p>
        UK data protection law gives you rights over your personal information, including the right
        to ask for a copy of it, or to have it corrected or deleted. If you are unhappy with how
        your information has been handled, you can complain to the{" "}
        <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner&apos;s Office</a>.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If the site starts to use information in a new way, we will update this page and the date at
        the top. See also our <Link href="/cookies">Cookie Policy</Link>.
      </p>
    </PolicyPage>
  );
}
