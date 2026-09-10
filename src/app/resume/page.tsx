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
  title: "Résumé — Sai Chaitanya Reddy Ganugapenta",
  description:
    "Full Stack Engineer with 4+ years building scalable web applications, microservices and REST APIs with Java, Spring Boot, React, TypeScript, PostgreSQL and AWS.",
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-12 border-b border-slate/25 pb-2 font-mono text-xs uppercase tracking-[0.16em] text-phosphor">
      {children}
    </h2>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5 font-prose text-sm leading-relaxed">
      {items.map((b, i) => (
        <li key={i} className="flex gap-2">
          <span aria-hidden="true" className="mt-0.5 shrink-0 font-mono text-slate">
            –
          </span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ResumePage() {
  return (
    <article id="main-content" className="mx-auto max-w-3xl px-4 pt-20 pb-24 sm:px-6">
      <Link href="/#contact" className="font-mono text-sm text-slate hover:text-instrument">
        ← cd ~/
      </Link>

      <header className="mt-8 border-b border-slate/25 pb-6">
        <p className="font-mono text-sm">
          <span className="text-phosphor">$</span>{" "}
          <span className="text-slate">cat</span> resume.md
        </p>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {resumeMeta.name}
        </h1>
        <p className="mt-1 font-mono text-sm text-instrument">{resumeMeta.title}</p>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-slate">
          <span>{resumeMeta.location}</span>
          <span>{resumeMeta.phone}</span>
          <a href={`mailto:${resumeMeta.email}`} className="text-instrument link-wipe">
            {resumeMeta.email}
          </a>
          <a
            href={`https://${resumeMeta.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-instrument link-wipe"
          >
            {resumeMeta.linkedin}
          </a>
          <a
            href={`https://${resumeMeta.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-instrument link-wipe"
          >
            {resumeMeta.github}
          </a>
        </div>

        <a
          href={resumeMeta.pdf}
          download
          className="mt-5 inline-block border border-phosphor/40 bg-phosphor/10 px-3 py-1.5 font-mono text-xs text-phosphor transition-colors hover:bg-phosphor/20 motion-reduce:transition-none"
        >
          ↓ download PDF
        </a>
      </header>

      <SectionHeading>professional summary</SectionHeading>
      <p className="mt-3 font-prose text-sm leading-relaxed">{summary}</p>

      <SectionHeading>technical skills</SectionHeading>
      <dl className="mt-3 space-y-2.5">
        {technicalSkills.map((group) => (
          <div key={group.label} className="sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
            <dt className="font-mono text-xs text-slate sm:text-right">{group.label}</dt>
            <dd className="font-prose text-sm leading-relaxed">{group.items}</dd>
          </div>
        ))}
      </dl>

      <SectionHeading>professional experience</SectionHeading>
      <div className="mt-4 space-y-8">
        {experience.map((role) => (
          <section key={`${role.org}-${role.dates}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-base font-semibold tracking-tight">{role.org}</h3>
              <p className="font-mono text-xs text-slate">{role.dates}</p>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <p className="font-mono text-sm text-instrument">{role.role}</p>
              <p className="font-mono text-xs text-slate">{role.location}</p>
            </div>
            <Bullets items={role.bullets} />
          </section>
        ))}
      </div>

      <SectionHeading>projects</SectionHeading>
      <div className="mt-4 space-y-8">
        {resumeProjects.map((project) => (
          <section key={project.name}>
            <h3 className="text-base font-semibold tracking-tight">{project.name}</h3>
            <p className="mt-0.5 font-mono text-xs text-slate">{project.stack}</p>
            <Bullets items={project.bullets} />
          </section>
        ))}
      </div>

      <SectionHeading>education</SectionHeading>
      <section className="mt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 className="text-base font-semibold tracking-tight">{education.school}</h3>
          <p className="font-mono text-xs text-slate">{education.dates}</p>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <p className="font-prose text-sm">{education.degree}</p>
          <p className="font-mono text-xs text-slate">{education.location}</p>
        </div>
      </section>
    </article>
  );
}
