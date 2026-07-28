export type CaseStudySummary = {
  slug: string;
  title: string;
  org: string;
  dates: string;
  stack: string[];
};

export const caseStudies: CaseStudySummary[] = [
  {
    slug: "boeing-telemetry",
    title: "Real-time aircraft telemetry",
    org: "Boeing India",
    dates: "Jan 2023 – Dec 2025",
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
