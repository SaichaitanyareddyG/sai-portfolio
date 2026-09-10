# Notes

## Publishing a post

1. Copy `_template.mdx` to `<slug>.mdx` in this folder.
2. Add an entry to the `notes` array in `index.ts`.

That's the whole pipeline. The `/notes` index, the post route, the sitemap,
the JSON-LD and the homepage teaser all read from that array — and every one
of them hides itself while the array is empty, so nothing looks unfinished
before the first post ships.

A file without an entry in `index.ts` stays unpublished, so drafts are safe to
commit.

## Topics worth writing about

Drawn from work already described on the site — these are the ones where you
have first-hand detail nobody else can write:

- **Keeping a dashboard responsive when data arrives faster than the browser
  can render it.** The Boeing telemetry problem. Batching, coalescing frames,
  why the naive `setState`-per-message approach collapses.
- **What a four-tier RBAC model actually costs.** HemoCue: admin → customer
  admin → program manager → operator, and enforcing it at the query layer
  rather than the handler.
- **The 30% query-latency cut.** Which index, how you found it, what the plan
  looked like before and after. One `explain analyze` beats a paragraph.
- **Migrating Electron to web without losing the desktop affordances.** The
  40% load-time win, and what got worse.
- **Giving a voice agent parity with a click UI.** Scout: mapping spoken
  intent onto REST endpoints that were never designed for it.

Lead with the number, show the measurement, and be honest about the tradeoff
you accepted. That reads as senior; a clean win with no cost does not.
