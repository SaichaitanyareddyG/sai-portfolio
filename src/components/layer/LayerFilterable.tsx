"use client";

import { layers } from "@/content/layers";
import { useLayerFilter } from "./LayerFilterContext";

export function LayerFilterable({
  tags,
  children,
}: {
  tags: string[];
  children: React.ReactNode;
}) {
  const { active } = useLayerFilter();
  const layer = active === "all" ? null : layers.find((l) => l.id === active);
  const matches = !layer || tags.some((t) => layer.tags.includes(t));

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
