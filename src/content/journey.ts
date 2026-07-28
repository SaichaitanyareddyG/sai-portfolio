export type JourneyStop = {
  id: string;
  org: string;
  role: string;
  location: string;
  dates: string;
  bullets: string[];
  stack: string[];
  relocation?: boolean;
  caseStudySlug?: string;
  /** 0–1, drives the waveform spine's deviation at this stop. Starting point, not a fact — tune to taste. */
  amplitude: number;
  /** Marks a break in the spine path (used for the Chennai relocation). */
  discontinuity?: boolean;
  /** Calendar year this stop concluded — drives the HUD's reduced-motion YEAR snap. Ignored when `current` is true. */
  endYear: number;
  /** Marks the ongoing role; the HUD uses today's real date here instead of endYear. */
  current?: boolean;
};

export const journey: JourneyStop[] = [
  {
    id: "school",
    org: "AP Model School, Khajipeta",
    role: "SSC, then Intermediate (MPC)",
    location: "Kadapa, Andhra Pradesh",
    dates: "2015 – 2018",
    bullets: [
      "SSC (Secondary School Certificate), 2015 – 2016.",
      "Intermediate, MPC (Maths, Physics, Chemistry), 2016 – 2018.",
    ],
    stack: [],
    amplitude: 0.15,
    endYear: 2018,
  },
  {
    id: "ksrm",
    org: "KSRM College of Engineering",
    role: "B.Tech, Computer Science Engineering",
    location: "Kadapa, Andhra Pradesh",
    dates: "2018 – 2022",
    bullets: [
      "Four years of computer science fundamentals — data structures, algorithms, databases, operating systems and networks.",
      "Started writing Java and web code outside coursework, which is what pointed me at full-stack work rather than anything else.",
      "Active member of the college's CODE Club. Built a static plant-nursery site (HTML/CSS/JS) early on, then a final-year Student Result Management System (SRMS) — a web app for the whole engineering college where admins publish results and students view and download their own.",
    ],
    stack: ["Java", "Data Structures", "SQL", "HTML/CSS/JS"],
    amplitude: 0.3,
    endYear: 2022,
  },
  {
    id: "wiley-mthree",
    org: "Wiley mthree",
    role: "Engineering Intern",
    location: "Remote",
    dates: "Jan – Mar 2022",
    bullets: [
      "An intensive full-stack engineering program: Java and Spring Boot, REST API design, SQL, and front-end fundamentals.",
      "Built Spring Boot REST API modules for healthcare and employee-management workflows as part of the program.",
      "Built small full-stack applications with Node.js and MongoDB to put the training to use.",
    ],
    stack: ["Java", "Spring Boot", "REST APIs", "Node.js", "MongoDB", "JavaScript"],
    amplitude: 0.35,
    endYear: 2022,
  },
  {
    id: "hexaware",
    org: "Hexaware Technologies",
    role: "Trainee → Associate Software Engineer",
    location: "Chennai",
    dates: "Mar – Nov 2022",
    bullets: [
      "Joined as a trainee, moved onto a delivery team after two months.",
      "Built Spring Boot microservices backed by PostgreSQL for enterprise automation workflows.",
      "Wrote reusable Angular and React UI modules, and analytics dashboards on Node.js and REST APIs surfacing operational and user-behaviour metrics.",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "Angular", "React", "Node.js", "Microservices"],
    relocation: true,
    amplitude: 0.5,
    discontinuity: true,
    endYear: 2022,
  },
  {
    id: "boeing",
    org: "Boeing India",
    role: "Software Engineer",
    location: "Bangalore",
    dates: "Jan 2023 – Dec 2025",
    bullets: [
      "Built real-time React and TypeScript modules over WebSockets for aircraft telemetry — improving UI responsiveness by 35%.",
      "Led the migration of legacy Electron desktop applications to a modern React and TypeScript web architecture, cutting load times by 40%.",
      "Worked on 3D geospatial and mission visualisation in Cesium.js, and complex data visualisation with Apache ECharts — shipped in production.",
      "Published internal reusable components — a logger, watch table and recorder — as versioned NPM packages, and built end-to-end suites in Playwright and TestCafe.",
    ],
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
    caseStudySlug: "boeing-telemetry",
    amplitude: 0.85,
    endYear: 2025,
  },
  {
    id: "danaher-hemocue",
    org: "Danaher — HemoCue",
    role: "Senior Software Engineer",
    location: "Bangalore",
    dates: "Dec 2025 – Present",
    bullets: [
      "Build a role-based healthcare data platform that turns anemia screening data from field health workers into regional trend dashboards for government and enterprise health programs.",
      "Java and Spring Boot REST APIs on PostgreSQL, secured with AWS Cognito, JWT and a four-tier RBAC model (HemoCue admin → customer admin → program manager → operator) that makes the platform multi-tenant.",
      "React and TypeScript portal — filtered analytics, chart visualisations, PDF and Excel export — and a 30% cut in dashboard query latency through schema and indexing work.",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "React", "TypeScript", "AWS Cognito", "AWS Lambda", "CloudWatch", "RBAC"],
    caseStudySlug: "hemocue",
    amplitude: 1.0,
    endYear: 2026, // ignored — `current: true` makes the HUD use the real live date instead
    current: true,
  },
];
