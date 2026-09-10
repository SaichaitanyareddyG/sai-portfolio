"use client";

import { motion } from "framer-motion";
import type { SkillGroup } from "@/content/skills";
import type { JourneyStop } from "@/content/journey";
import type { CaseStudySummary } from "@/content/case-studies";
import { layers } from "@/content/layers";
import { useLayerFilter } from "@/components/layer/LayerFilterContext";
import { StackChip } from "@/components/StackChip";
import { revealViewport, staggerContainer, staggerItem } from "@/lib/motion";

const BAR_CELLS = 12;

/** Roles (journey stops + case studies) that actually used something in this group. */
function usageCount(
  tags: string[],
  journey: JourneyStop[],
  caseStudies: CaseStudySummary[],
) {
  const inJourney = journey.filter((s) => s.stack.some((t) => tags.includes(t))).length;
  const inWork = caseStudies.filter((cs) => cs.stack.some((t) => tags.includes(t))).length;
  return inJourney + inWork;
}

/** "Cloud & infra" -> "cloud-infra", "Voice / AI" -> "voice-ai". */
function processName(label: string) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Stable pseudo-PID so the table reads like a real process list across renders. */
function pid(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return String(1000 + (h % 8999));
}

export function ProcessTable({
  skills,
  journey,
  caseStudies,
}: {
  skills: SkillGroup[];
  journey: JourneyStop[];
  caseStudies: CaseStudySummary[];
}) {
  const { active } = useLayerFilter();
  const activeLayer = active === "all" ? null : layers.find((l) => l.id === active);
  const maxUsage = Math.max(
    1,
    ...skills.map((g) => usageCount(g.tags, journey, caseStudies)),
  );

  return (
    <div className="mt-4">
      <div className="hidden grid-cols-[4.5rem_1fr_5rem_9rem] gap-3 border-b border-slate/20 pb-2 font-mono text-[11px] uppercase tracking-[0.1em] text-slate sm:grid">
        <span>pid</span>
        <span>process</span>
        <span className="text-right">items</span>
        <span>load · roles</span>
      </div>

      <motion.ul
        data-reveal
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        variants={staggerContainer(60)}
        className="divide-y divide-slate/10"
      >
        {skills.map((group) => {
          const used = usageCount(group.tags, journey, caseStudies);
          const filled = Math.round((used / maxUsage) * BAR_CELLS);
          const matches = !activeLayer || group.tags.some((t) => activeLayer.tags.includes(t));

          return (
            <motion.li
              key={group.id}
              variants={staggerItem}
              className={`py-4 transition-opacity duration-200 motion-reduce:transition-none ${
                matches ? "opacity-100" : "opacity-25 grayscale"
              }`}
            >
              <div className="grid gap-x-3 gap-y-1 sm:grid-cols-[4.5rem_1fr_5rem_9rem] sm:items-baseline">
                <span className="hidden font-mono text-xs text-slate sm:block">
                  {pid(group.id)}
                </span>
                <h3 className="font-mono text-sm font-medium lowercase tracking-tight text-graphite">
                  {processName(group.label)}
                </h3>
                <span className="hidden font-mono text-xs tabular-nums text-slate sm:block sm:text-right">
                  {group.tags.length}
                </span>
                <span
                  className="font-mono text-xs text-slate"
                  title={`used across ${used} role${used === 1 ? "" : "s"}`}
                >
                  <span className="text-phosphor">{"█".repeat(filled)}</span>
                  <span className="text-slate/30">{"░".repeat(BAR_CELLS - filled)}</span>
                  <span className="ml-2 tabular-nums">{used}</span>
                </span>
              </div>

              <ul className="mt-3 flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <StackChip key={tag} label={tag} />
                ))}
              </ul>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
