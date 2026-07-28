export type Layer = {
  id: string;
  label: string;
  // Tags matched against journey stops' and case studies' `stack` arrays.
  // Adapted from the spec's illustrative table to the tags that actually
  // exist in content/journey.ts, skills.ts and case-studies/index.ts.
  tags: string[];
};

export const layers: Layer[] = [
  {
    id: "frontend",
    label: "Frontend",
    tags: [
      "React",
      "TypeScript",
      "JavaScript",
      "Redux",
      "React Query",
      "Angular",
      "Apache ECharts",
      "Cesium.js",
      "Electron",
      "HTML/CSS/JS",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    tags: ["Java", "Spring Boot", "Node.js", "REST APIs", "Microservices"],
  },
  {
    id: "data",
    label: "Data",
    tags: ["PostgreSQL", "MongoDB", "SQL"],
  },
  {
    id: "infra",
    label: "Infra",
    tags: ["AWS Cognito", "AWS Lambda", "CloudWatch", "Docker", "CI/CD", "RBAC", "JWT"],
  },
  {
    id: "realtime",
    label: "Real-time",
    tags: ["WebSockets"],
  },
];
