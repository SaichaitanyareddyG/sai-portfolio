"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion as useFramerReducedMotion } from "framer-motion";

export function CountUp({ value, duration = 0.6 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 1 });
  const prefersReducedMotion = useFramerReducedMotion();
  // Always starts at 0 on both server and the first client render — the
  // value depends on a browser-only preference, so baking it into the
  // initial render (rather than updating via the effect below) would cause
  // a hydration mismatch for anyone with reduced motion actually enabled.
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const effectiveDuration = prefersReducedMotion ? 0 : duration;
    const start = performance.now();
    let frame: number;
    function tick(now: number) {
      const progress =
        effectiveDuration === 0 ? 1 : Math.min((now - start) / (effectiveDuration * 1000), 1);
      setDisplay(Math.round(progress * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration, prefersReducedMotion]);

  return <span ref={ref}>{display}</span>;
}
