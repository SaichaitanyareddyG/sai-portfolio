"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { JourneyStop } from "@/content/journey";
import { StackChip } from "@/components/StackChip";
import { LayerFilterable } from "@/components/layer/LayerFilterable";
import { revealViewport, staggerContainer, staggerItem } from "@/lib/motion";

/** Deterministic short hash — same input, same output on server and client. */
function shortHash(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}

export function GitLog({ journey }: { journey: JourneyStop[] }) {
  // Newest first, the way `git log` actually reads.
  const commits = [...journey].reverse();

  return (
    <motion.ol
      data-reveal
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      variants={staggerContainer(70)}
      className="mt-5"
    >
      {commits.map((stop, i) => {
        const isHead = i === 0;
        const isLast = i === commits.length - 1;

        return (
          <motion.li
            key={stop.id}
            id={stop.id}
            variants={staggerItem}
            className="relative scroll-mt-24 pl-7 pb-9 sm:pl-9"
          >
            {/* graph rail */}
            {!isLast && (
              <span
                aria-hidden="true"
                className="absolute left-[5px] top-3 bottom-0 w-px bg-slate/25 sm:left-[7px]"
              />
            )}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1.5 font-mono text-xs leading-none ${
                isHead ? "text-phosphor glow" : "text-slate"
              }`}
            >
              {stop.discontinuity ? "◇" : "◆"}
            </span>

            <div className="flex flex-wrap items-baseline gap-x-3 font-mono text-xs">
              <span className="text-signal">{shortHash(stop.id)}</span>
              {isHead && (
                <span className="text-phosphor">(HEAD {"->"} main, origin/main)</span>
              )}
              {stop.relocation && <span className="text-slate">branch: chennai</span>}
            </div>

            <p className="mt-1 font-mono text-xs text-slate">
              Date: {stop.dates} · {stop.location}
            </p>

            <LayerFilterable tags={stop.stack}>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-graphite">
                {stop.org}
              </h3>
              <p className="font-mono text-sm text-instrument">{stop.role}</p>

              <ul className="mt-3 max-w-[68ch] space-y-1.5 font-prose text-sm leading-relaxed">
                {stop.bullets.map((bullet, bi) => (
                  <li key={bi} className="flex gap-2">
                    <span aria-hidden="true" className="text-slate">
                      –
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {stop.stack.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {stop.stack.map((tag) => (
                    <StackChip key={tag} label={tag} />
                  ))}
                </ul>
              )}

              {stop.caseStudySlug && (
                <Link
                  href={`/work/${stop.caseStudySlug}`}
                  className="mt-3 inline-block font-mono text-sm text-instrument link-wipe"
                >
                  git show {stop.caseStudySlug} →
                </Link>
              )}
            </LayerFilterable>
          </motion.li>
        );
      })}
    </motion.ol>
  );
}
