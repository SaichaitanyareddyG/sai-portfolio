"use client";

import { layers } from "@/content/layers";
import { journey } from "@/content/journey";
import { caseStudies } from "@/content/case-studies";
import { useLayerFilter, type LayerId } from "./LayerFilterContext";
import { LAYER_HUES } from "@/lib/layer-colors";

const TOTAL_ENTRIES = journey.length + caseStudies.length;

/** Entries (journey stops + case studies) that touched this layer. */
function countForLayer(tags: string[]): number {
  const journeyMatches = journey.filter((stop) => stop.stack.some((t) => tags.includes(t))).length;
  const workMatches = caseStudies.filter((cs) => cs.stack.some((t) => tags.includes(t))).length;
  return journeyMatches + workMatches;
}

export function LayerChips() {
  const { active, setActive } = useLayerFilter();

  function handleClick(id: LayerId) {
    setActive(active === id ? "all" : id);
  }

  const activeLayer = active === "all" ? null : layers.find((l) => l.id === active);
  const activeCount = activeLayer ? countForLayer(activeLayer.tags) : TOTAL_ENTRIES;

  return (
    <div className="sticky top-12 z-40 border-y border-slate/25 bg-paper/92 backdrop-blur">
      <div
        role="group"
        aria-label="Filter by stack layer"
        className="mx-auto flex max-w-275 items-center gap-1.5 overflow-x-auto whitespace-nowrap px-4 py-2.5 sm:px-6 lg:px-16 [-webkit-overflow-scrolling:touch]"
      >
        <span className="mr-1 shrink-0 font-mono text-[11px] text-slate">
          <span className="text-phosphor">$</span> grep --layer=
        </span>

        <button
          type="button"
          aria-pressed={active === "all"}
          onClick={() => setActive("all")}
          className={`shrink-0 border px-2 py-0.5 font-mono text-xs transition-colors motion-reduce:transition-none ${
            active === "all"
              ? "border-phosphor bg-phosphor/12 text-phosphor"
              : "border-slate/30 text-slate hover:border-instrument hover:text-instrument"
          }`}
        >
          all
          <span className="ml-1.5 tabular-nums opacity-70">{TOTAL_ENTRIES}</span>
        </button>

        {layers.map((layer) => {
          const count = countForLayer(layer.tags);
          const isActive = active === layer.id;
          const hue = LAYER_HUES[layer.id];
          return (
            <button
              key={layer.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleClick(layer.id)}
              style={
                isActive
                  ? { borderColor: hue, color: hue, backgroundColor: `${hue}1a` }
                  : { borderColor: "color-mix(in srgb, var(--color-slate) 30%, transparent)" }
              }
              className={`shrink-0 border px-2 py-0.5 font-mono text-xs lowercase transition-colors duration-150 motion-reduce:transition-none ${
                isActive ? "" : "text-slate hover:text-instrument"
              }`}
            >
              {layer.label.toLowerCase()}
              <span className="ml-1.5 tabular-nums opacity-70">{count}</span>
            </button>
          );
        })}
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        {active === "all"
          ? `Showing all ${TOTAL_ENTRIES} entries`
          : `Showing ${activeCount} of ${TOTAL_ENTRIES} entries matching ${activeLayer?.label.toLowerCase()}`}
      </p>
    </div>
  );
}
