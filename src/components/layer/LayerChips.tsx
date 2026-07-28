"use client";

import { layers } from "@/content/layers";
import { journey } from "@/content/journey";
import { caseStudies } from "@/content/case-studies";
import { useLayerFilter, type LayerId } from "./LayerFilterContext";

const TOTAL_ENTRIES = journey.length + caseStudies.length;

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
    <div className="sticky top-14 z-40 border-b border-slate/20 bg-paper/90 backdrop-blur">
      <div
        role="group"
        aria-label="Filter by stack layer"
        className="mx-auto flex max-w-275 items-center gap-2 overflow-x-auto whitespace-nowrap px-6 py-3 lg:px-16 [-webkit-overflow-scrolling:touch]"
      >
        <span className="mr-1 shrink-0 font-mono text-[11px] uppercase tracking-[0.08em] text-slate">
          View by layer
        </span>
        <button
          type="button"
          aria-pressed={active === "all"}
          onClick={() => setActive("all")}
          className={`shrink-0 rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-[0.08em] transition-colors motion-reduce:transition-none ${
            active === "all"
              ? "border-instrument text-instrument"
              : "border-slate/30 text-slate hover:border-instrument hover:text-instrument"
          }`}
        >
          All
        </button>
        {layers.map((layer) => {
          const count = countForLayer(layer.tags);
          const isActive = active === layer.id;
          return (
            <button
              key={layer.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleClick(layer.id)}
              className={`shrink-0 rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-[0.08em] transition-colors motion-reduce:transition-none ${
                isActive
                  ? "border-instrument text-instrument"
                  : "border-slate/30 text-slate hover:border-instrument hover:text-instrument"
              }`}
            >
              {layer.label} · {count}
            </button>
          );
        })}
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        {active === "all"
          ? "Showing all entries"
          : `Showing ${activeCount} of ${TOTAL_ENTRIES} entries matching ${activeLayer?.label.toLowerCase()}`}
      </p>
    </div>
  );
}
