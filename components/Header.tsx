"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import LogoMark from "@/components/LogoMark";

const NAV_LINKS = [
  { href: "/#find", label: "Find a swim" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#safety", label: "Swim safely" },
];

export default function Header() {
  const isFindingSwim = usePathname().startsWith("/venues");
  // Only affects small screens: wider ones always show the links.
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setMenuOpen(false);

  // Close the menu on Escape, or when a tap or keyboard focus lands outside the header.
  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
    function handleOutside(event: Event) {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("focusin", handleOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("focusin", handleOutside);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="site-header">
      <div className="container site-header__inner">
        <Link className="logo" href="/" aria-label="Winter Swim Club home" onClick={closeMenu}>
          <LogoMark className="logo__mark" />
          <span className="logo__text">Winter Swim Club</span>
        </Link>
        <button
          ref={menuButtonRef}
          type="button"
          className="menu-button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
        <nav
          id="main-nav"
          className={menuOpen ? "site-nav site-nav--open" : "site-nav"}
          aria-label="Main"
        >
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  className="nav-link"
                  href={link.href}
                  onClick={closeMenu}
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
