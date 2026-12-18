"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoMark from "@/components/LogoMark";

const NAV_LINKS = [
  { href: "/#find", label: "Find a swim" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#safety", label: "Swim safely" },
];

export default function Header() {
  const isFindingSwim = usePathname().startsWith("/venues");

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="logo" href="/" aria-label="Winter Swim Club home">
          <LogoMark className="logo__mark" />
          <span className="logo__text">Winter Swim Club</span>
        </Link>
        <nav aria-label="Main">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  className="nav-link"
                  href={link.href}
                  aria-current={isFindingSwim && link.href === "/#find" ? "true" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
