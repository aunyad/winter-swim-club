export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export type Day = (typeof DAYS)[number];

export const DAY_NAMES: Record<Day, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

export const WATER_TYPES = ["Lido", "Lake", "River", "Sea"] as const;

export type VenueType = (typeof WATER_TYPES)[number];

export interface Session {
  day: Day;
  times: string;
}

export interface Venue {
  id: string;
  name: string;
  type: VenueType;
  town: string;
  lat: number;
  lng: number;
  description: string;
  sessions: Session[];
  priceFrom: number;
  lifeguarded: boolean;
  facilities: string[];
}

export interface Place {
  name: string;
  lat: number;
  lng: number;
}

export interface VenueResult {
  venue: Venue;
  distanceMiles: number;
  matchingSessions: Session[];
}
