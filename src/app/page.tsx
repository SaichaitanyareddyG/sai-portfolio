import Link from "next/link";
import { journey } from "@/content/journey";
import { skills } from "@/content/skills";
import { projects } from "@/content/projects";
import { places } from "@/content/places";
import { caseStudies } from "@/content/case-studies";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { IstClock } from "@/components/IstClock";

const EMAIL = "sai29chaitu@gmail.com";
const NOTICE_PERIOD = "60 days";

export default function Home() {
  return (
    <>
      <header className="mx-auto w-full max-w-3xl px-6 pt-24 pb-16">
        <p className="font-mono text-sm text-signal">Available for full-stack &amp; backend roles</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Sai Chaitanya Reddy Ganugapenta
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate">
          Full-stack engineer building real-time systems and the data under them.
          Based in Bangalore.
        </p>
        <nav className="mt-8 flex gap-6 font-mono text-sm">
          <Link href="#work" className="text-instrument hover:underline">
            Selected work
          </Link>
          <Link href="#contact" className="text-instrument hover:underline">
            Contact
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6">
        <section id="about" aria-labelledby="about-heading" className="border-t border-slate/20 py-16">
          <h2 id="about-heading" className="font-mono text-sm text-slate">
            About
          </h2>
          <div className="mt-4 max-w-2xl space-y-4 text-base leading-relaxed">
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
          </div>
        </section>

        <section id="journey" aria-labelledby="journey-heading" className="border-t border-slate/20 py-16">
          <h2 id="journey-heading" className="font-mono text-sm text-slate">
            Journey
          </h2>
          <ol className="mt-6 space-y-10">
            {journey.map((stop) => (
              <li key={stop.id} className="border-l-2 border-slate/30 pl-6">
                {stop.relocation && (
                  <p className="mb-1 font-mono text-xs text-signal">↳ relocation</p>
                )}
                <p className="font-mono text-xs text-slate">{stop.dates}</p>
                <h3 className="mt-1 text-lg font-semibold">{stop.org}</h3>
                <p className="text-sm text-slate">
                  {stop.role} · {stop.location}
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed">
                  {stop.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
                {stop.stack.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {stop.stack.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-slate/30 px-2.5 py-0.5 font-mono text-xs text-slate"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
                {stop.caseStudySlug && (
                  <Link
                    href={`/work/${stop.caseStudySlug}`}
                    className="mt-3 inline-block font-mono text-sm text-instrument hover:underline"
                  >
                    Read the case study →
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section id="work" aria-labelledby="work-heading" className="border-t border-slate/20 py-16">
          <h2 id="work-heading" className="font-mono text-sm text-slate">
            Selected work
          </h2>
          <ul className="mt-6 space-y-6">
            {caseStudies.map((cs) => (
              <li key={cs.slug}>
                <Link href={`/work/${cs.slug}`} className="group block">
                  <h3 className="text-lg font-semibold group-hover:text-instrument">
                    {cs.title}
                  </h3>
                  <p className="font-mono text-xs text-slate">
                    {cs.org} · {cs.dates}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" aria-labelledby="skills-heading" className="border-t border-slate/20 py-16">
          <h2 id="skills-heading" className="font-mono text-sm text-slate">
            Skills
          </h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.id}>
                <h3 className="text-sm font-semibold">{group.label}</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-slate/30 px-2.5 py-0.5 font-mono text-xs text-slate"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-heading" className="border-t border-slate/20 py-16">
          <h2 id="projects-heading" className="font-mono text-sm text-slate">
            Projects
          </h2>
          {projects.length === 0 ? (
            <p className="mt-4 text-sm text-slate">More soon.</p>
          ) : (
            <ul className="mt-6 space-y-6">
              {projects.map((project) => (
                <li key={project.name}>
                  <h3 className="text-lg font-semibold">{project.name}</h3>
                  <p className="mt-1 text-sm">{project.description}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section id="places" aria-labelledby="places-heading" className="border-t border-slate/20 py-16">
          <h2 id="places-heading" className="font-mono text-sm text-slate">
            Places
          </h2>
          {places.length === 0 ? (
            <p className="mt-4 text-sm text-slate">More soon.</p>
          ) : (
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {places.map((place) => (
                <li key={place.name} className="text-sm">
                  {place.name} — {place.year}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="border-t border-slate/20 py-16">
          <h2 id="contact-heading" className="font-mono text-sm text-slate">
            Contact
          </h2>
          <p className="mt-4 max-w-xl text-base">
            Open to full-stack and backend roles. Based in Bangalore. Notice period:{" "}
            {NOTICE_PERIOD}.
          </p>
          <div className="mt-6 flex items-center gap-3 font-mono text-sm">
            <a href={`mailto:${EMAIL}`} className="text-instrument hover:underline">
              {EMAIL}
            </a>
            <CopyEmailButton email={EMAIL} />
          </div>
          <div className="mt-4 flex gap-6 font-mono text-sm">
            <Link href="/resume" className="text-instrument hover:underline">
              View résumé →
            </Link>
          </div>
          <div className="mt-6">
            <IstClock />
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-3xl px-6 py-10 text-center font-mono text-xs text-slate">
        Sai Chaitanya Reddy Ganugapenta
      </footer>
    </>
  );
}
