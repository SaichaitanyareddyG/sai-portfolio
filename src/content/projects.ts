export type Project = {
  name: string;
  description: string;
  stack: string[];
  url?: string;
  repo?: string;
};

// Deferred — build plan §2/§6: "leave the slot" until real projects are chosen.
export const projects: Project[] = [];
