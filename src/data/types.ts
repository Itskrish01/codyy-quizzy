export type Level = "easy" | "medium" | "hard";

export type Question = {
  /** Unique within its topic, e.g. "js-07" */
  id: string;
  prompt: string;
  /** Optional snippet shown under the prompt */
  code?: string;
  /** Always exactly four options */
  options: [string, string, string, string];
  /** Index of the correct option */
  answer: 0 | 1 | 2 | 3;
  /** One or two sentences on why the answer is right */
  explain: string;
  level: Level;
};
