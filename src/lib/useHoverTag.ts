"use client";

import { useCallback, useSyncExternalStore } from "react";

let hoveredTag: string | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  return () => listeners.delete(onStoreChange);
}

function getSnapshot() {
  return hoveredTag;
}

function getServerSnapshot() {
  return null;
}

export function useHoverTag(): {
  hoveredTag: string | null;
  setHoveredTag: (tag: string | null) => void;
} {
  const tag = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setHoveredTag = useCallback((next: string | null) => {
    hoveredTag = next;
    notify();
  }, []);

  return { hoveredTag: tag, setHoveredTag };
}
