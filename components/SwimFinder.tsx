"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type MouseEvent } from "react";
import DayPicker from "@/components/DayPicker";
import HeroBackdrop from "@/components/HeroBackdrop";
import Icon from "@/components/Icon";
import VenueCard from "@/components/VenueCard";
import { PLACES } from "@/data/places";
import { findPlace, searchVenues } from "@/lib/search";
import type { Day, VenueResult, VenueType } from "@/lib/types";

const RADIUS_OPTIONS = [10, 25, 50, 100];
const WATER_TYPES: VenueType[] = ["Lido", "Lake", "River", "Sea"];

type Origin = { lat: number; lng: number; label: string };
type WaterFilter = VenueType | "All";

type Search = {
  id: number;
  origin: Origin;
  days: Day[];
  radius: number;
  results: VenueResult[];
  /** False when only the filters above the results changed, so focus stays put. */
  moveFocus: boolean;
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
  const [water, setWater] = useState<WaterFilter>("All");
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);

  function runSearch(origin: Origin) {
    setError("");
    setWater("All");
    setSearch((previous) => ({
      id: (previous?.id ?? 0) + 1,
      origin,
      days,
      radius,
      results: searchVenues(origin, days, radius),
      moveFocus: true,
    }));
  }

  // Changing days in the filter strip updates the results in place, and the form with them.
  function changeResultDays(newDays: Day[]) {
    setDays(newDays);
    setSearch((previous) =>
      previous && {
        ...previous,
        id: previous.id + 1,
        days: newDays,
        results: searchVenues(previous.origin, newDays, previous.radius),
        moveFocus: false,
      },
    );
  }

  // Bring each new set of results into view and move focus to its heading, so it
  // is obvious the search ran even when the results look the same as before.
  useEffect(() => {
    const heading = resultsHeadingRef.current;
    if (!search?.moveFocus || !heading) return;
    // Scroll to the whole strip so "Edit search" above the heading stays in view.
    (heading.closest(".results") ?? heading).scrollIntoView({ block: "start" });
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

  const nearYou = search?.origin.label.toLowerCase() === "your location";
  const placeName = search && (nearYou ? "you" : search.origin.label);
  const shown = search?.results.filter(
    (result) => water === "All" || result.venue.type === water,
  );
  const typesFound = WATER_TYPES.filter((type) =>
    search?.results.some((result) => result.venue.type === type),
  );

  return (
    <>
      <section id="find" className="hero" aria-labelledby="hero-title">
        <div className="hero__banner">
          <HeroBackdrop />
          <div className="container hero__intro">
            <p className="eyebrow">Cold water, warm welcome</p>
            <h1 id="hero-title" className="hero__title">
              Find your winter swim
            </h1>
            <p className="hero__lead">
              Discover managed lidos, lakes, rivers and sea swims near you, open on the days that
              suit you.
            </p>
          </div>
        </div>

        <div className="container finder">
          <div className="card finder__panel">
            <header className="finder__header">
              <h2 className="finder__title">Where and when do you want to swim?</h2>
              <p className="muted">
                Every listing is a supervised winter venue with lifeguards or trained spotters.
              </p>
            </header>

            <form className="finder__form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label className="field__label" htmlFor="location">
                  Your town or city
                </label>
                <div className="location-row">
                  <div className="input-wrap">
                    <Icon name="pin" />
                    <input
                      id="location"
                      className="input input--icon"
                      type="text"
                      list={placesListId}
                      autoComplete="address-level2"
                      placeholder="e.g. Bristol"
                      value={locationText}
                      onChange={(event) => setLocationText(event.target.value)}
                      aria-describedby={error ? "finder-error" : "location-hint"}
                      aria-invalid={error ? true : undefined}
                    />
                  </div>
                  <button
                    type="button"
                    className="button button--outline"
                    onClick={useMyLocation}
                    disabled={locating}
                  >
                    <Icon name="locate" />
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

              <DayPicker
                selected={days}
                onChange={setDays}
                hint="Leave them all unticked to see any day."
              />

              <div className="finder__submit">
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
                <button type="submit" className="button button--primary">
                  <Icon name="search" />
                  {isStale ? "Update results" : "Find swim venues"}
                </button>
              </div>
            </form>

            <p id="finder-error" className="finder__error" role="alert">
              {error}
            </p>
          </div>
        </div>
      </section>

      {search && shown && (
        <section className="results" aria-labelledby="results-title">
          <div className="results__strip">
            <div className="container">
              <div className="results__header">
                <div className="results__heading">
                  <a href="#find" className="text-link" onClick={editSearch}>
                    <Icon name="arrowBack" />
                    Edit search
                  </a>
                  <h2
                    id="results-title"
                    className="section__title results__title"
                    ref={resultsHeadingRef}
                    tabIndex={-1}
                  >
                    {search.results.length === 0
                      ? `No venues near ${placeName}`
                      : `Managed venues near ${placeName}`}
                  </h2>
                  <p className="muted" role="status">
                    {search.results.length === 0
                      ? `None open ${describeDays(search.days)} within ${search.radius} miles`
                      : `Showing ${shown.length} ${shown.length === 1 ? "venue" : "venues"} within ${search.radius} miles, open ${describeDays(search.days)} · Sorted by distance`}
                  </p>
                </div>
                <p className="criteria">
                  <Icon name="pin" />
                  {nearYou ? "Your location" : search.origin.label} · {search.radius} miles
                </p>
              </div>

              <div className="results__filters">
                <DayPicker selected={search.days} onChange={changeResultDays} legend="Days" compact />
                {typesFound.length > 1 && (
                  <fieldset className="field day-picker day-picker--compact">
                    <div className="day-picker__header">
                      <legend className="field__label">Water</legend>
                    </div>
                    <div className="chips">
                      {(["All", ...typesFound] as WaterFilter[]).map((type) => (
                        <label key={type} className="chip">
                          <input
                            type="radio"
                            name="water"
                            className="chip__input"
                            checked={water === type}
                            onChange={() => setWater(type)}
                          />
                          <span className="chip__label">{type}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}
              </div>
            </div>
          </div>

          <div className="container results__body">
            {isStale && (
              <p className="results__stale" role="status">
                You've changed your search. Press <strong>Update results</strong> to refresh
                this list.
              </p>
            )}
            {shown.length === 0 ? (
              <p className="results__empty">Try a wider search area or choose more days.</p>
            ) : (
              <ul className="results__list">
                {shown.map((result) => (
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
