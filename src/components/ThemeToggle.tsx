"use client";

import { useCallback, useSyncExternalStore } from "react";
import { motion } from "framer-motion";

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  return () => listeners.delete(onStoreChange);
}

function getSnapshot(): "dark" | "light" {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerSnapshot(): "dark" | "light" {
  return "dark";
}

function applyTheme(theme: "dark" | "light") {
  document.documentElement.dataset.theme = theme === "light" ? "light" : "";
  localStorage.setItem("theme", theme);
  notify();
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback(() => {
    applyTheme(theme === "light" ? "dark" : "light");
  }, [theme]);

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.97 }}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      className="flex h-9 w-9 items-center justify-center border border-slate/35 text-slate transition-colors hover:border-phosphor hover:text-phosphor focus-visible:outline focus-visible:outline-2 focus-visible:outline-phosphor motion-reduce:transition-none"
    >
      {theme === "light" ? (
        <svg viewBox="0 0 24 24" width={15} height={15} fill="none" aria-hidden="true">
          <path
            d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width={15} height={15} fill="none" aria-hidden="true">
          <circle cx={12} cy={12} r={4.5} stroke="currentColor" strokeWidth={1.75} />
          <path
            d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
          />
        </svg>
      )}
    </motion.button>
  );
}
