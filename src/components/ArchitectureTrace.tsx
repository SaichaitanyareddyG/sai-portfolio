"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { layers } from "@/content/layers";
import { useLayerFilter } from "@/components/layer/LayerFilterContext";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  layerId?: string;
  blurb: string;
};

const NODES: Node[] = [
  {
    id: "device",
    label: "Field device",
    x: 70,
    y: 50,
    blurb: "Point-of-care hemoglobin reading, captured in the field.",
  },
  {
    id: "sync",
    label: "Sync endpoint",
    x: 290,
    y: 50,
    layerId: "backend",
    blurb: "Handles inconsistent connectivity from remote clinics — batches and retries.",
  },
  {
    id: "cognito",
    label: "Cognito",
    x: 490,
    y: 50,
    layerId: "infra",
    blurb: "Authenticates every request; the four-tier RBAC model starts here.",
  },
  {
    id: "api",
    label: "Spring Boot API",
    x: 750,
    y: 50,
    layerId: "backend",
    blurb: "REST APIs enforcing role-based access per tier.",
  },
  {
    id: "dashboard",
    label: "Dashboard",
    x: 70,
    y: 210,
    layerId: "frontend",
    blurb: "Program managers view regional anemia trends here.",
  },
  {
    id: "portal",
    label: "React portal",
    x: 290,
    y: 210,
    layerId: "frontend",
    blurb: "Filtered analytics, chart visualisations, PDF/Excel export.",
  },
  {
    id: "rest",
    label: "REST",
    x: 490,
    y: 210,
    layerId: "backend",
    blurb: "Same API surface, queried by the portal.",
  },
  {
    id: "db",
    label: "PostgreSQL (indexed)",
    x: 760,
    y: 210,
    layerId: "data",
    blurb: "Schema and indexing work cut dashboard query latency by 30%.",
  },
];

const PATH_D =
  "M 70,50 L 290,50 L 490,50 L 750,50 L 750,130 L 70,130 L 70,210 L 290,210 L 490,210 L 760,210";

export function ArchitectureTrace() {
  const { active } = useLayerFilter();
  const activeLayer = active === "all" ? null : layers.find((l) => l.id === active);
  const reducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hoveredNode = NODES.find((n) => n.id === hoveredId);
  const paused = !inView || hoveredId !== null || reducedMotion;

  return (
    <div className="mt-12">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-slate">
        How a screening reaches a dashboard
      </p>

      <div ref={wrapperRef} className="relative mt-4 w-full overflow-x-auto">
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 900 260"
          className="w-full min-w-160"
        >
          <path d={PATH_D} stroke="var(--color-slate)" strokeWidth={1.5} fill="none" opacity={0.5} />

          <text x={620} y={95} textAnchor="middle" fontSize={11} className="font-mono" fill="var(--color-slate)">
            ~40ms auth
          </text>
          <text x={620} y={255} textAnchor="middle" fontSize={11} className="font-mono" fill="var(--color-slate)">
            ~120ms query
          </text>

          {NODES.map((node) => {
            const highlighted = hoveredId === node.id || (!!activeLayer && node.layerId === activeLayer.id);
            return (
              <g
                key={node.id}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId((cur) => (cur === node.id ? null : cur))}
                style={{ cursor: "default" }}
              >
                <rect
                  x={node.x - 78}
                  y={node.y - 20}
                  width={156}
                  height={40}
                  rx={8}
                  fill="var(--color-paper)"
                  stroke={highlighted ? "var(--color-instrument)" : "var(--color-slate)"}
                  strokeWidth={highlighted ? 2 : 1.25}
                  opacity={activeLayer && !highlighted ? 0.35 : 1}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  fontSize={12}
                  className="font-mono"
                  fill={highlighted ? "var(--color-instrument)" : "var(--color-graphite)"}
                  opacity={activeLayer && !highlighted ? 0.5 : 1}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="absolute top-0 left-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal"
            style={{ offsetPath: `path('${PATH_D}')`, offsetRotate: "0deg" }}
            animate={paused ? undefined : { offsetDistance: ["0%", "100%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>

      <p className="mt-3 min-h-5 font-mono text-xs text-slate">
        {hoveredNode ? hoveredNode.blurb : "Hover a node to see what I built there."}
      </p>

      <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-slate">
        This is the actual HemoCue request path, not a generic diagram: a field
        device syncs a screening reading through a Cognito-authenticated endpoint
        to the Spring Boot API, which a program manager&rsquo;s React portal later
        queries over REST against an indexed PostgreSQL database. Timings above are
        illustrative, not measured production figures.
      </p>
    </div>
  );
}
