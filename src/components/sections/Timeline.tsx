"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import type { JourneyStop } from "@/content/journey";
import { Reveal } from "@/components/motion/Reveal";
import { Tag } from "@/components/ui/Tag";
import { useReducedMotion } from "@/lib/useReducedMotion";

const JourneyScene = dynamic(() => import("@/components/three/JourneyScene"), { ssr: false });

export function Timeline({ journey }: { journey: JourneyStop[] }) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.85"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: 0.001 });

  // Most recent first — the thing a reader cares about shouldn't be last.
  const stops = [...journey].reverse();

  return (
    <section
      id="journey"
      className="relative mx-auto w-full max-w-[110rem] scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32 lg:px-14"
    >
      {/* The career path rendered in space, behind the readable timeline.
          Decorative: every fact stays in the DOM in front of it. */}
      {!reducedMotion && (
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] lg:block">
          <JourneyScene count={journey.length} />
        </div>
      )}

      <div className="relative flex items-baseline justify-between gap-6">
        <h2 className="eyebrow">Journey</h2>
        <p className="text-xs text-ash">{journey.length} stops</p>
      </div>

      <div ref={ref} className="relative mt-14 max-w-[62rem] pl-7 sm:pl-10">
        {/* Rail: a dim track with a scroll-driven fill riding over it. */}
        <span
          aria-hidden="true"
          className="absolute left-0 top-1 h-full w-px bg-[var(--hairline)] sm:left-[3px]"
        />
        {!reducedMotion && (
          <motion.span
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute left-0 top-1 h-full w-px origin-top bg-accent sm:left-[3px]"
          />
        )}

        <ol className="space-y-16 sm:space-y-20">
          {stops.map((stop, i) => (
            <li key={stop.id} id={stop.id} className="relative scroll-mt-28">
              <span
                aria-hidden="true"
                className={`absolute -left-7 top-2 h-1.5 w-1.5 rounded-full sm:-left-10 sm:h-2 sm:w-2 ${
                  i === 0 ? "bg-accent" : "bg-ash/60"
                }`}
              />
              <Reveal>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <p className="font-mono text-xs text-ash">{stop.dates}</p>
                  <p className="font-mono text-xs text-ash">{stop.location}</p>
                  {stop.relocation && (
                    <p className="font-mono text-xs text-ember">relocated</p>
                  )}
                </div>

                <h3 className="display mt-3 text-[clamp(1.5rem,3.4vw,2.6rem)]">{stop.org}</h3>
                <p className="mt-1 text-sm text-accent sm:text-base">{stop.role}</p>

                <ul className="mt-5 max-w-[68ch] space-y-2.5 text-sm leading-relaxed text-ash sm:text-base">
                  {stop.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-ash/50" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {stop.metrics && stop.metrics.length > 0 && (
                  <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-t border-[var(--hairline)] pt-5">
                    {stop.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="display text-[clamp(1.5rem,3vw,2.2rem)] text-accent">
                          {metric.value}
                        </dt>
                        <dd className="mt-1 max-w-[18ch] text-xs leading-snug text-ash">
                          {metric.label}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {stop.stack.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {stop.stack.map((tag) => (
                      <Tag key={tag} label={tag} />
                    ))}
                  </ul>
                )}

                {stop.caseStudySlug && (
                  <Link
                    href={`/work/${stop.caseStudySlug}`}
                    className="link-wipe mt-5 inline-block text-sm"
                  >
                    Read the case study →
                  </Link>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
