"use client";

import { useCallback, useSyncExternalStore } from "react";
import { layers } from "@/content/layers";

export type LayerId = (typeof layers)[number]["id"] | "all";

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  window.addEventListener("popstate", onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("popstate", onStoreChange);
  };
}

function readLayerFromUrl(): LayerId {
  const param = new URLSearchParams(window.location.search).get("layer");
  return param && layers.some((l) => l.id === param) ? (param as LayerId) : "all";
}

function getServerSnapshot(): LayerId {
  return "all";
}

export function useLayerFilter(): { active: LayerId; setActive: (id: LayerId) => void } {
  const active = useSyncExternalStore(subscribe, readLayerFromUrl, getServerSnapshot);

  const setActive = useCallback((id: LayerId) => {
    const url = new URL(window.location.href);
    if (id === "all") {
      url.searchParams.delete("layer");
    } else {
      url.searchParams.set("layer", id);
    }
    window.history.pushState(null, "", url);
    notify();
  }, []);

  return { active, setActive };
}
