import type { ReactNode } from "react";

interface PolicyPageProps {
  title: string;
  /** The policy in a sentence or two. */
  summary: string;
  /** Shown as written, e.g. "18 December 2026". Change it whenever the wording changes. */
  updated: string;
  /** Sections, each starting with an <h2>. */
  children: ReactNode;
}

export default function PolicyPage({ title, summary, updated, children }: PolicyPageProps) {
  return (
    <main id="main">
      <article aria-labelledby="policy-title">
        <header className="policy__header">
          <div className="container container--text">
            <h1 id="policy-title" className="hero__title">
              {title}
            </h1>
            <p className="policy__summary">{summary}</p>
            <p className="policy__updated">Last updated {updated}</p>
          </div>
        </header>
        <div className="container container--text policy__body">{children}</div>
      </article>
    </main>
  );
}
