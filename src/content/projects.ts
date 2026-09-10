export type Project = {
  name: string;
  context: string;
  description: string;
  stack: string[];
  url?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    name: "Scout — real-time voice agent",
    context: "Healthyr · open source · 12+ months",
    description:
      "A conversational voice agent for an open-source consumer health platform. People book appointments, set medication reminders, order prescriptions and log health actions entirely by speaking — full parity with the click-based UI. Streaming speech-to-text and text-to-speech with LLM tool calling mapped onto the existing REST APIs, so the voice layer added no second source of truth.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "REST APIs", "Voice agents", "Web Speech API"],
  },
  {
    name: "Rent management SaaS",
    context: "Multi-tenant platform",
    description:
      "Property, tenant, rent, invoice and lease workflows for a cloud-native multi-tenant platform. GraphQL kept clients from over-fetching across tenants and lease records; Kafka moved rent reminders and payment updates off the request path. Infrastructure in Terraform, containers on Kubernetes.",
    stack: ["React", "Node.js", "GraphQL", "Apache Kafka", "Kubernetes", "Terraform"],
  },
  {
    name: "GBSS IoT telemetry",
    context: "Ground-system monitoring",
    description:
      "Raspberry Pi modules in Rust capturing ground-system telemetry and operational metrics, with secure MQTT device-to-cloud messaging through AWS IoT Core and dashboards showing live device status.",
    stack: ["Rust", "MQTT", "AWS IoT Core", "Raspberry Pi"],
  },
  {
    name: "Rapidx headless portal",
    context: "API-driven content architecture",
    description:
      "A modular headless portal on React and Strapi, with event-capture analytics pipelines feeding live insight dashboards in Apache ECharts.",
    stack: ["React", "Strapi", "Apache ECharts"],
  },
];
