"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CaseStudySummary } from "@/content/case-studies";
import { Tag } from "@/components/ui/Tag";

/**
 * Case studies ride a horizontal rail that the page pins and scrubs. Below the
 * md breakpoint — and whenever reduced motion is requested — the pin is never
 * created and the same markup falls back to an ordinary vertical stack.
 */
export function WorkRail({ caseStudies }: { caseStudies: CaseStudySummary[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="scroll-mt-24 overflow-hidden py-24 md:py-0">
      <div className="flex min-h-0 flex-col justify-center md:min-h-screen">
        <div className="mx-auto mb-10 flex w-full max-w-[110rem] items-baseline justify-between gap-6 px-5 sm:px-8 lg:px-14">
          <h2 className="eyebrow">Selected work</h2>
          <p className="hidden text-xs text-ash md:block">
            {caseStudies.length} case studies — scroll
          </p>
        </div>

        <div
          ref={trackRef}
          className="flex w-full flex-col gap-6 px-5 sm:px-8 md:w-max md:flex-row md:gap-8 md:px-14"
        >
          {caseStudies.map((study, i) => (
            <article
              key={study.slug}
              className="group relative flex flex-col justify-between border border-[var(--hairline)] bg-surface/60 p-7 transition-colors duration-500 hover:border-[var(--hairline-strong,rgba(108,140,255,0.5))] sm:p-9 md:h-[62vh] md:w-[min(78vw,46rem)]"
            >
              <div className="flex items-start justify-between gap-6">
                <span className="font-mono text-xs text-ash">
                  {String(i + 1).padStart(2, "0")} / {String(caseStudies.length).padStart(2, "0")}
                </span>
                <span className="text-right font-mono text-xs text-ash">{study.dates}</span>
              </div>

              <div className="mt-10 md:mt-0">
                <p className="text-sm text-accent">{study.org}</p>
                <h3 className="display mt-3 text-[clamp(1.6rem,3.4vw,3rem)]">{study.title}</h3>
                <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-ash sm:text-base">
                  {study.summary}
                </p>

                <div className="mt-7 flex items-baseline gap-4 border-t border-[var(--hairline)] pt-5">
                  <span className="display text-[clamp(2rem,4.5vw,3.4rem)] text-accent">
                    {study.metric}
                  </span>
                  <span className="max-w-[22ch] text-xs leading-snug text-ash">
                    {study.metricLabel}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-5">
                <ul className="flex flex-wrap gap-2">
                  {study.stack.slice(0, 6).map((tag) => (
                    <Tag key={tag} label={tag} />
                  ))}
                </ul>
                <Link
                  href={`/work/${study.slug}`}
                  className="link-wipe shrink-0 text-sm"
                  aria-label={`Read the ${study.title} case study`}
                >
                  Read case study →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
