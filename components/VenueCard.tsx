import { DAY_NAMES, type VenueResult } from "@/lib/types";

const priceFormatter = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

export default function VenueCard({ result }: { result: VenueResult }) {
  const { venue, distanceMiles, matchingSessions } = result;
  const titleId = `venue-${venue.id}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${venue.lat},${venue.lng}`;

  return (
    <article className="venue-card" aria-labelledby={titleId}>
      <header className="venue-card__header">
        <span className={`badge badge--${venue.type.toLowerCase()}`}>{venue.type}</span>
        <p className="venue-card__distance">
          {distanceMiles < 1 ? "Under 1" : distanceMiles.toFixed(1)} miles away
        </p>
      </header>

      <h4 id={titleId} className="venue-card__title">
        {venue.name}
      </h4>
      <p className="venue-card__town">{venue.town}</p>
      <p className="venue-card__description">{venue.description}</p>

      <h5 className="venue-card__subtitle">Sessions on your days</h5>
      <dl className="sessions">
        {matchingSessions.map((session) => (
          <div key={session.day} className="sessions__row">
            <dt>
              <abbr title={DAY_NAMES[session.day]}>{session.day}</abbr>
            </dt>
            <dd>{session.times}</dd>
          </div>
        ))}
      </dl>

      <ul className="tags" aria-label="Facilities">
        {venue.facilities.map((facility) => (
          <li key={facility} className="tag">
            {facility}
          </li>
        ))}
      </ul>

      <footer className="venue-card__footer">
        <p className="venue-card__price">
          From <strong>{priceFormatter.format(venue.priceFrom)}</strong>
          <span className="venue-card__safety">
            {venue.lifeguarded ? " · Lifeguarded" : " · Spotters, not lifeguards"}
          </span>
        </p>
        <a
          className="button button--primary"
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Directions
          <span className="visually-hidden"> to {venue.name} (opens in a new tab)</span>
        </a>
      </footer>
    </article>
  );
}
