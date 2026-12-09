"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type MouseEvent } from "react";
import DayPicker from "@/components/DayPicker";
import VenueCard from "@/components/VenueCard";
import { PLACES } from "@/data/places";
import { findPlace, searchVenues } from "@/lib/search";
import type { Day, VenueResult } from "@/lib/types";

const RADIUS_OPTIONS = [10, 25, 50, 100];

type Origin = { lat: number; lng: number; label: string };

type Search = {
  id: number;
  origin: Origin;
  days: Day[];
  radius: number;
  results: VenueResult[];
};

function describeDays(days: Day[]) {
  return days.length === 0 ? "any day" : days.length === 7 ? "every day" : days.join(", ");
}

export default function SwimFinder() {
  const placesListId = useId();
  const [locationText, setLocationText] = useState("");
  const [geoOrigin, setGeoOrigin] = useState<Origin | null>(null);
  const [days, setDays] = useState<Day[]>([]);
  const [radius, setRadius] = useState(25);
  const [error, setError] = useState("");
  const [locating, setLocating] = useState(false);
  const [search, setSearch] = useState<Search | null>(null);
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);

  function runSearch(origin: Origin) {
    setError("");
    setSearch((previous) => ({
      id: (previous?.id ?? 0) + 1,
      origin,
      days,
      radius,
      results: searchVenues(origin, days, radius),
    }));
  }

  // Bring each new set of results into view and move focus to its heading, so it
  // is obvious the search ran even when the results look the same as before.
  useEffect(() => {
    const heading = resultsHeadingRef.current;
    if (!search || !heading) return;
    heading.scrollIntoView({ block: "start" });
    heading.focus({ preventScroll: true });
  }, [search?.id]);

  // Jump back up to the form and select the location, so typing a new place replaces it.
  function editSearch(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const input = document.getElementById("location");
    if (!(input instanceof HTMLInputElement)) return;
    input.closest(".finder__panel")?.scrollIntoView({ block: "start" });
    input.focus({ preventScroll: true });
    input.select();
  }

  const isStale =
    search !== null &&
    (locationText.trim() !== search.origin.label ||
      radius !== search.radius ||
      days.join() !== search.days.join());

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (geoOrigin && locationText === geoOrigin.label) {
      runSearch(geoOrigin);
      return;
    }
    const place = findPlace(locationText);
    if (!place) {
      setSearch(null);
      setError(
        locationText.trim()
          ? `We don't know "${locationText.trim()}" yet. Try a nearby town or city from the list, or use your current location.`
          : "Enter a town or city, or use your current location.",
      );
      return;
    }
    setLocationText(place.name);
    runSearch({ lat: place.lat, lng: place.lng, label: place.name });
  }

  function useMyLocation() {
    if (!("geolocation" in navigator)) {
      setError("Your browser can't share its location. Please type a town or city instead.");
      return;
    }
    setLocating(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const origin = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          label: "Your location",
        };
        setLocating(false);
        setGeoOrigin(origin);
        setLocationText(origin.label);
        runSearch(origin);
      },
      () => {
        setLocating(false);
        setError("We couldn't get your location. Please type a town or city instead.");
      },
      { timeout: 10000 },
    );
  }

  return (
    <>
      <section id="find" className="finder section" aria-labelledby="finder-title">
        <div className="container">
          <div className="finder__panel">
            <h2 id="finder-title" className="section__title">
              Where and when do you want to swim?
            </h2>

            <form className="finder__form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label className="field__label" htmlFor="location">
                  Your town or city
                </label>
                <div className="location-row">
                  <input
                    id="location"
                    className="input"
                    type="text"
                    list={placesListId}
                    autoComplete="address-level2"
                    placeholder="e.g. Bristol"
                    value={locationText}
                    onChange={(event) => setLocationText(event.target.value)}
                    aria-describedby={error ? "finder-error" : "location-hint"}
                    aria-invalid={error ? true : undefined}
                  />
                  <button
                    type="button"
                    className="button button--ghost"
                    onClick={useMyLocation}
                    disabled={locating}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="icon">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                    </svg>
                    {locating ? "Finding you…" : "Use my location"}
                  </button>
                </div>
                <datalist id={placesListId}>
                  {PLACES.map((place) => (
                    <option key={place.name} value={place.name} />
                  ))}
                </datalist>
                <p id="location-hint" className="field__hint">
                  Start typing to pick from the towns and cities we cover.
                </p>
              </div>

              <DayPicker selected={days} onChange={setDays} />

              <div className="field field--inline">
                <label className="field__label" htmlFor="radius">
                  Search within
                </label>
                <select
                  id="radius"
                  className="input input--select"
                  value={radius}
                  onChange={(event) => setRadius(Number(event.target.value))}
                >
                  {RADIUS_OPTIONS.map((miles) => (
                    <option key={miles} value={miles}>
                      {miles} miles
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="button button--primary button--large">
                {isStale ? "Update results" : "Find swim venues"}
              </button>
            </form>

            <p id="finder-error" className="finder__error" role="alert">
              {error}
            </p>
          </div>
        </div>
      </section>

      {search && (
        <section className="results section" aria-labelledby="results-title">
          <div className="container">
            <div className="results__header">
              <h2
                id="results-title"
                className="results__title"
                ref={resultsHeadingRef}
                tabIndex={-1}
              >
                {search.results.length === 0
                  ? "No venues found"
                  : `${search.results.length} ${search.results.length === 1 ? "venue" : "venues"} near ${search.origin.label.toLowerCase() === "your location" ? "you" : search.origin.label}`}
                <span className="results__meta">
                  {" "}
                  within {search.radius} miles, open {describeDays(search.days)}
                </span>
              </h2>
              <a href="#find" className="button button--ghost results__edit" onClick={editSearch}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="icon">
                  <path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" />
                </svg>
                Edit search
              </a>
            </div>
            {isStale && (
              <p className="results__stale" role="status">
                You've changed your search. Press <strong>Update results</strong> to refresh
                this list.
              </p>
            )}
            {search.results.length === 0 ? (
              <p className="results__empty">
                Try a wider search area or choose more days.
              </p>
            ) : (
              <ul className="results__list">
                {search.results.map((result) => (
                  <li key={result.venue.id}>
                    <VenueCard result={result} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}
    </>
  );
}
