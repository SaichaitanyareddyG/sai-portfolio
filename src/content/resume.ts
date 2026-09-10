/**
 * Mirrors the ATS résumé PDF in /public. Keep the two in sync — this is the
 * web rendering of the same document, not a separate story.
 */

export type ResumeRole = {
  org: string;
  role: string;
  dates: string;
  location: string;
  bullets: string[];
};

export type ResumeProject = {
  name: string;
  stack: string;
  bullets: string[];
};

export const resumeMeta = {
  name: "Sai Chaitanya Reddy Ganugapenta",
  title: "Full Stack Engineer",
  location: "Bangalore, India",
  phone: "+91-7013949854",
  email: "sai29chaitu@gmail.com",
  linkedin: "linkedin.com/in/saichaitanyareddyg",
  github: "github.com/SaichaitanyareddyG",
  pdf: "/sai-chaitanya-reddy-ganugapenta-resume.pdf",
};

export const summary =
  "Full Stack Engineer with 4+ years of experience building scalable web applications, microservices, and REST APIs using Java, Spring Boot, React, TypeScript, PostgreSQL, and AWS. Experience spans healthcare data platforms, real-time telemetry dashboards, role-based enterprise systems, and LLM-powered conversational and real-time voice agent features. Track record of optimizing database and rendering performance, designing secure role-based access architectures, and delivering production systems in Agile teams.";

export const technicalSkills: { label: string; items: string }[] = [
  { label: "Languages", items: "Java 21, TypeScript, JavaScript (ES6+), SQL, Rust" },
  {
    label: "Frontend",
    items:
      "React, React Hooks, Redux Toolkit, React Router, React Query, Next.js, MUI, Recharts, Apache ECharts, HTML5, CSS3, Responsive Web Design, Vite",
  },
  {
    label: "Backend",
    items:
      "Spring Boot, Spring Security, Spring Data JPA, Hibernate, Node.js, Express.js, REST APIs, GraphQL, WebSockets, Microservices, Event-Driven Architecture, Apache Kafka, Swagger/OpenAPI, Maven",
  },
  {
    label: "Databases",
    items:
      "PostgreSQL, MySQL, MongoDB, Redis, SQL & NoSQL, Schema Design, Indexing, Query Optimization",
  },
  {
    label: "Cloud & DevOps",
    items:
      "AWS (EC2, S3, RDS, Lambda, Cognito, CloudWatch, IoT Core), Serverless, Docker, Kubernetes, Terraform, GitHub Actions, CI/CD, Git, Linux, Vercel",
  },
  {
    label: "Security",
    items:
      "AWS Cognito, JWT, OAuth 2.0, Role-Based Access Control (RBAC), Authentication & Authorization",
  },
  {
    label: "AI & Integrations",
    items:
      "LLM Integration, Tool/Function Calling, Conversational AI, Real-Time Voice Agents, Speech-to-Text, Text-to-Speech, Vercel AI SDK, Third-Party API Integration, Webhooks",
  },
  {
    label: "Testing",
    items: "JUnit, Jest, Playwright, Unit Testing, Integration Testing, End-to-End Testing",
  },
  {
    label: "Practices",
    items:
      "System Design, Object-Oriented Programming, Design Patterns, Code Review, Technical Documentation, SOLID, Agile, Scrum, SDLC, Jira",
  },
];

