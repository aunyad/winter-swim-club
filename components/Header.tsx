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
          <svg className="logo__mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
            <circle cx="16" cy="16" r="15" />
            <path d="M6 18c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-1.5 5 0M6 23c2.5-2 5-2 7.5 0s5 2 7.5 0 3.5-1.5 5 0" />
            <path d="M16 6l1.4 3.1 3.1-1.3-1.3 3.1L16 12l-3.2-1.1-1.3-3.1 3.1 1.3z" />
          </svg>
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
