import { fetchRepoIndex } from "@/lib/github";
import { openSource } from "@/content/open-source";
import { Reveal } from "@/components/motion/Reveal";
import { Tag } from "@/components/ui/Tag";
import { SITE } from "@/content/site";

function month(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}

export async function GithubRepos() {
  const { byName, discovered } = await fetchRepoIndex(openSource.map((p) => p.repo));

  // Curated entries only render once the repo is confirmed public and live.
  const projects = openSource
    .map((project) => ({ ...project, meta: byName.get(project.repo) }))
    .filter((project) => project.meta);

  if (projects.length === 0 && discovered.length === 0) return null;

  return (
    <section
      id="open-source"
      className="mx-auto w-full max-w-[110rem] scroll-mt-24 px-5 pb-24 sm:px-8 lg:px-14"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-[var(--hairline)] pt-12">
        <h2 className="eyebrow">Open source</h2>
        <a
          href={SITE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link-wipe text-sm text-ash hover:text-chalk"
        >
          All repositories ↗
        </a>
      </div>

      <ul className="mt-10 grid gap-px border border-[var(--hairline)] bg-[var(--hairline)] lg:grid-cols-2">
        {projects.map((project, i) => (
          <li key={project.repo} className="bg-void">
            <Reveal delay={(i % 2) * 0.06}>
              <article className="flex h-full flex-col p-7 transition-colors duration-500 hover:bg-surface/60 sm:p-9">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl tracking-tight sm:text-2xl">{project.title}</h3>
                  <span className="shrink-0 font-mono text-[0.6875rem] text-ash">
                    {month(project.meta!.pushedAt)}
                  </span>
                </div>

                <p className="mt-1 font-mono text-xs text-ash">{project.repo}</p>

                <p className="mt-4 max-w-[58ch] flex-1 text-sm leading-relaxed text-ash">
                  {project.blurb}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Tag key={tech} label={tech} />
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  {project.meta!.homepage && (
                    <a
                      href={project.meta!.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-wipe text-accent"
                    >
                      Live demo ↗
                    </a>
                  )}
                  <a
                    href={project.meta!.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-wipe text-ash hover:text-chalk"
                  >
                    Source ↗
                  </a>
                  {project.meta!.stars > 0 && (
                    <span className="font-mono text-[0.6875rem] text-ash">
                      ★ {project.meta!.stars}
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Anything tagged `portfolio` on GitHub that hasn't been written up yet
          still shows, so publishing a repo is enough to get it on the site. */}
      {discovered.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-3">
          {discovered.map((repo) => (
            <li key={repo.name}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                title={repo.description ?? undefined}
                className="flex items-center gap-2 border border-[var(--hairline)] px-3 py-1.5 font-mono text-xs text-ash transition-colors hover:border-accent/40 hover:text-chalk"
              >
                {repo.name}
                {repo.language && <span className="text-ash/60">{repo.language}</span>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
