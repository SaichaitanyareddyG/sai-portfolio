export type GitHubRepo = {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
  topics: string[];
};

const USER = "SaichaitanyareddyG";

/**
 * Tag a repo with this topic on GitHub and it appears on the site by itself —
 * no code change, no redeploy. Opt-in beats listing everything: nobody needs
 * to see a StackBlitz scratch file next to production work.
 */
export const PORTFOLIO_TOPIC = "portfolio";

/** Shown even without the topic, so the section is never empty. */
const ALWAYS_INCLUDE = new Set(["pushparaj-farms", "cesium-plane", "unravel-challenge-app"]);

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

/**
 * Public repos only — the API is called unauthenticated, which is also what a
 * visitor could see. Revalidates hourly, so one fetch serves every request and
 * the 60/hour unauthenticated limit is never a factor.
 */
export async function fetchPortfolioRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      },
    );
    if (!res.ok) return [];

    const repos = (await res.json()) as ApiRepo[];

    return repos
      .filter((repo) => !repo.fork && !repo.archived && !repo.private)
      .filter(
        (repo) => repo.topics?.includes(PORTFOLIO_TOPIC) || ALWAYS_INCLUDE.has(repo.name),
      )
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        homepage: repo.homepage?.trim() ? repo.homepage : null,
        language: repo.language,
        stars: repo.stargazers_count,
        pushedAt: repo.pushed_at,
        topics: repo.topics ?? [],
      }))
      .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
  } catch {
    // A portfolio must not fail to render because GitHub had a bad minute.
    return [];
  }
}
