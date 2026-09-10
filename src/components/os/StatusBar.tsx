"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useLayerFilter } from "@/components/layer/LayerFilterContext";
import { layers } from "@/content/layers";

function experience(from: Date, to: Date) {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  if (to.getDate() < from.getDate()) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return `${String(Math.max(0, years)).padStart(2, "0")}y ${String(Math.max(0, months)).padStart(2, "0")}m`;
}

/** Bottom status line — a tmux/vim statusline, not a HUD gimmick. */
export function StatusBar({ section, expStart }: { section: string; expStart: string }) {
  const reducedMotion = useReducedMotion();
  const { active } = useLayerFilter();
  const layerLabel =
    active === "all" ? "all" : (layers.find((l) => l.id === active)?.label.toLowerCase() ?? "all");

  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [pct, setPct] = useState(0);
  const lastRef = useRef(0);

  useMotionValueEvent(reducedMotion ? scrollYProgress : smooth, "change", (v) => {
    const now = performance.now();
    if (!reducedMotion && now - lastRef.current < 100) return;
    lastRef.current = now;
    setPct(Math.round(v * 100));
  });

  // Rendered only after mount: uptime and IST clock are both time-dependent,
  // so serialising them server-side would ship a stale value and mismatch.
  const [uptime, setUptime] = useState<string | null>(null);
  const [clock, setClock] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setUptime(experience(new Date(expStart), now));
      setClock(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      );
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [expStart]);

  const cell = "px-3 py-1.5 whitespace-nowrap";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 select-none border-t border-slate/25 bg-paper/92 font-mono text-[11px] backdrop-blur"
    >
      <div className="mx-auto flex w-full max-w-275 items-center">
        <span className={`${cell} bg-phosphor/15 font-medium tracking-[0.12em] text-phosphor`}>
          NORMAL
        </span>
        <span className={`${cell} text-graphite`}>~/{section}</span>
        <span className={`${cell} hidden text-slate sm:inline`}>layer:{layerLabel}</span>
        <span className={`${cell} ml-auto hidden text-slate md:inline`}>
          uptime {uptime ?? "--y --m"}
        </span>
        <span className={`${cell} tabular-nums text-slate`}>{pct}%</span>
        <span className={`${cell} hidden tabular-nums text-slate sm:inline`}>
          {clock ?? "--:--"} IST
        </span>
      </div>
    </div>
  );
}
