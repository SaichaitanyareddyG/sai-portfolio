export type SkillGroup = {
  id: string;
  label: string;
  tags: string[];
};

export const skills: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    tags: ["Java", "TypeScript", "JavaScript", "SQL", "Rust"],
  },
  {
    id: "frontend",
    label: "Frontend",
    tags: [
      "React",
      "Angular",
      "Redux",
      "React Query",
      "Electron",
      "Apache ECharts",
      "Cesium.js",
      "Playwright",
      "TestCafe",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    tags: ["Spring Boot", "REST APIs", "Node.js", "Microservices", "WebSockets"],
  },
  {
    id: "data",
    label: "Data",
    tags: ["PostgreSQL", "MongoDB"],
  },
  {
    id: "cloud",
    label: "Cloud & infra",
    tags: ["AWS Lambda", "AWS Cognito", "CloudWatch", "Docker", "CI/CD"],
  },
  {
    id: "security",
    label: "Security & access",
    tags: ["RBAC", "JWT", "AWS Cognito"],
  },
  {
    id: "ai",
    label: "Voice / AI",
    tags: ["Web Speech API", "Voice agents"],
  },
];
