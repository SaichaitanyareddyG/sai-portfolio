"use client";

import { useRef } from "react";
import Link from "next/link";
import { useScroll, useSpring, motion } from "framer-motion";
import { revealVariants, revealViewport, staggerContainer, staggerItem } from "@/lib/motion";
import type { JourneyStop } from "@/content/journey";
import type { SkillGroup } from "@/content/skills";
import type { Project } from "@/content/projects";
import type { Place } from "@/content/places";
import type { CaseStudySummary } from "@/content/case-studies";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { IstClock } from "@/components/IstClock";
import { StackChip } from "@/components/StackChip";
import { LayerChips } from "@/components/layer/LayerChips";
import { LayerFilterable } from "@/components/layer/LayerFilterable";
import { WaveformSpine } from "@/components/WaveformSpine";
import { HudReadout } from "@/components/HudReadout";
import { TechStackSection } from "@/components/TechStackSection";
import { ArchitectureTraceWrapper } from "@/components/ArchitectureTraceWrapper";
import { SectionShell } from "@/components/SectionShell";
import { useActiveSection } from "@/lib/useActiveSection";

const PAGE_SECTION_IDS = [
  "about",
  "journey",
  "work",
  "skills",
  "projects",
  "places",
  "contact",
];

export function HomeClient({
  journey,
  skills,
  projects,
  places,
  caseStudies,
  email,
  noticePeriod,
}: {
  journey: JourneyStop[];
  skills: SkillGroup[];
  projects: Project[];
  places: Place[];
  caseStudies: CaseStudySummary[];
  email: string;
  noticePeriod: string;
}) {
  const journeySectionRef = useRef<HTMLElement>(null);
  const journeyContainerRef = useRef<HTMLDivElement>(null);
  const journeyItemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const { scrollYProgress: journeyRawProgress } = useScroll({
    target: journeySectionRef,
    offset: ["start end", "end start"],
  });
  const journeyProgress = useSpring(journeyRawProgress, { stiffness: 120, damping: 30 });

  const activeSection = useActiveSection(PAGE_SECTION_IDS);
  const activeJourneyStopId = useActiveSection(journey.map((s) => s.id));
  const activeJourneyStop = journey.find((s) => s.id === activeJourneyStopId);

  return (
    <>
      <header id="top" className="mx-auto w-full max-w-275 px-6 pt-24 pb-0 lg:px-16">
        <p className="font-mono text-sm text-signal">
          Available for full-stack &amp; backend roles
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Sai Chaitanya Reddy Ganugapenta
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate">
          Full-stack engineer building real-time systems and the data under them.
          Based in Bangalore.
        </p>
        <nav className="mt-8 flex gap-6 font-mono text-sm">
          <Link href="#work" className="text-instrument link-wipe">
            Selected work
          </Link>
          <Link href="#contact" className="text-instrument link-wipe">
            Contact
          </Link>
        </nav>
      </header>

      <div>
        <LayerChips />

        <main id="main-content" className="mx-auto w-full max-w-275 flex-1 px-6 lg:px-16">
          <section
            id="about"
            aria-labelledby="about-heading"
            className="border-t border-slate/20 pt-40 pb-16 lg:grid lg:grid-cols-[200px_1fr] lg:gap-16"
          >
            <h2 id="about-heading" className="font-mono text-sm text-slate">
              About
            </h2>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
              variants={revealVariants}
              className="mt-3 max-w-[68ch] space-y-4 text-base leading-relaxed lg:mt-0"
            >
              <p>I build full-stack systems where data has to move fast and be correct.</p>
              <p>
                Right now I&rsquo;m at Danaher, on HemoCue&rsquo;s healthcare data platform. Field
                health workers screen for anemia in villages and remote clinics, and their
                results have to come back to program managers as regional trends they can act
                on. That&rsquo;s Java and Spring Boot services, a React portal, and a lot of care
                about who is allowed to see whose patient data.
              </p>
              <p>
                Before that I spent three years at Boeing on aircraft telemetry — React and
                TypeScript over WebSockets, 3D mission visualisation in Cesium.js, and the
                unglamorous work of keeping a dashboard responsive when data arrives faster
                than a browser wants to render it.
              </p>
              <p>
                In my own time I contribute to Healthyr, an open-source health platform, where
                I built a voice agent that lets people book appointments and set medication
                reminders by speaking instead of tapping through screens.
              </p>
              <p>
                I&rsquo;m strongest in Java and Spring Boot on the backend, React and TypeScript
                on the front, and PostgreSQL when queries stop being fast enough.
              </p>
            </motion.div>
          </section>

          <section
            id="journey"
            ref={journeySectionRef}
            aria-labelledby="journey-heading"
            className="border-t border-slate/20 py-16 lg:grid lg:grid-cols-[200px_1fr] lg:gap-16"
          >
            <h2 id="journey-heading" className="font-mono text-sm text-slate">
              Journey
            </h2>
            <div ref={journeyContainerRef} className="relative mt-3 max-w-[68ch] lg:mt-0">
              <WaveformSpine
                containerRef={journeyContainerRef}
                itemRefs={journeyItemRefs}
                points={journey.map((s) => ({
                  amplitude: s.amplitude,
                  discontinuity: s.discontinuity,
                }))}
                progress={journeyProgress}
              />
              <motion.ol
                initial="hidden"
                whileInView="visible"
                viewport={revealViewport}
                variants={staggerContainer(70)}
                className="space-y-12 pl-16"
              >
                {journey.map((stop, i) => (
                  <motion.li
                    key={stop.id}
                    ref={(el) => {
                      journeyItemRefs.current[i] = el;
                    }}
                    variants={staggerItem}
                    className="pl-2 lg:grid lg:grid-cols-[200px_1fr] lg:gap-16"
                  >
                    <div className="mb-2 lg:mb-0">
                      {stop.relocation && (
                        <p className="mb-1 font-mono text-xs text-signal">↳ relocation</p>
                      )}
                      <p className="font-mono text-xs text-slate">{stop.dates}</p>
                      <p className="mt-1 font-mono text-xs uppercase tracking-wide text-slate">
                        {stop.location}
                      </p>
                    </div>
                    <LayerFilterable tags={stop.stack}>
                      <h3 className="text-lg font-semibold">{stop.org}</h3>
                      <p className="text-sm text-slate">{stop.role}</p>
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed">
                        {stop.bullets.map((bullet, bi) => (
                          <li key={bi}>{bullet}</li>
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
                          Read the case study →
                        </Link>
                      )}
                    </LayerFilterable>
                  </motion.li>
                ))}
              </motion.ol>
            </div>
          </section>

          <SectionShell id="work" label="Selected work">
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
              variants={staggerContainer(70)}
              className="space-y-12"
            >
              {caseStudies.map((cs) => (
                <motion.li key={cs.slug} variants={staggerItem}>
                  <LayerFilterable tags={cs.stack}>
                    <Link href={`/work/${cs.slug}`} className="group block">
                      <h3 className="text-lg font-semibold group-hover:text-instrument">
                        {cs.title}
                      </h3>
                      <p className="font-mono text-xs text-slate">
                        {cs.org} · {cs.dates}
                      </p>
                    </Link>
                  </LayerFilterable>
                </motion.li>
              ))}
            </motion.ul>

            <ArchitectureTraceWrapper />
          </SectionShell>

          <SectionShell id="skills" label="Skills">
            <TechStackSection skills={skills} journey={journey} caseStudies={caseStudies} />
          </SectionShell>

          <SectionShell id="projects" label="Projects">
            {projects.length === 0 ? (
              <p className="text-sm text-slate">More soon.</p>
            ) : (
              <motion.ul
                initial="hidden"
                whileInView="visible"
                viewport={revealViewport}
                variants={staggerContainer(70)}
                className="space-y-12"
              >
                {projects.map((project) => (
                  <motion.li key={project.name} variants={staggerItem}>
                    <h3 className="text-lg font-semibold">{project.name}</h3>
                    <p className="mt-1 text-sm">{project.description}</p>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </SectionShell>

          <SectionShell id="places" label="Places">
            {places.length === 0 ? (
              <p className="text-sm text-slate">More soon.</p>
            ) : (
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {places.map((place) => (
                  <li key={place.name} className="text-sm">
                    {place.name} — {place.year}
                  </li>
                ))}
              </ul>
            )}
          </SectionShell>
        </main>
      </div>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="mx-auto w-full max-w-275 border-t border-slate/20 px-6 py-16 lg:grid lg:grid-cols-[200px_1fr] lg:gap-16 lg:px-16"
      >
        <h2 id="contact-heading" className="font-mono text-sm text-slate">
          Contact
        </h2>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={revealVariants}
          className="mt-3 max-w-[68ch] lg:mt-0"
        >
          <p className="text-base">
            Open to full-stack and backend roles. Based in Bangalore. Notice period:{" "}
            {noticePeriod}.
          </p>
          <div className="mt-6 flex items-center gap-3 font-mono text-sm">
            <a href={`mailto:${email}`} className="text-instrument link-wipe">
              {email}
            </a>
            <CopyEmailButton email={email} />
          </div>
          <div className="mt-4 flex gap-6 font-mono text-sm">
            <Link href="/resume" className="text-instrument link-wipe">
              View résumé →
            </Link>
          </div>
          <div className="mt-6">
            <IstClock />
          </div>
        </motion.div>
      </section>

      <footer className="mx-auto w-full max-w-275 px-6 py-10 text-center font-mono text-xs text-slate lg:px-16">
        Sai Chaitanya Reddy Ganugapenta
      </footer>

      <HudReadout
        section={activeSection}
        journeyProgress={journeyProgress}
        activeJourneyStop={activeJourneyStop}
      />
    </>
  );
}
