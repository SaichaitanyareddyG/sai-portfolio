"use client";

import { useEffect, useState } from "react";
import { motion, type MotionValue } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type SpinePoint = { amplitude: number; discontinuity?: boolean };

const LIVE_SEGMENT_LENGTH = 80;

export function WaveformSpine({
  containerRef,
  itemRefs,
  points,
  progress,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
  itemRefs: React.RefObject<(HTMLElement | null)[]>;
  points: SpinePoint[];
  progress: MotionValue<number>;
}) {
  const [mainPathD, setMainPathD] = useState("");
  const [liveSegmentD, setLiveSegmentD] = useState("");
  const [dims, setDims] = useState({ width: 0, height: 0 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    function measure() {
      const container = containerRef.current;
      const items = itemRefs.current;
      if (!container || !items || items.length === 0) return;

      const containerRect = container.getBoundingClientRect();
      const isMobile = window.innerWidth < 768;
      const maxDeviation = isMobile ? 12 : 24;
      const baselineX = maxDeviation + 4;

      const ys = items.map((el) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return r.top - containerRect.top + r.height / 2;
      });

      let d = "";
      let prevX = baselineX;
      let prevY = 0;

      points.forEach((point, i) => {
        const x = baselineX + point.amplitude * maxDeviation;
        const y = ys[i];

        if (i === 0 || point.discontinuity) {
          d += `${d ? " " : ""}M ${x} ${y}`;
        } else {
          const midY = (prevY + y) / 2;
          d += ` C ${prevX} ${midY} ${x} ${midY} ${x} ${y}`;
        }
        prevX = x;
        prevY = y;
      });

      setMainPathD(d);

      if (ys.length > 0) {
        const lastY = ys[ys.length - 1];
        setLiveSegmentD(`M ${prevX} ${lastY} L ${prevX} ${lastY + LIVE_SEGMENT_LENGTH}`);
        setDims({
          width: baselineX + maxDeviation + 4,
          height: containerRect.height + LIVE_SEGMENT_LENGTH,
        });
      }
    }

    measure();
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => {
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [points]);

  if (!mainPathD) return null;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute left-0 top-0 -z-10"
      width={dims.width}
      height={dims.height}
      style={{ overflow: "visible" }}
    >
      <motion.path
        d={mainPathD}
        style={reducedMotion ? undefined : { pathLength: progress }}
        pathLength={reducedMotion ? 1 : undefined}
        stroke="var(--color-instrument)"
        strokeWidth={1.5}
        fill="none"
      />
      {liveSegmentD && (
        <motion.path
          d={liveSegmentD}
          stroke="var(--color-instrument)"
          strokeWidth={1.5}
          strokeDasharray="4 4"
          fill="none"
          initial={false}
          animate={reducedMotion ? { opacity: 0.6 } : { opacity: [0.3, 1, 0.3] }}
          transition={
            reducedMotion ? undefined : { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }
        />
      )}
    </svg>
  );
}
