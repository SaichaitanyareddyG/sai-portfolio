import {
  siAngular,
  siApacheecharts,
  siCesium,
  siDocker,
  siElectron,
  siJavascript,
  siJsonwebtokens,
  siMongodb,
  siNodedotjs,
  siPostgresql,
  siReact,
  siReactquery,
  siRedux,
  siRust,
  siSpringboot,
  siTestcafe,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

// Maps a stack-tag label (as used in src/content) to its simple-icons entry.
// Tags with no brand icon (e.g. Java — Simple Icons dropped it over trademark
// concerns — SQL, RBAC, CI/CD) are intentionally omitted; the chip just
// renders without an icon.
export const TECH_ICONS: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Rust: siRust,
  React: siReact,
  Angular: siAngular,
  Redux: siRedux,
  "React Query": siReactquery,
  Electron: siElectron,
  "Apache ECharts": siApacheecharts,
  "Cesium.js": siCesium,
  TestCafe: siTestcafe,
  "Spring Boot": siSpringboot,
  "Node.js": siNodedotjs,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Docker: siDocker,
  JWT: siJsonwebtokens,
};
