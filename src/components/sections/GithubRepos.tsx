import { fetchPortfolioRepos } from "@/lib/github";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/content/site";

function relativeMonth(iso: string) {
  const then = new Date(iso);
  return then.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}

export async function GithubRepos() {
  const repos = await fetchPortfolioRepos();
  if (repos.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-[110rem] px-5 pb-24 sm:px-8 lg:px-14">
      <Reveal>
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-[var(--hairline)] pt-10">
          <h2 className="eyebrow">Live from GitHub</h2>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-wipe text-sm text-ash hover:text-chalk"
          >
            All repositories ↗
          </a>
        </div>

        <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <li
              key={repo.name}
              className="group border border-[var(--hairline)] p-5 transition-colors duration-500 hover:border-accent/40"
            >
              <div className="flex items-baseline justify-between gap-3">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-chalk transition-colors group-hover:text-accent"
                >
                  {repo.name}
                </a>
                <span className="shrink-0 font-mono text-[0.6875rem] text-ash">
                  {relativeMonth(repo.pushedAt)}
                </span>
              </div>

              {repo.description && (
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ash">
                  {repo.description}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.6875rem] text-ash">
                {repo.language && (
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {repo.language}
                  </span>
                )}
                {repo.stars > 0 && <span>★ {repo.stars}</span>}
                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-wipe text-accent"
                  >
                    Live demo ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
