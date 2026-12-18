import { useSyncExternalStore } from "react";

/**
 * The visitor's own position, shared between the search form and the results
 * page. It is kept in sessionStorage, so it never appears in a URL and is
 * forgotten when the tab closes.
 */
export interface Coordinates {
  lat: number;
  lng: number;
}

const STORAGE_KEY = "winter-swim-club:my-location";

/** Returns false if the browser blocks storage. */
export function saveMyLocation({ lat, lng }: Coordinates): boolean {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ lat, lng }));
    return true;
  } catch {
    return false;
  }
}

function readStored(): string | null {
  try {
    return sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function parse(stored: string | null): Coordinates | null {
  try {
    const value = JSON.parse(stored ?? "null");
    return Number.isFinite(value?.lat) && Number.isFinite(value?.lng)
      ? { lat: value.lat, lng: value.lng }
      : null;
  } catch {
    return null;
  }
}

export function getMyLocation(): Coordinates | null {
  return parse(readStored());
}

const subscribe = () => () => {}; // Only the search form changes it, on another page.

/** Undefined while the server-rendered page hydrates, then the position or null. */
export function useMyLocation(): Coordinates | null | undefined {
  const stored = useSyncExternalStore<string | null | undefined>(
    subscribe,
    readStored,
    () => undefined,
  );
  return stored === undefined ? undefined : parse(stored);
}
