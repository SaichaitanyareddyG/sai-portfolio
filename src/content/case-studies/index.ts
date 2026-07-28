export type CaseStudySummary = {
  slug: string;
  title: string;
  org: string;
  dates: string;
};

export const caseStudies: CaseStudySummary[] = [
  {
    slug: "boeing-telemetry",
    title: "Real-time aircraft telemetry",
    org: "Boeing India",
    dates: "Jan 2023 – Dec 2025",
  },
  {
    slug: "hemocue",
    title: "Anemia screening at population scale",
    org: "Danaher — HemoCue",
    dates: "Dec 2025 – Present",
  },
];
