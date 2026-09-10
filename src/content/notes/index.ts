export type NoteSummary = {
  slug: string;
  title: string;
  /** One line shown in listings and used as the meta description. */
  summary: string;
  /** ISO date — drives ordering and the published timestamp. */
  date: string;
  tags: string[];
};

/**
 * Add an entry here and create `<slug>.mdx` beside this file. Nothing else to
 * wire: the index page, the post route, the sitemap and the homepage teaser
 * all read from this list, and the teaser hides itself while it is empty.
 *
 * Files without an entry here stay unpublished, so drafts can live in the repo.
 */
export const notes: NoteSummary[] = [];
