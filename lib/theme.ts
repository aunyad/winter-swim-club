/**
 * Light or dark mode. The site follows the visitor's device until they use the
 * switch. A choice that differs from the device is kept in localStorage and set
 * as data-theme on <html>, which globals.css turns into the right colours.
 */
export type Theme = "light" | "dark";

/** Page background in each mode, for the browser's own toolbar. Matches --color-background. */
export const THEME_COLORS: Record<Theme, string> = { light: "#f5faf9", dark: "#0f1716" };

const STORAGE_KEY = "winter-swim-club:theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/** Runs in <head> before the first paint, so a saved choice never flashes the other mode. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

const deviceTheme = (): Theme => (window.matchMedia(DARK_QUERY).matches ? "dark" : "light");

function savedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function applyTheme(choice: Theme | null) {
  if (choice) document.documentElement.dataset.theme = choice;
  else delete document.documentElement.dataset.theme;

  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.content = THEME_COLORS[choice ?? (meta.media === DARK_QUERY ? "dark" : "light")];
  });
}

export const applySavedTheme = () => applyTheme(savedTheme());

const listeners = new Set<() => void>();

export function setTheme(theme: Theme) {
  // Matching the device needs no saved choice, so go back to following it.
  const choice = theme === deviceTheme() ? null : theme;
  try {
    if (choice) localStorage.setItem(STORAGE_KEY, choice);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage is blocked: the switch still works until the page is reloaded.
  }
  applyTheme(choice);
  listeners.forEach((listener) => listener());
}

/** Calls the listener when the mode changes here, on the device or in another tab. */
export function subscribeToTheme(listener: () => void) {
  const device = window.matchMedia(DARK_QUERY);
  function handleOtherTab() {
    applySavedTheme();
    listener();
  }
  listeners.add(listener);
  device.addEventListener("change", listener);
  window.addEventListener("storage", handleOtherTab);
  return () => {
    listeners.delete(listener);
    device.removeEventListener("change", listener);
    window.removeEventListener("storage", handleOtherTab);
  };
}

/** The mode on screen. */
export const currentTheme = () =>
  (document.documentElement.dataset.theme as Theme | undefined) ?? deviceTheme();
