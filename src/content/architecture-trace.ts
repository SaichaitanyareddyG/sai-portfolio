// Canonical HemoCue request-path nodes — shared by the 2D SVG trace and the
// 3D scene. Each rendering mode supplies its own coordinates.
export type TraceNode = {
  id: string;
  label: string;
  layerId: string;
  blurb: string;
};

export const TRACE_NODES: TraceNode[] = [
  {
    id: "device",
    label: "Field device",
    layerId: "frontend",
    blurb: "Point-of-care hemoglobin reading, captured in the field.",
  },
  {
    id: "sync",
    label: "Sync endpoint",
    layerId: "backend",
    blurb: "Handles inconsistent connectivity from remote clinics — batches and retries.",
  },
  {
    id: "cognito",
    label: "Cognito",
    layerId: "infra",
    blurb: "Authenticates every request; the four-tier RBAC model starts here.",
  },
  {
    id: "api",
    label: "Spring Boot API",
    layerId: "backend",
    blurb: "REST APIs enforcing role-based access per tier.",
  },
  {
    id: "dashboard",
    label: "Dashboard",
    layerId: "frontend",
    blurb: "Program managers view regional anemia trends here.",
  },
  {
    id: "portal",
    label: "React portal",
    layerId: "frontend",
    blurb: "Filtered analytics, chart visualisations, PDF/Excel export.",
  },
  {
    id: "rest",
    label: "REST",
    layerId: "backend",
    blurb: "Same API surface, queried by the portal.",
  },
  {
    id: "db",
    label: "PostgreSQL (indexed)",
    layerId: "data",
    blurb: "Schema and indexing work cut dashboard query latency by 30%.",
  },
];

// Fractional distance of each node along the path (computed analytically
// from the 2D orthogonal geometry) — reused as the timing curve for the
// pulse's hue-shift in both rendering modes.
export const NODE_TIMES = [0, 0.0995, 0.19, 0.3077, 0.6878, 0.7873, 0.8778, 1.0];

export const TRACE_DESCRIPTION =
  "This is the actual HemoCue request path, not a generic diagram: a field device syncs a screening reading through a Cognito-authenticated endpoint to the Spring Boot API, which a program manager's React portal later queries over REST against an indexed PostgreSQL database. Timings shown are illustrative, not measured production figures.";
