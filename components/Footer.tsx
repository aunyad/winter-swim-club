import Link from "next/link";
import { POLICY_LINKS, SITE_LINKS } from "@/lib/navigation";

const LINK_GROUPS = [
  { title: "Explore", links: SITE_LINKS },
  { title: "Policies", links: POLICY_LINKS },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__about">
          <p className="site-footer__brand">Winter Swim Club</p>
          <p className="site-footer__note">
            Venue listings are sample data for this demo. Always check with a venue before you
            travel.
          </p>
        </div>
        <nav className="site-footer__nav" aria-label="Footer">
          {LINK_GROUPS.map(({ title, links }) => (
            <div key={title}>
              <h2 className="site-footer__heading">{title}</h2>
              <ul className="site-footer__links">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <p className="site-footer__copy">© {new Date().getFullYear()} Winter Swim Club</p>
      </div>
    </footer>
  );
}
