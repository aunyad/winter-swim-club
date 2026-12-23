"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import DayPicker from "@/components/DayPicker";
import Icon from "@/components/Icon";
import VenueCard from "@/components/VenueCard";
import { useMyLocation } from "@/lib/myLocation";
import { findPlace, searchVenues } from "@/lib/search";
import { parseQuery, toQueryString, type WaterFilter } from "@/lib/searchQuery";
import { WATER_TYPES, type Day } from "@/lib/types";

function describeDays(days: Day[]) {
  return days.length === 0 ? "any day" : days.length === 7 ? "every day" : days.join(", ");
}

export default function VenueResults() {
  const urlQuery = parseQuery(useSearchParams());
  // The URL updates a moment after a click, so the filters also live in state.
  const [filters, setFilters] = useState({ days: urlQuery.days, water: urlQuery.water });
  const query = { ...urlQuery, ...filters };
  const titleRef = useRef<HTMLHeadingElement>(null);
  const myLocation = useMyLocation();
  const place = findPlace(query.place);
  const origin = query.nearMe ? myLocation : place;
  const editHref = `/?${toQueryString({ ...query, water: "All" })}#find`;

  // Replaces the URL rather than adding to history, so Back still returns to the form.
  function changeFilters(changes: Partial<typeof filters>) {
    const changed = { ...filters, ...changes };
    setFilters(changed);
    window.history.replaceState(null, "", `/venues?${toQueryString({ ...query, ...changed })}`);
  }

  function clearFilters() {
    changeFilters({ days: [], water: "All" });
    titleRef.current?.focus(); // The button disappears, so keep people's place on the page.
  }

  if (!origin) {
    const isLoading = query.nearMe && myLocation === undefined;
    return (
      <section className="results" aria-labelledby="results-title">
        <div className="results__strip">
          <div className="container results__heading">
            <Link href={query.nearMe ? "/#find" : editHref} className="text-link">
              <Icon name="arrowBack" />
              Back to search
            </Link>
            <h1 id="results-title" className="section__title">
              {isLoading ? "Finding venues near you…" : "Where do you want to swim?"}
            </h1>
            {!isLoading && (
              <p className="muted">
                {query.nearMe
                  ? "We don't have your location any more. Share it again, or search by town or city."
                  : query.place
                    ? `We don't know "${query.place}" yet. Try a nearby town or city.`
                    : "Choose a town or city to see managed venues nearby."}
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  const label = query.nearMe ? "Your location" : (place?.name ?? "");
  const nearLabel = query.nearMe ? "you" : label;
  // Offer every water type in range, so changing days never hides the chosen one.
  const inRange = searchVenues(origin, [], query.radius);
  const typesInRange = WATER_TYPES.filter((type) =>
    inRange.some((result) => result.venue.type === type),
  );
  const waterOptions: WaterFilter[] = ["All", ...typesInRange];
  const water = waterOptions.includes(query.water) ? query.water : "All";
  const results = searchVenues(origin, query.days, query.radius).filter(
    (result) => water === "All" || result.venue.type === water,
  );

  return (
    <section className="results" aria-labelledby="results-title">
      <div className="results__strip">
        <div className="container">
          <div className="results__header">
            <div className="results__heading">
              <Link href={editHref} className="text-link">
                <Icon name="arrowBack" />
                Edit search
              </Link>
              <h1 ref={titleRef} id="results-title" className="section__title" tabIndex={-1}>
                Managed venues near {nearLabel}
              </h1>
              <p className="muted" role="status">
                Showing {results.length} supervised winter swim{" "}
                {results.length === 1 ? "venue" : "venues"} within {query.radius} miles, open{" "}
                {describeDays(query.days)}
                {results.length > 1 && " · Sorted by distance"}
              </p>
            </div>
            <Link href={editHref} className="criteria">
              <span className="visually-hidden">Change </span>
              {label} · {query.radius} miles
              <Icon name="close" />
            </Link>
          </div>

          {inRange.length > 0 && (
            <div className="results__filters">
              <DayPicker
                selected={query.days}
                onChange={(days) => changeFilters({ days })}
                legend="Days"
                compact
              />
              {typesInRange.length > 1 && (
                <fieldset className="field day-picker day-picker--compact">
                  <div className="day-picker__header">
                    <legend className="field__label">Water</legend>
                  </div>
                  <div className="chips">
                    {waterOptions.map((type) => (
                      <label key={type} className="chip">
                        <input
                          type="radio"
                          name="water"
                          className="chip__input"
                          checked={water === type}
                          onChange={() => changeFilters({ water: type })}
                        />
                        <span className="chip__label">{type}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="container results__body">
        {results.length > 0 ? (
          <ul className="results__list">
            {results.map((result) => (
              <li key={result.venue.id}>
                <VenueCard
                  result={result}
                  href={`/venues/${result.venue.id}?${toQueryString(query)}`}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="results__empty">
            {inRange.length === 0 ? (
              <>
                <p>There are no venues within {query.radius} miles yet. Try a wider search area.</p>
                <Link href={editHref} className="button button--primary">
                  Edit search
                </Link>
              </>
            ) : (
              <>
                <p>No venues match these filters.</p>
                <button
                  type="button"
                  className="button button--primary"
                  onClick={clearFilters}
                >
                  Clear filters
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
