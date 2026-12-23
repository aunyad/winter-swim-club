"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import DayPicker from "@/components/DayPicker";
import Icon from "@/components/Icon";
import { PLACES } from "@/data/places";
import { getMyLocation, saveMyLocation } from "@/lib/myLocation";
import { findPlace } from "@/lib/search";
import {
  EMPTY_QUERY,
  RADIUS_OPTIONS,
  parseQuery,
  toQueryString,
  type SearchQuery,
} from "@/lib/searchQuery";
import lakeSwimmer from "@/photos/lake-swimmer.jpg";

const MY_LOCATION = "Your location";

/** The finder, filled in from the URL when someone comes back to edit a search. */
export function SwimFinderFromUrl() {
  return <SwimFinder initial={parseQuery(useSearchParams())} />;
}

export default function SwimFinder({ initial = EMPTY_QUERY }: { initial?: SearchQuery }) {
  const router = useRouter();
  const placesListId = useId();
  const [locationText, setLocationText] = useState(initial.nearMe ? MY_LOCATION : initial.place);
  const [days, setDays] = useState(initial.days);
  const [radius, setRadius] = useState(initial.radius);
  const [error, setError] = useState("");
  const [locating, setLocating] = useState(false);
  const locationRef = useRef<HTMLInputElement>(null);

  // Every problem is fixed by typing a place, so take people to the box.
  function showError(message: string) {
    setError(message);
    locationRef.current?.focus();
  }

  function showResults(where: Pick<SearchQuery, "place" | "nearMe">) {
    const query = toQueryString({ ...where, radius, days, water: "All" });
    // Remember the search on this page too, so Back brings the form back filled in.
    window.history.replaceState(null, "", `/?${query}`);
    router.push(`/venues?${query}`);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (locationText === MY_LOCATION) {
      if (getMyLocation()) showResults({ place: "", nearMe: true });
      else searchNearMe();
      return;
    }
    const place = findPlace(locationText);
    if (!place) {
      showError(
        locationText.trim()
          ? `We don't know "${locationText.trim()}" yet. Try a nearby town or city from the list, or use your current location.`
          : "Enter a town or city, or use your current location.",
      );
      return;
    }
    setLocationText(place.name);
    showResults({ place: place.name, nearMe: false });
  }

  function searchNearMe() {
    if (!("geolocation" in navigator)) {
      showError("Your browser can't share its location. Please type a town or city instead.");
      return;
    }
    setLocating(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        if (!saveMyLocation({ lat: coords.latitude, lng: coords.longitude })) {
          showError("Your browser is blocking storage. Please type a town or city instead.");
          return;
        }
        setLocationText(MY_LOCATION);
        showResults({ place: "", nearMe: true });
      },
      () => {
        setLocating(false);
        showError("We couldn't get your location. Please type a town or city instead.");
      },
      { timeout: 10000 },
    );
  }

  return (
    <section id="find" className="hero" aria-labelledby="hero-title">
      <div className="hero__banner hero__banner--photo">
        <Image
          className="hero__photo"
          src={lakeSwimmer}
          alt="A swimmer in a wide, calm lake surrounded by hills"
          fill
          sizes="(max-width: 767px) 200vw, 100vw"
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
        />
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

          <form
            className="finder__form"
            action="/venues"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="field">
              <label className="field__label" htmlFor="location">
                Your town or city
              </label>
              <div className="location-row">
                <div className="input-wrap">
                  <Icon name="pin" />
                  <input
                    ref={locationRef}
                    id="location"
                    name="place"
                    className="input input--icon"
                    type="text"
                    required
                    list={placesListId}
                    autoComplete="address-level2"
                    placeholder="e.g. Bristol"
                    value={locationText}
                    onChange={(event) => setLocationText(event.target.value)}
                    aria-describedby={error ? "finder-error location-hint" : "location-hint"}
                    aria-invalid={error ? true : undefined}
                  />
                </div>
                <button
                  type="button"
                  className="button button--outline"
                  onClick={searchNearMe}
                  disabled={locating}
                >
                  <Icon name="locate" />
                  {locating ? "Finding you…" : "Use my location"}
                </button>
              </div>
              <p id="finder-error" className="finder__error" role="alert">
                {error}
              </p>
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
              name="days"
              hint="Leave them all unticked to see any day."
            />

            <div className="finder__submit">
              <div className="field field--inline">
                <label className="field__label" htmlFor="radius">
                  Search within
                </label>
                <select
                  id="radius"
                  name="radius"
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
                Find swim venues
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
