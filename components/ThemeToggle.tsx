"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import Icon from "@/components/Icon";
import { applySavedTheme, currentTheme, setTheme, subscribeToTheme } from "@/lib/theme";

export default function ThemeToggle() {
  // The server can't know the mode, so it renders the button as "light".
  const isDark = useSyncExternalStore(subscribeToTheme, currentTheme, () => "light") === "dark";

  // Colours the browser toolbar, and restores data-theme after React's development remount.
  useLayoutEffect(applySavedTheme, []);

  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      aria-label="Dark mode"
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {/* CSS shows one of these, so the right icon is there before React loads. */}
      <Icon name="moon" />
      <Icon name="sun" />
    </button>
  );
}
