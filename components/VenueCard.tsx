"use client";

import { useId, useState } from "react";
import Icon from "@/components/Icon";
import { DAY_NAMES, type VenueResult } from "@/lib/types";

const priceFormatter = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

export default function VenueCard({ result }: { result: VenueResult }) {
  const { venue, distanceMiles, matchingSessions } = result;
  const [showSessions, setShowSessions] = useState(false);
  const sessionsId = useId();
  const titleId = `venue-${venue.id}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${venue.lat},${venue.lng}`;

  return (
    <article className="card venue-card" aria-labelledby={titleId}>
      <div className="venue-card__body">
        <header className="venue-card__header">
          <div>
            <h2 id={titleId} className="card__title">
              {venue.name}
            </h2>
            <p className="venue-card__meta">
              {venue.type} · {venue.town} ·{" "}
              <span className="mono">
                {distanceMiles < 1 ? "under 1 mile" : `${distanceMiles.toFixed(1)} miles`}
              </span>
            </p>
          </div>
          <p className="venue-card__price">
            <span className="visually-hidden">Price </span>from{" "}
            <span className="mono">{priceFormatter.format(venue.priceFrom)}</span>
          </p>
        </header>

        <p className="muted">{venue.description}</p>

        <ul className="tags" aria-label="Safety and facilities">
          <li className="tag tag--safety">
            {venue.lifeguarded ? "Lifeguarded" : "Spotters, not lifeguards"}
          </li>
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
        <a
          className="button button--primary button--small"
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions
          <span className="visually-hidden"> to {venue.name} (opens in a new tab)</span>
        </a>
      </footer>
    </article>
  );
}
