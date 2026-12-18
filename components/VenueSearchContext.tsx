"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Icon from "@/components/Icon";
import { formatDistance } from "@/lib/format";
import { useMyLocation } from "@/lib/myLocation";
import { distanceInMiles, findPlace } from "@/lib/search";
import { parseQuery, toQueryString } from "@/lib/searchQuery";
import type { Venue } from "@/lib/types";

/*
 * Venue pages are static. These parts depend on the search that led here, which
 * travels in the URL, so they fill in on the client. Wrap them in <Suspense>.
 */

/** Shown when someone arrives without a search, e.g. from a shared link. */
export function BackToSearch() {
  return (
    <Link href="/#find" className="text-link">
      <Icon name="arrowBack" />
      Find a swim near you
    </Link>
  );
}

export function BackToResults() {
  const query = parseQuery(useSearchParams());
  const placeName = query.nearMe ? "you" : findPlace(query.place)?.name;
  if (!placeName) return <BackToSearch />;
  return (
    <Link href={`/venues?${toQueryString(query)}`} className="text-link">
      <Icon name="arrowBack" />
      Back to venues near {placeName}
    </Link>
  );
}

export function DistanceFromSearch({ venue }: { venue: Pick<Venue, "lat" | "lng" | "town"> }) {
  const query = parseQuery(useSearchParams());
  const myLocation = useMyLocation();
  const place = findPlace(query.place);
  const origin = query.nearMe ? myLocation : place;
  if (!origin) return null;
  const from = query.nearMe ? "you" : place?.name === venue.town ? "the centre" : place?.name;
  return (
    <>
      {" · "}
      <span className="mono">{formatDistance(distanceInMiles(origin, venue))}</span> from {from}
    </>
  );
}
