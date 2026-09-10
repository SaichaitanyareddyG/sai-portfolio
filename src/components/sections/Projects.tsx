import type { Project } from "@/content/projects";
import { Reveal } from "@/components/motion/Reveal";
import { Tag } from "@/components/ui/Tag";

export function Projects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-[110rem] scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32 lg:px-14"
    >
      <div className="flex items-baseline justify-between gap-6">
        <h2 className="eyebrow">Things I&rsquo;ve built</h2>
        <p className="text-xs text-ash">{projects.length} projects</p>
      </div>

      <ul className="mt-12 grid gap-px border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-2">
        {projects.map((project, i) => (
          <li key={project.name} className="bg-void">
            <Reveal delay={(i % 2) * 0.08}>
              <article className="group flex h-full flex-col p-7 transition-colors duration-500 hover:bg-surface/70 sm:p-9">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs text-ash">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-right font-mono text-xs text-ash">{project.context}</span>
                </div>

                <h3 className="display mt-6 text-[clamp(1.4rem,2.6vw,2.1rem)]">{project.name}</h3>
                <p className="mt-4 max-w-[54ch] flex-1 text-sm leading-relaxed text-ash">
                  {project.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <Tag key={tag} label={tag} />
                  ))}
                </ul>

                {(project.url || project.repo) && (
                  <div className="mt-6 flex gap-5 text-sm">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-wipe"
                      >
                        Visit →
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-wipe text-ash hover:text-chalk"
                      >
                        Source →
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
