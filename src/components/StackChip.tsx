"use client";

import { motion } from "framer-motion";
import { TECH_ICONS } from "@/lib/tech-icons";
import { layers } from "@/content/layers";
import { useLayerFilter } from "@/components/layer/LayerFilterContext";
import { useHoverTag } from "@/lib/useHoverTag";
import { primaryLayerId, layerHue } from "@/lib/layer-colors";

export function StackChip({ label }: { label: string }) {
  const icon = TECH_ICONS[label];
  const { active } = useLayerFilter();
  const { hoveredTag, setHoveredTag } = useHoverTag();
  const activeLayer = active === "all" ? null : layers.find((l) => l.id === active);

  const hue = layerHue(primaryLayerId(label));
  const isHovered = hoveredTag === label;
  const matchesActiveLayer = activeLayer ? activeLayer.tags.includes(label) : true;
  const emphasized = isHovered || (!!activeLayer && matchesActiveLayer);
  const dimmed = !!activeLayer && !matchesActiveLayer && !isHovered;

  const color = hue ?? "var(--color-slate)";

  return (
    <motion.li
      onMouseEnter={() => setHoveredTag(label)}
      onMouseLeave={() => setHoveredTag(null)}
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      style={{
        color,
        borderColor: emphasized ? color : `color-mix(in srgb, ${color} 35%, transparent)`,
        opacity: dimmed ? 0.4 : 1,
        boxShadow: isHovered ? `0 0 12px 0 color-mix(in srgb, ${color} 45%, transparent)` : "none",
      }}
      className="flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs transition-[opacity,box-shadow,border-color] duration-150 motion-reduce:transition-none"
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
    </motion.li>
  );
}
