export type QAPair = {
  question: string;
  alternates: string[];
  answer: string;
};

// Deferred — only needed if the voice Q&A feature (build plan §8, v3) gets built.
export const qa: QAPair[] = [];
