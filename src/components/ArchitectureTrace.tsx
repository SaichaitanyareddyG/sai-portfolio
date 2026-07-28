"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { layers } from "@/content/layers";
import { TRACE_NODES, NODE_TIMES, TRACE_DESCRIPTION } from "@/content/architecture-trace";
import { useLayerFilter } from "@/components/layer/LayerFilterContext";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { LAYER_HUES } from "@/lib/layer-colors";

// 2D layout only — same node order/data as the 3D scene, different coordinates.
const POSITIONS: Record<string, { x: number; y: number }> = {
  device: { x: 70, y: 50 },
  sync: { x: 290, y: 50 },
  cognito: { x: 490, y: 50 },
  api: { x: 750, y: 50 },
  dashboard: { x: 70, y: 210 },
  portal: { x: 290, y: 210 },
  rest: { x: 490, y: 210 },
  db: { x: 760, y: 210 },
};

export const PATH_D =
  "M 70,50 L 290,50 L 490,50 L 750,50 L 750,130 L 70,130 L 70,210 L 290,210 L 490,210 L 760,210";

function nodeColor(layerId: string) {
  return LAYER_HUES[layerId] ?? "var(--color-slate)";
}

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

  const hoveredNode = TRACE_NODES.find((n) => n.id === hoveredId);
  const paused = !inView || hoveredId !== null || reducedMotion;
  const pulseColors = TRACE_NODES.map((n) => nodeColor(n.layerId));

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

          {TRACE_NODES.map((node) => {
            const pos = POSITIONS[node.id];
            const hue = nodeColor(node.layerId);
            const highlighted = hoveredId === node.id || (!!activeLayer && node.layerId === activeLayer.id);
            const dimmed = !!activeLayer && node.layerId !== activeLayer.id && hoveredId !== node.id;
            return (
              <g
                key={node.id}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId((cur) => (cur === node.id ? null : cur))}
                style={{ cursor: "default" }}
              >
                <rect
                  x={pos.x - 78}
                  y={pos.y - 20}
                  width={156}
                  height={40}
                  rx={8}
                  fill="var(--color-surface)"
                  stroke={hue}
                  strokeWidth={highlighted ? 2 : 1.25}
                  opacity={dimmed ? 0.35 : highlighted ? 1 : 0.8}
                />
                <text
                  x={pos.x}
                  y={pos.y + 4}
                  textAnchor="middle"
                  fontSize={12}
                  className="font-mono"
                  fill={hue}
                  opacity={dimmed ? 0.5 : 1}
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
            className="absolute top-0 left-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ offsetPath: `path('${PATH_D}')`, offsetRotate: "0deg" }}
            animate={
              paused
                ? undefined
                : { offsetDistance: ["0%", "100%"], backgroundColor: pulseColors }
            }
            transition={{
              offsetDistance: { duration: 4, repeat: Infinity, ease: "linear" },
              backgroundColor: { duration: 4, repeat: Infinity, ease: "linear", times: NODE_TIMES },
            }}
          />
        )}
      </div>

      <p className="mt-3 min-h-5 font-mono text-xs text-slate">
        {hoveredNode ? hoveredNode.blurb : "Hover a node to see what I built there."}
      </p>

      <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-slate">{TRACE_DESCRIPTION}</p>
    </div>
  );
}