export const experience: ResumeRole[] = [
  {
    org: "Danaher Corporation (HemoCue)",
    role: "Senior Software Engineer",
    dates: "Dec 2025 – Present",
    location: "Bangalore, India",
    bullets: [
      "Built a role-based healthcare data management platform that collects, processes, and visualizes anemia screening data submitted by field health workers across government and enterprise health programs.",
      "Developed REST APIs in Java and Spring Boot with Spring Data JPA and PostgreSQL to manage users, subscriptions, healthcare programs, data-transfer endpoints, audit logs, and test-result workflows; documented endpoints with Swagger/OpenAPI.",
      "Secured the platform with AWS Cognito, OAuth 2.0, and JWT-based authentication backed by Spring Security, enforcing Role-Based Access Control (RBAC) and tenant-level authorization across admin, program manager, and operator roles handling sensitive patient data.",
      "Built serverless AWS Lambda functions for scheduled report generation and asynchronous data-sync jobs, and instrumented services with CloudWatch logs, metrics, and alarms to monitor production health.",
      "Implemented multi-tier admin workflows enabling HemoCue admins to provision customer admins and subscription plans, and customer admins to manage program managers, operators, and program-specific cloud or on-premise endpoints.",
      "Delivered React dashboards using Redux Toolkit, React Router, MUI, and Recharts for filtered analytics, tabular reports, and program statistics, with PDF and Excel export for regional disease-trend analysis.",
      "Optimized PostgreSQL schemas and indexing strategies, reducing dashboard query latency by 30%.",
      "Integrated automated JUnit and Playwright test suites into CI pipelines to protect production releases.",
    ],
  },
  {
    org: "Boeing India Pvt. Ltd.",
    role: "Software Engineer",
    dates: "Jan 2023 – Dec 2025",
    location: "Bangalore, India",
    bullets: [
      "Engineered real-time React and TypeScript modules backed by WebSockets for aircraft telemetry systems, improving UI responsiveness by 35%.",
      "Built 3D mission visualization views in Cesium.js covering flight paths, terrain overlays, and simulation playback; frame-level profiling and render optimizations cut CPU usage by 20%.",
      "Migrated legacy Electron desktop applications to a modern React architecture, reducing application load times by 40%.",
      "Developed telemetry monitoring dashboards on AWS IoT Core and MQTT, reducing event-stream latency by 30%.",
      "Published an internal reusable React component library as versioned NPM packages with GitHub Actions CI, reducing duplicate UI development by 30% and improving regression stability by 25%.",
    ],
  },
  {
    org: "Hexaware Technologies",
    role: "Trainee → Associate Software Engineer",
    dates: "Mar 2022 – Nov 2022",
    location: "Chennai, India",
    bullets: [
      "Developed Spring Boot microservices with PostgreSQL supporting enterprise automation workflows.",
      "Built reusable Angular and React UI modules that improved maintainability and feature delivery speed.",
      "Created analytics dashboards using Node.js and REST APIs to surface operational and user-behavior metrics.",
    ],
  },
  {
    org: "Wiley mthree",
    role: "Engineering Intern",
    dates: "Jan 2022 – Mar 2022",
    location: "Remote",
    bullets: [
      "Completed an intensive full-stack engineering program covering Java, Spring Boot, REST APIs, and front-end fundamentals.",
      "Built small full-stack applications applying Java, Node.js, MongoDB, and JavaScript alongside structured technical training.",
    ],
  },
];

export const resumeProjects: ResumeProject[] = [
  {
    name: "Healthyr — Open-Source Consumer Health Platform",
    stack: "Next.js, Node.js, TypeScript, PostgreSQL, AWS, Real-Time Voice AI",
    bullets: [
      "Sustained contributor over 12+ months to Healthyr, an open-source consumer health platform, working within an established codebase, contribution guidelines, and maintainer pull-request review process.",
      "Built Scout, a real-time conversational voice agent enabling users to complete platform operations entirely through natural speech — booking appointments, setting medication reminders, ordering prescriptions, and logging health actions — with full feature parity to the click-based UI.",
      "Implemented the voice pipeline using streaming speech-to-text, text-to-speech, and LLM tool/function calling to map spoken user intents onto existing backend REST APIs.",
      "Integrated multiple third-party healthcare and commerce APIs to power medication reminders, teleconsultations, appointment scheduling, prescription purchasing, and health-action tracking within a unified user timeline.",
      "Designed PostgreSQL schemas, database migrations, and secure REST APIs with authentication and authorization workflows for sensitive personal health data.",
    ],
  },
  {
    name: "Rent Management SaaS Platform",
    stack: "React, Node.js, GraphQL, Apache Kafka, Kubernetes, Terraform, Vercel AI SDK",
    bullets: [
      "Architected a cloud-native multi-tenant SaaS platform covering property, tenant, rent, invoice, and lease management workflows.",
      "Designed GraphQL APIs for flexible querying across tenants, properties, payments, and lease records, reducing client over-fetching.",
      "Implemented Kafka-based asynchronous event processing for rent reminders, payment updates, and notifications; provisioned infrastructure with Terraform and deployed containerized services on Kubernetes.",
      "Integrated the Vercel AI SDK to deliver AI-powered lease summarization and automated tenant query handling.",
    ],
  },
  {
    name: "GBSS IoT Telemetry Platform",
    stack: "Rust, Raspberry Pi, MQTT, AWS IoT Core",
    bullets: [
      "Developed Raspberry Pi modules in Rust to capture ground-system telemetry and operational metrics.",
      "Implemented secure MQTT device-to-cloud messaging via AWS IoT Core and built dashboards visualizing live device status.",
    ],
  },
  {
    name: "Rapidx Headless Portal",
    stack: "React, Strapi, Apache ECharts",
    bullets: [
      "Built a modular headless portal on React and Strapi with an API-driven content architecture.",
      "Implemented event-capture analytics pipelines and live insight dashboards using Apache ECharts.",
    ],
  },
];

export const education = {
  school: "KSRM College of Engineering",
  degree: "Bachelor of Technology in Computer Science Engineering",
  dates: "2018 – 2022",
  location: "India",
};
