"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

/**
 * Reads the theme straight off <html data-theme>, which the pre-hydration
 * script sets. A MutationObserver keeps WebGL material settings in sync when
 * the toggle flips — those live outside React's render path.
 */
function subscribe(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
