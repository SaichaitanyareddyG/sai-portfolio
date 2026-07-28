"use client";

import { motion } from "framer-motion";
import type { SkillGroup } from "@/content/skills";
import type { JourneyStop } from "@/content/journey";
import type { CaseStudySummary } from "@/content/case-studies";
import { layers } from "@/content/layers";
import { useLayerFilter } from "@/components/layer/LayerFilterContext";
import { StackChip } from "@/components/StackChip";
import { CountUp } from "@/components/CountUp";
import { revealViewport, staggerContainer, staggerItem } from "@/lib/motion";

function countForTags(tags: string[], journey: JourneyStop[], caseStudies: CaseStudySummary[]) {
  const journeyMatches = journey.filter((stop) => stop.stack.some((t) => tags.includes(t))).length;
  const workMatches = caseStudies.filter((cs) => cs.stack.some((t) => tags.includes(t))).length;
  return journeyMatches + workMatches;
}

export function TechStackSection({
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

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      variants={staggerContainer(70)}
      className="grid gap-8 sm:grid-cols-2"
    >
      {skills.map((group) => {
        const count = countForTags(group.tags, journey, caseStudies);
        const groupMatches = !activeLayer || group.tags.some((t) => activeLayer.tags.includes(t));

        return (
          <motion.div
            key={group.id}
            variants={staggerItem}
            className={
              groupMatches
                ? "opacity-100 transition-opacity duration-200 motion-reduce:transition-none"
                : "opacity-25 grayscale transition-opacity duration-200 motion-reduce:transition-none"
            }
          >
            <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.06em]">
              {group.label} <span className="text-slate">· <CountUp value={count} /></span>
            </h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {group.tags.map((tag) => (
                <StackChip key={tag} label={tag} />
              ))}
            </ul>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
