"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { revealVariants, revealViewport, staggerContainer, staggerItem } from "@/lib/motion";
import type { JourneyStop } from "@/content/journey";
import type { SkillGroup } from "@/content/skills";
import type { Project } from "@/content/projects";
import type { Place } from "@/content/places";
import type { CaseStudySummary } from "@/content/case-studies";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { LayerChips } from "@/components/layer/LayerChips";
import { ArchitectureTraceWrapper } from "@/components/ArchitectureTraceWrapper";
import { BootSequence } from "@/components/os/BootSequence";
import { HeroTerminal } from "@/components/os/HeroTerminal";
import { TerminalPrompt } from "@/components/os/TerminalPrompt";
import { Panel } from "@/components/os/Panel";
import { GitLog } from "@/components/os/GitLog";
import { FileList } from "@/components/os/FileList";
import { ProcessTable } from "@/components/os/ProcessTable";
import { StatusBar } from "@/components/os/StatusBar";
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

const ABOUT = [
  "I build full-stack systems where data has to move fast and be correct.",
  "Right now I'm at Danaher, on HemoCue's healthcare data platform. Field health workers screen for anemia in villages and remote clinics, and their results have to come back to program managers as regional trends they can act on. That's Java and Spring Boot services, a React portal, and a lot of care about who is allowed to see whose patient data.",
  "Before that I spent three years at Boeing on aircraft telemetry — React and TypeScript over WebSockets, 3D mission visualisation in Cesium.js, and the unglamorous work of keeping a dashboard responsive when data arrives faster than a browser wants to render it.",
  "In my own time I contribute to Healthyr, an open-source health platform, where I built a voice agent that lets people book appointments and set medication reminders by speaking instead of tapping through screens.",
  "I'm strongest in Java and Spring Boot on the backend, React and TypeScript on the front, and PostgreSQL when queries stop being fast enough.",
];

export function HomeClient({
  journey,
  skills,
  projects,
  places,
  caseStudies,
  email,
  noticePeriod,
  github,
  linkedin,
  expStart,
}: {
  journey: JourneyStop[];
  skills: SkillGroup[];
  projects: Project[];
  places: Place[];
  caseStudies: CaseStudySummary[];
  email: string;
  noticePeriod: string;
  github: string;
  linkedin: string;
  expStart: string;
}) {
  const activeSection = useActiveSection(PAGE_SECTION_IDS);

  const bootLines = [
    { text: "SCRG-OS 2.6.0 — booting workstation" },
    { text: "mount /about", status: "ok" as const },
    { text: `load journey.db — ${journey.length} commits`, status: "ok" as const },
    { text: `link case-studies — ${caseStudies.length} entries`, status: "ok" as const },
    { text: `index skills — ${skills.reduce((n, g) => n + g.tags.length, 0)} items`, status: "ok" as const },
    { text: "start shell", status: "ok" as const },
    { text: "ready." },
  ];

  return (
    <>
      <BootSequence lines={bootLines} />

      <HeroTerminal
        name="Sai Chaitanya Reddy Ganugapenta"
        tagline="Full-stack engineer building real-time systems and the data under them. Java and Spring Boot on the backend, React and TypeScript on the front."
        location="Bangalore, IN"
        availability="available for full-stack & backend roles"
      >
        <TerminalPrompt
          email={email}
          github={github}
          linkedin={linkedin}
          expStart={expStart}
        />
      </HeroTerminal>

      <LayerChips />

      <main
        id="main-content"
        className="mx-auto w-full max-w-275 flex-1 space-y-14 px-4 pt-10 pb-20 sm:px-6 lg:px-16"
      >
        <Panel id="about" path="about" headingId="about-heading" meta="cat about.md">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={revealVariants}
            className="mt-3 max-w-[70ch] space-y-4 font-prose text-base leading-relaxed"
          >
            {ABOUT.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </motion.div>
        </Panel>

        <Panel
          id="journey"
          path="journey"
          headingId="journey-heading"
          meta={`git log --graph · ${journey.length} commits`}
        >
          <GitLog journey={journey} />
        </Panel>

        <Panel
          id="work"
          path="work"
          headingId="work-heading"
          meta={`ls -la · ${caseStudies.length} files`}
        >
          <FileList caseStudies={caseStudies} />
          <ArchitectureTraceWrapper />
        </Panel>

        <Panel
          id="skills"
          path="skills"
          headingId="skills-heading"
          meta={`top · ${skills.length} processes`}
        >
          <ProcessTable skills={skills} journey={journey} caseStudies={caseStudies} />
        </Panel>

        <Panel id="projects" path="projects" headingId="projects-heading" meta="ls">
          {projects.length === 0 ? (
            <p className="mt-3 font-mono text-sm text-slate">
              <span className="text-slate/60">$</span> ls ~/projects — empty. more soon.
            </p>
          ) : (
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={revealViewport}
              variants={staggerContainer(70)}
              className="mt-4 divide-y divide-slate/10"
            >
              {projects.map((project) => (
                <motion.li key={project.name} variants={staggerItem} className="py-3.5">
                  <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
                  <p className="mt-1 font-prose text-sm text-slate">{project.description}</p>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </Panel>

        <Panel id="places" path="places" headingId="places-heading" meta="ls">
          {places.length === 0 ? (
            <p className="mt-3 font-mono text-sm text-slate">
              <span className="text-slate/60">$</span> ls ~/places — empty. more soon.
            </p>
          ) : (
            <ul className="mt-4 grid grid-cols-2 gap-3 font-mono text-sm sm:grid-cols-3">
              {places.map((place) => (
                <li key={place.name}>
                  {place.name} <span className="text-slate">— {place.year}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel id="contact" path="contact" headingId="contact-heading" meta="cat contact.json">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={revealVariants}
            className="mt-3 max-w-[70ch]"
          >
            <p className="font-prose text-base leading-relaxed">
              Open to full-stack and backend roles. Based in Bangalore. Notice period:{" "}
              {noticePeriod}.
            </p>

            <dl className="mt-5 space-y-2 font-mono text-sm">
              <div className="flex flex-wrap items-center gap-x-3">
                <dt className="w-24 text-slate">email</dt>
                <dd className="flex items-center gap-3">
                  <a href={`mailto:${email}`} className="text-instrument link-wipe">
                    {email}
                  </a>
                  <CopyEmailButton email={email} />
                </dd>
              </div>
              <div className="flex flex-wrap items-center gap-x-3">
                <dt className="w-24 text-slate">github</dt>
                <dd>
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-instrument link-wipe"
                  >
                    {github.replace("https://", "")}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap items-center gap-x-3">
                <dt className="w-24 text-slate">linkedin</dt>
                <dd>
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-instrument link-wipe"
                  >
                    {linkedin.replace("https://", "")}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap items-center gap-x-3">
                <dt className="w-24 text-slate">resume</dt>
                <dd>
                  <Link href="/resume" className="text-instrument link-wipe">
                    /resume →
                  </Link>
                </dd>
              </div>
            </dl>
          </motion.div>
        </Panel>
      </main>

      <footer className="mx-auto w-full max-w-275 px-4 pb-16 text-center font-mono text-xs text-slate sm:px-6 lg:px-16">
        Sai Chaitanya Reddy Ganugapenta — built with Next.js. No trackers.
      </footer>

      <StatusBar section={activeSection || "portfolio"} expStart={expStart} />
    </>
  );
}
