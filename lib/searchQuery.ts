import { DAYS, WATER_TYPES, type Day, type VenueType } from "@/lib/types";

export const RADIUS_OPTIONS = [10, 25, 50, 100];
const DEFAULT_RADIUS = 25;

export type WaterFilter = VenueType | "All";

/** A search as it appears in the URL, e.g. ?place=Bristol&radius=25&days=Sat&days=Sun */
export interface SearchQuery {
  place: string;
  /** Search around the visitor instead of `place`. Their coordinates stay out of the URL. */
  nearMe: boolean;
  radius: number;
  days: Day[];
  water: WaterFilter;
}

export const EMPTY_QUERY: SearchQuery = {
  place: "",
  nearMe: false,
  radius: DEFAULT_RADIUS,
  days: [],
  water: "All",
};

/** Reads a search from URL parameters, ignoring anything missing or invalid. */
export function parseQuery(params: Pick<URLSearchParams, "get" | "getAll">): SearchQuery {
  const radius = Number(params.get("radius"));
  const days = params.getAll("days");
  return {
    place: params.get("place")?.trim() ?? "",
    nearMe: params.get("near") === "me",
    radius: RADIUS_OPTIONS.includes(radius) ? radius : DEFAULT_RADIUS,
    days: DAYS.filter((day) => days.includes(day)),
    water: WATER_TYPES.find((type) => type === params.get("water")) ?? "All",
  };
}

export function toQueryString({ place, nearMe, radius, days, water }: SearchQuery): string {
  const params = new URLSearchParams();
  if (nearMe) params.set("near", "me");
  else if (place) params.set("place", place);
  params.set("radius", String(radius));
  days.forEach((day) => params.append("days", day));
  if (water !== "All") params.set("water", water);
  return params.toString();
}
