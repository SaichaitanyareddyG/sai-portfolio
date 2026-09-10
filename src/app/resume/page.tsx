import type { Metadata } from "next";
import Link from "next/link";
import {
  education,
  experience,
  resumeMeta,
  resumeProjects,
  summary,
  technicalSkills,
} from "@/content/resume";

export const metadata: Metadata = {
  title: "Résumé",
  alternates: { canonical: "/resume" },
  description: summary,
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-[var(--hairline)] py-10 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-10">
      <h2 className="eyebrow sm:pt-1">{title}</h2>
      <div className="mt-4 sm:mt-0">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ash">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-ash/50" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ResumePage() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-4xl px-5 pb-28 pt-28 sm:px-8">
      <Link href="/" className="text-sm text-ash link-wipe">
        ← Back
      </Link>

      <header className="mt-10 pb-10">
        <h1 className="display text-[clamp(2rem,6vw,4rem)]">{resumeMeta.name}</h1>
        <p className="mt-2 text-base text-accent">{resumeMeta.title}</p>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ash">
          <span>{resumeMeta.location}</span>
          <a href={`mailto:${resumeMeta.email}`} className="link-wipe">
            {resumeMeta.email}
          </a>
          <a
            href={`https://${resumeMeta.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link-wipe"
          >
            {resumeMeta.github}
          </a>
          <a
            href={`https://${resumeMeta.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link-wipe"
          >
            {resumeMeta.linkedin}
          </a>
        </div>

        <a
          href={resumeMeta.pdf}
          download
          className="mt-8 inline-block border border-accent/50 px-4 py-2 text-sm text-accent transition-colors hover:bg-accent hover:text-void"
        >
          Download PDF ↓
        </a>
      </header>

      <Section title="Summary">
        <p className="max-w-[70ch] text-sm leading-relaxed text-ash">{summary}</p>
      </Section>

      <Section title="Skills">
        <dl className="space-y-3">
          {technicalSkills.map((group) => (
            <div key={group.label} className="sm:grid sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="font-mono text-xs text-ash">{group.label}</dt>
              <dd className="text-sm leading-relaxed">{group.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Experience">
        <div className="space-y-10">
          {experience.map((role) => (
            <article key={`${role.org}-${role.dates}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg tracking-tight">{role.org}</h3>
                <p className="font-mono text-xs text-ash">{role.dates}</p>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="text-sm text-accent">{role.role}</p>
                <p className="font-mono text-xs text-ash">{role.location}</p>
              </div>
              <Bullets items={role.bullets} />
            </article>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <div className="space-y-10">
          {resumeProjects.map((project) => (
            <article key={project.name}>
              <h3 className="text-lg tracking-tight">{project.name}</h3>
              <p className="mt-1 font-mono text-xs text-ash">{project.stack}</p>
              <Bullets items={project.bullets} />
            </article>
          ))}
        </div>
      </Section>

      <Section title="Education">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="text-lg tracking-tight">{education.school}</h3>
          <p className="font-mono text-xs text-ash">{education.dates}</p>
        </div>
        <p className="mt-1 text-sm text-ash">{education.degree}</p>
      </Section>
    </main>
  );
}
