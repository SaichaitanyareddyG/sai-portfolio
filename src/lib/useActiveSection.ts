"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";

export function useActiveSection(ids: string[]): string {
  const activeRef = useRef("");
  const idsKey = ids.join(",");

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const elements = idsKey
        .split(",")
        .filter(Boolean)
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) return () => {};

      activeRef.current = elements[0].id;
      onStoreChange();

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              activeRef.current = entry.target.id;
              onStoreChange();
            }
          }
        },
        { rootMargin: "-45% 0px -55% 0px", threshold: 0 },
      );
      elements.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    },
    [idsKey],
  );

  const getSnapshot = useCallback(() => activeRef.current, []);
  const getServerSnapshot = useCallback(() => "", []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
