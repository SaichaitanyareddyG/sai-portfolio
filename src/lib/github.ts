export type RepoMeta = {
  url: string;
  homepage: string | null;
  stars: number;
  pushedAt: string;
  language: string | null;
  topics: string[];
};

const USER = "SaichaitanyareddyG";

/**
 * Tag a repo with this topic on GitHub and it joins the site by itself — no
 * code change, no redeploy.
 */
export const PORTFOLIO_TOPIC = "portfolio";

type ApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  private: boolean;
};

export type DiscoveredRepo = RepoMeta & { name: string; description: string | null };

type RepoIndex = {
  byName: Map<string, RepoMeta>;
  /** Repos opted in via topic that aren't already curated. */
  discovered: DiscoveredRepo[];
};

/**
 * Public repos only — fetched unauthenticated, which is exactly the set a
 * visitor could see, so a private repo can never leak onto the page.
 * Revalidated hourly, so one request serves everyone and the 60/hour
 * unauthenticated limit never comes into play.
 */
export async function fetchRepoIndex(curatedNames: string[]): Promise<RepoIndex> {
  const empty: RepoIndex = { byName: new Map(), discovered: [] };

  try {
    const res = await fetch(
      `https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`,
      { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: 3600 } },
    );
    if (!res.ok) return empty;

    const repos = (await res.json()) as ApiRepo[];
    const curated = new Set(curatedNames);
    const byName = new Map<string, RepoMeta>();
    const discovered: DiscoveredRepo[] = [];

    for (const repo of repos) {
      if (repo.fork || repo.archived || repo.private) continue;

      const meta: RepoMeta = {
        url: repo.html_url,
        homepage: repo.homepage?.trim() ? repo.homepage : null,
        stars: repo.stargazers_count,
        pushedAt: repo.pushed_at,
        language: repo.language,
        topics: repo.topics ?? [],
      };
      byName.set(repo.name, meta);

      if (!curated.has(repo.name) && repo.topics?.includes(PORTFOLIO_TOPIC)) {
        discovered.push({ ...meta, name: repo.name, description: repo.description });
      }
    }

    discovered.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
    return { byName, discovered };
  } catch {
    // A portfolio must not fail to render because GitHub had a bad minute.
    return empty;
  }
}
