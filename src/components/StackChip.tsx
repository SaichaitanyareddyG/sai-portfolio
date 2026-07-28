"use client";

import { TECH_ICONS } from "@/lib/tech-icons";
import { layers } from "@/content/layers";
import { useLayerFilter } from "@/components/layer/LayerFilterContext";

export function StackChip({ label }: { label: string }) {
  const icon = TECH_ICONS[label];
  const { active } = useLayerFilter();
  const activeLayer = active === "all" ? null : layers.find((l) => l.id === active);
  const highlighted = activeLayer ? activeLayer.tags.includes(label) : false;

  return (
    <li
      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs transition-colors motion-reduce:transition-none ${
        highlighted ? "border-instrument/40 text-instrument" : "border-slate/30 text-slate"
      }`}
    >
      {icon && (
        <svg
          role="img"
          viewBox="0 0 24 24"
          width={16}
          height={16}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={icon.path} />
        </svg>
      )}
      {label}
    </li>
  );
}
