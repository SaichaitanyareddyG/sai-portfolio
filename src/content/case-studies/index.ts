export type CaseStudySummary = {
  slug: string;
  title: string;
  org: string;
  dates: string;
  /** One line on what the system actually had to do. */
  summary: string;
  /** Headline number — the thing a reader should remember. */
  metric: string;
  metricLabel: string;
  stack: string[];
};

export const caseStudies: CaseStudySummary[] = [
  {
    slug: "boeing-telemetry",
    title: "Real-time aircraft telemetry",
    org: "Boeing India",
    dates: "Jan 2023 – Dec 2025",
    summary:
      "Keeping a dashboard responsive when telemetry arrives faster than a browser wants to render it — plus 3D mission visualisation over the same stream.",
    metric: "35%",
    metricLabel: "faster UI response under live load",
    stack: [
      "React",
      "TypeScript",
      "WebSockets",
      "Cesium.js",
      "Apache ECharts",
      "Electron",
      "Redux",
      "React Query",
      "Playwright",
      "TestCafe",
      "Docker",
      "CI/CD",
    ],
  },
  {
    slug: "hemocue",
    title: "Anemia screening at population scale",
    org: "Danaher — HemoCue",
    dates: "Dec 2025 – Present",
    summary:
      "Turning individual screenings taken by field health workers into regional trends program managers can act on — under strict rules about who may see whose patient data.",
    metric: "30%",
    metricLabel: "lower dashboard query latency",
    stack: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "React",
      "TypeScript",
      "AWS Cognito",
      "AWS Lambda",
      "CloudWatch",
      "RBAC",
    ],
  },
];
