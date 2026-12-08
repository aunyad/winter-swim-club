import { PLACES } from "@/data/places";
import { VENUES } from "@/data/venues";
import type { Day, Place, VenueResult } from "@/lib/types";

const EARTH_RADIUS_MILES = 3958.8;

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/** Straight-line distance between two points, in miles (haversine formula). */
export function distanceInMiles(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(a.lat)) * Math.cos(toRadians(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_MILES * Math.asin(Math.sqrt(h));
}

/** Finds a known town or city by name, ignoring case and extra spaces. */
export function findPlace(query: string): Place | undefined {
  const normalised = query.trim().toLowerCase();
  if (!normalised) return undefined;
  return (
    PLACES.find((place) => place.name.toLowerCase() === normalised) ??
    PLACES.find((place) => place.name.toLowerCase().startsWith(normalised))
  );
}

/**
 * Returns venues within the radius that run sessions on at least one of the
 * chosen days, nearest first. No days chosen means any day.
 */
export function searchVenues(
  origin: { lat: number; lng: number },
  days: Day[],
  radiusMiles: number,
): VenueResult[] {
  return VENUES.map((venue) => {
    const matchingSessions =
      days.length === 0
        ? venue.sessions
        : venue.sessions.filter((session) => days.includes(session.day));
    return { venue, distanceMiles: distanceInMiles(origin, venue), matchingSessions };
  })
    .filter((result) => result.distanceMiles <= radiusMiles && result.matchingSessions.length > 0)
    .sort((a, b) => a.distanceMiles - b.distanceMiles);
}
