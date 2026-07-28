"use client";

import { useMemo, useRef, useState } from "react";
import { useScroll, useSpring, useMotionValueEvent, type MotionValue } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useLayerFilter } from "@/components/layer/LayerFilterContext";
import { layers } from "@/content/layers";
import type { JourneyStop } from "@/content/journey";

const SECTION_LABELS: Record<string, string> = {
  about: "About",
  journey: "Journey",
  work: "Work",
  skills: "Skills",
  projects: "Projects",
  places: "Places",
  contact: "Contact",
};

function diffYM(from: Date, to: Date) {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  if (to.getDate() < from.getDate()) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months };
}

const pad2 = (n: number) => n.toString().padStart(2, "0");

function formatExp(expStart: Date, date: Date): string {
  if (date < expStart) return "-- YRS -- MOS";
  const { years, months } = diffYM(expStart, date);
  return `${pad2(years)} YRS ${pad2(months)} MOS`;
}

export function HudReadout({
  section,
  journeyProgress,
  activeJourneyStop,
}: {
  section: string;
  journeyProgress: MotionValue<number>;
  activeJourneyStop?: JourneyStop;
}) {
  const reducedMotion = useReducedMotion();
  const now = useMemo(() => new Date(), []);
  const journeyStart = useMemo(() => new Date(2015, 0, 1), []);
  const expStart = useMemo(() => new Date(2022, 0, 1), []);

  const [year, setYear] = useState(2015);
  const [exp, setExp] = useState("-- YRS -- MOS");
  const lastUpdateRef = useRef(0);

  useMotionValueEvent(journeyProgress, "change", (v) => {
    if (reducedMotion) return;
    const nowMs = performance.now();
    if (nowMs - lastUpdateRef.current < 100) return;
    lastUpdateRef.current = nowMs;

    const interpolated = new Date(
      journeyStart.getTime() + v * (now.getTime() - journeyStart.getTime()),
    );
    setYear(interpolated.getFullYear());
    setExp(formatExp(expStart, interpolated));
  });

  // Reduced motion: snap directly to the active stop's value at render time
  // instead of interpolating — no effect needed, this is pure derived state.
  let displayYear = year;
  let displayExp = exp;
  if (reducedMotion && activeJourneyStop) {
    const snapDate = activeJourneyStop.current
      ? now
      : new Date(activeJourneyStop.endYear, 11, 31);
    displayYear = snapDate.getFullYear();
    displayExp = formatExp(expStart, snapDate);
  }

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [scrollPct, setScrollPct] = useState(0);
  const lastScrollUpdateRef = useRef(0);

  useMotionValueEvent(reducedMotion ? scrollYProgress : smoothScroll, "change", (v) => {
    const nowMs = performance.now();
    if (!reducedMotion && nowMs - lastScrollUpdateRef.current < 100) return;
    lastScrollUpdateRef.current = nowMs;
    setScrollPct(Math.round(v * 100));
  });

  const sectionLabel = SECTION_LABELS[section] ?? "—";

  const { active } = useLayerFilter();
  const layerLabel =
    active === "all" ? "ALL" : (layers.find((l) => l.id === active)?.label.toUpperCase() ?? "ALL");

  // LAYER ties the HUD to the layer nav (spec-navigation.md) as one instrument.
  // Desktop/tablet only — mobile is already at its two-field limit at 380px.
  const fields = [
    { label: "Section", value: sectionLabel },
    { label: "Year", value: String(displayYear) },
    { label: "Exp", value: displayExp },
    { label: "Scroll", value: `${scrollPct}%` },
    { label: "Layer", value: layerLabel },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Desktop: fixed vertical strip, left edge, vertically centred */}
      <div className="fixed left-4 top-1/2 z-45 hidden -translate-y-1/2 flex-col gap-4 lg:flex">
        {fields.map((f) => (
          <div key={f.label}>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate">
              {f.label}
            </p>
            <p className="font-mono text-sm tabular-nums text-graphite">{f.value}</p>
          </div>
        ))}
      </div>

      {/* Tablet: fixed slim bar, bottom edge, fields inline */}
      <div className="fixed inset-x-0 bottom-0 z-45 hidden items-center justify-center gap-6 border-t border-slate/20 bg-paper/85 px-4 py-2 backdrop-blur md:flex lg:hidden">
        {fields.map((f) => (
          <div key={f.label} className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-slate">
              {f.label}
            </span>
            <span className="font-mono text-xs tabular-nums text-graphite">{f.value}</span>
          </div>
        ))}
      </div>

      {/* Mobile: only SECTION and YEAR fit at 380px */}
      <div className="fixed inset-x-0 bottom-0 z-45 flex items-center justify-center gap-6 border-t border-slate/20 bg-paper/85 px-4 py-2 backdrop-blur md:hidden">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-slate">
            Section
          </span>
          <span className="font-mono text-xs tabular-nums text-graphite">{sectionLabel}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-slate">
            Year
          </span>
          <span className="font-mono text-xs tabular-nums text-graphite">{displayYear}</span>
        </div>
      </div>
    </div>
  );
}
