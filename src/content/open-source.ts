/**
 * Curated write-ups for the repos worth a full card. GitHub's own descriptions
 * are one line, so the copy lives here; the component merges in live stars,
 * last-pushed date and the demo URL from the API.
 *
 * `stack` is taken from what each repo actually depends on, not from memory.
 * Anything tagged `portfolio` on GitHub but absent here still appears, as a
 * compact chip below the cards.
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
    repo: "safehaven-ai",
    title: "SafeHaven AI",
    blurb:
      "Patient-safety tooling: verify the medication in hand is the one prescribed, and turn discharge instructions into something the patient can read in their own language. Barcode scanning fails loudly rather than guessing, and every model-generated instruction is validated for completeness and fact preservation before a patient sees it.",
    stack: [
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "React",
      "TanStack Query",
      "shadcn/ui",
      "ZXing",
    ],
  },
  {
    repo: "rent-management-saas",
    title: "Rent management SaaS",
    blurb:
      "Multi-tenant platform covering property, tenant, rent, invoice and lease workflows, with UPI-based payment tracking. Spring Boot service behind a React portal — internationalised, with Google OAuth and Redux Toolkit for the client state.",
    stack: [
      "Spring Boot",
      "Java",
      "PostgreSQL",
      "React",
      "Redux Toolkit",
      "MUI",
      "i18next",
      "Formik",
    ],
  },
  {
    repo: "hr-policy-assistant",
    title: "HR policy assistant",
    blurb:
      "Answers questions against a company's own HR policy documents and keeps conversation memory across turns, so follow-ups resolve against what was already asked. Playwright covers the chat flows end to end.",
    stack: ["Next.js", "TypeScript", "Google Gemini", "Supabase", "Radix UI", "Playwright"],
  },
  {
    repo: "nexaquill",
    title: "NexaQuill",
    blurb:
      "AI note-taking split across a Next.js frontend and a FastAPI service, containerised together so the Python worker and the web app run as one stack in development.",
    stack: ["Next.js", "FastAPI", "Python", "NextAuth", "MUI", "Docker Compose"],
  },
  {
    repo: "pushparaj-farms",
    title: "Pushparaj Farms",
    blurb:
      "A production site and admin panel for a working sheep farm, bilingual from the first commit — English and Telugu share one code path under next-intl rather than forking. Photos are compressed in the browser before upload, because they get taken on a phone on a rural connection.",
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
      "Aircraft tracks on a 3D CesiumJS globe with the telemetry behind them charted alongside — a globe answers where, a time series answers what changed, and keeping the two in step is most of the work. The same pairing the Boeing work is built on.",
    stack: ["React", "CesiumJS", "Chart.js", "GeoJSON", "Axios"],
  },
];
