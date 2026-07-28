"use client";

import { layers } from "@/content/layers";
import { useLayerFilter } from "./LayerFilterContext";
import { useHoverTag } from "@/lib/useHoverTag";

export function LayerFilterable({
  tags,
  children,
}: {
  tags: string[];
  children: React.ReactNode;
}) {
  const { active } = useLayerFilter();
  const { hoveredTag } = useHoverTag();
  const layer = active === "all" ? null : layers.find((l) => l.id === active);

  // A hovered tech chip takes precedence over the active layer filter — it's a
  // momentary emphasis, not a change of filter state.
  const matches = hoveredTag ? tags.includes(hoveredTag) : !layer || tags.some((t) => layer.tags.includes(t));

  return (
    <div
      className={
        matches
          ? "opacity-100 transition-opacity duration-200 motion-reduce:transition-none"
          : "opacity-25 grayscale transition-opacity duration-200 motion-reduce:transition-none"
      }
    >
      {children}
    </div>
  );
}
