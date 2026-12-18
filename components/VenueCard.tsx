"use client";

import Link from "next/link";
import { useId, useState } from "react";
import Icon from "@/components/Icon";
import { describeSupervision, formatDistance, formatPrice } from "@/lib/format";
import { DAY_NAMES, type VenueResult } from "@/lib/types";

interface VenueCardProps {
  result: VenueResult;
  /** The venue's own page. */
  href: string;
}

export default function VenueCard({ result, href }: VenueCardProps) {
  const { venue, distanceMiles, matchingSessions } = result;
  const [showSessions, setShowSessions] = useState(false);
  const sessionsId = useId();
  const titleId = `venue-${venue.id}`;

  return (
    <article className="card venue-card" aria-labelledby={titleId}>
      <div className="venue-card__body">
        <header className="venue-card__header">
          <div>
            <h2 id={titleId} className="card__title">
              <Link href={href} className="venue-card__link">
                {venue.name}
              </Link>
            </h2>
            <p className="venue-card__meta">
              {venue.type} · {venue.town} ·{" "}
              <span className="mono">{formatDistance(distanceMiles)}</span>
            </p>
          </div>
          <p className="venue-card__price">
            <span className="visually-hidden">Price </span>from{" "}
            <span className="mono">{formatPrice(venue.priceFrom)}</span>
          </p>
        </header>

        <p className="muted">{venue.description}</p>

        <ul className="tags" aria-label="Safety and facilities">
          <li className="tag tag--safety">{describeSupervision(venue)}</li>
          {venue.facilities.map((facility) => (
            <li key={facility} className="tag">
              {facility}
            </li>
          ))}
        </ul>

        <p className="venue-card__days">
          <Icon name="calendar" />
          Open {matchingSessions.map((session) => session.day).join(", ")}
        </p>

        <dl id={sessionsId} className="sessions" hidden={!showSessions}>
          {matchingSessions.map((session) => (
            <div key={session.day} className="sessions__row">
              <dt>{DAY_NAMES[session.day]}</dt>
              <dd className="mono">{session.times}</dd>
            </div>
          ))}
        </dl>
      </div>

      <footer className="venue-card__footer">
        <button
          type="button"
          className="text-button"
          aria-expanded={showSessions}
          aria-controls={sessionsId}
          onClick={() => setShowSessions((shown) => !shown)}
        >
          {showSessions ? "Hide session times" : "View session times"}
          <span className="visually-hidden"> for {venue.name}</span>
        </button>
        <Link className="button button--primary button--small" href={href}>
          View venue
          <span className="visually-hidden">: {venue.name}</span>
        </Link>
      </footer>
    </article>
  );
}
