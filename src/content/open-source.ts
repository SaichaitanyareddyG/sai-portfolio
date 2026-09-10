/**
 * Curated write-ups for the public repos worth showing. GitHub's own
 * descriptions are thin or absent and most READMEs are still create-next-app
 * boilerplate, so the copy lives here; the component merges in live stars and
 * last-pushed date from the API.
 *
 * `stack` is taken from what the repo actually depends on, not from memory.
 */
export type OpenSourceProject = {
  /** Must match the GitHub repo name — used to join against the API. */
  repo: string;
  title: string;
  blurb: string;
  stack: string[];
};

export const openSource: OpenSourceProject[] = [
  {
    repo: "pushparaj-farms",
    title: "Pushparaj Farms",
    blurb:
      "A production site for a working sheep farm, built multilingual from the start — next-intl for locale routing, Supabase for data and auth, and client-side image compression so photos uploaded over rural connections still make it to storage.",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "next-intl",
      "Radix UI",
      "shadcn/ui",
      "Tailwind CSS",
    ],
  },
  {
    repo: "cesium-plane",
    title: "Flight path visualiser",
    blurb:
      "Aircraft tracks rendered on a 3D globe in CesiumJS, with telemetry plotted alongside in Chart.js — the same pairing of geospatial view and time-series chart that the Boeing work is built on.",
    stack: ["React", "CesiumJS", "Chart.js", "Axios"],
  },
  {
    repo: "cesium-weather-app",
    title: "Weather on a globe",
    blurb:
      "Live weather pulled from an API and placed geographically on a CesiumJS globe rather than in a list, with conditions charted over time.",
    stack: ["React", "CesiumJS", "Chart.js", "Axios"],
  },
  {
    repo: "unravel-challenge-app",
    title: "Infinite room listing",
    blurb:
      "A responsive listing page that pages in results on scroll instead of paginating — built as a timed challenge, with React Testing Library coverage over the loading and empty states.",
    stack: ["React", "React Testing Library", "CSS"],
  },
];
