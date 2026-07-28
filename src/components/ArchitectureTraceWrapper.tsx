"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArchitectureTrace } from "@/components/ArchitectureTrace";
import { useReducedMotion } from "@/lib/useReducedMotion";

const ArchitectureTrace3D = dynamic(
  () => import("@/components/trace3d/ArchitectureTrace3D").then((m) => m.ArchitectureTrace3D),
  { ssr: false, loading: () => <TraceLoadingPlaceholder /> },
);

function TraceLoadingPlaceholder() {
  return (
    <div className="mt-12">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-slate">
        How a screening reaches a dashboard
      </p>
      <div className="mt-4 h-90 w-full animate-pulse rounded-lg border border-slate/20 bg-surface" />
    </div>
  );
}

function subscribeToViewport(onStoreChange: () => void) {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getIsMobileSnapshot() {
  return window.matchMedia("(max-width: 767px)").matches;
}

// Default true (serve the lightweight SVG) until confirmed otherwise — never
// assume a device can afford the 3D bundle.
function getIsMobileServerSnapshot() {
  return true;
}

function useIsMobile() {
  return useSyncExternalStore(subscribeToViewport, getIsMobileSnapshot, getIsMobileServerSnapshot);
}

export function ArchitectureTraceWrapper() {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Mobile: serve the SVG, never the 3D bundle — a recruiter on mobile data
  // will not wait for it, and it's the single most likely thing to sink
  // Lighthouse. Reduced motion: same fallback, per spec.
  if (isMobile || reducedMotion) {
    return <ArchitectureTrace />;
  }

  return (
    <div ref={ref}>
      <ArchitectureTrace3D inView={inView} />
    </div>
  );
}
