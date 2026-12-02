import type { Question } from "../data/types";
import { TOPICS, topicById, type Topic } from "../data/topics";

/** A question as it's played: options shuffled, and which topic it came from */
export type Round = {
  key: string;
  topic: Topic;
  question: Question;
  /** Original option indices, in display order */
  order: number[];
};

/** What happened on one round. `picked` is an original option index, or null on time-out. */
export type Result = {
  round: Round;
  picked: number | null;
  correct: boolean;
  ms: number;
};

export const MIX_ID = "mix";

export function shuffle<T>(items: readonly T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const LEVEL_ORDER = { easy: 0, medium: 1, hard: 2 } as const;

/**
 * Picks `count` random questions from a topic (or every topic for "mix"),
 * then plays them roughly easy to hard so a quiz warms up before it bites.
 */
export function buildRounds(topicId: string, count: number, only?: string[]): Round[] {
  const pool =
    topicId === MIX_ID
      ? TOPICS.flatMap((topic) => topic.questions.map((question) => ({ topic, question })))
      : (() => {
          const topic = topicById(topicId);
          return topic ? topic.questions.map((question) => ({ topic, question })) : [];
        })();

  const picked = only
    ? pool.filter((p) => only.includes(`${p.topic.id}:${p.question.id}`))
    : shuffle(pool).slice(0, count);

  return picked
    .sort((a, b) => LEVEL_ORDER[a.question.level] - LEVEL_ORDER[b.question.level])
    .map(({ topic, question }) => ({
      key: `${topic.id}:${question.id}`,
      topic,
      question,
      order: shuffle([0, 1, 2, 3]),
    }));
}

/* ---------- settings and best scores, kept in localStorage ---------- */

export type Settings = { count: number; seconds: number };
export const COUNTS = [5, 10, 15];
/** 0 means no timer */
export const TIMERS = [0, 30, 15];
const DEFAULT_SETTINGS: Settings = { count: 10, seconds: 30 };

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
};

export const loadSettings = () => read<Settings>("cq:settings", DEFAULT_SETTINGS);
export const saveSettings = (s: Settings) => localStorage.setItem("cq:settings", JSON.stringify(s));

/** Best accuracy per topic, 0 to 100 */
export type Bests = Record<string, number>;
export const loadBests = () => read<Bests>("cq:bests", {});

/** Saves the score if it beats the old one. Returns true for a new best. */
export function recordBest(topicId: string, percent: number): boolean {
  const bests = loadBests();
  const isNew = bests[topicId] === undefined || percent > bests[topicId];
  if (isNew) localStorage.setItem("cq:bests", JSON.stringify({ ...bests, [topicId]: percent }));
  return isNew;
}
