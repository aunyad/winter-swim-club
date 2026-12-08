import LogoMark from "@/components/LogoMark";

const NAV_LINKS = [
  { href: "#find", label: "Find a swim" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#safety", label: "Swim safely" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="logo" href="#main" aria-label="Winter Swim Club, back to top">
          <LogoMark className="logo__mark" />
          <span className="logo__text">Winter Swim Club</span>
        </a>
        <nav aria-label="Main">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a className="nav-link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
