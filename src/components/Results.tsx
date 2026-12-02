import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { animate, motion } from "framer-motion";
import Lottie from "lottie-react";
import clapAnim from "../assets/clap_anim.json";
import type { Topic } from "../data/topics";
import { loadBests, recordBest, type Result } from "../lib/quiz";
import TopicLogo from "./TopicLogo";
import Code from "./Code";
import Rich from "./Rich";
import { Check, Clock, Cross, Flame, HomeIcon, Retry, Target } from "./Icons";
import { cn } from "../lib/utils";

type Props = {
  topicId: string;
  title: string;
  topic?: Topic;
  results: Result[];
  /** A "practise mistakes" run, which doesn't count toward best scores */
  practice: boolean;
  onRetry: () => void;
  onPractice: (keys: string[]) => void;
};

const verdictFor = (pct: number) =>
  pct === 100
    ? { head: "Flawless.", sub: "Not a single miss. Try a harder topic, or turn the timer down to 15s." }
    : pct >= 80
      ? { head: "Sharp.", sub: "You clearly use this every day. The misses below are worth a quick look." }
      : pct >= 50
        ? { head: "Solid, with gaps.", sub: "Read the explanations below, then practise just the ones you missed." }
        : { head: "Good place to start.", sub: "Every question below has a short explanation. Go through them, then try again." };

/** The big score ring, which fills and counts up */
const ScoreRing = ({ pct }: { pct: number }) => {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const c = animate(0, pct, { duration: 1.2, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setShown(Math.round(v)) });
    return () => c.stop();
  }, [pct]);
  const r = 54;
  const circ = 2 * Math.PI * r;
  const color = pct >= 80 ? "#22c55e" : pct >= 50 ? "#ffb703" : "#ef4444";
  return (
    <div className="relative size-44 sm:size-52">
      <svg viewBox="0 0 128 128" className="size-full -rotate-90">
        <circle cx="64" cy="64" r={r} fill="#fff" stroke="#083344" strokeWidth="14" />
        <circle cx="64" cy="64" r={r} fill="none" stroke="#e2f7f4" strokeWidth="9" />
        <motion.circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ * (1 - pct / 100) }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="text-5xl font-extrabold tabular-nums sm:text-6xl">
          {shown}
          <span className="text-2xl">%</span>
        </span>
      </div>
    </div>
  );
};

const Stat = ({ icon, label, value, i }: { icon: React.ReactNode; label: string; value: string; i: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 + i * 0.08, type: "spring", stiffness: 300, damping: 24 }}
    className="block-card flex items-center gap-3 px-4 py-3"
  >
    <span className="grid size-10 place-items-center rounded-lg border-2 border-ink bg-mint-deep">{icon}</span>
    <div>
      <p className="text-xl font-extrabold leading-none tabular-nums">{value}</p>
      <p className="mt-1 text-xs font-semibold text-ink/60">{label}</p>
    </div>
  </motion.div>
);

const Results = ({ topicId, title, topic, results, practice, onRetry, onPractice }: Props) => {
  const right = results.filter((r) => r.correct).length;
  const pct = Math.round((right / results.length) * 100);
  const missed = results.filter((r) => !r.correct);
  const avg = results.reduce((s, r) => s + r.ms, 0) / results.length / 1000;
  const bestRun = results.reduce(
    (acc, r) => (r.correct ? { cur: acc.cur + 1, max: Math.max(acc.max, acc.cur + 1) } : { cur: 0, max: acc.max }),
    { cur: 0, max: 0 },
  ).max;
  const [isNewBest] = useState(() => {
    const prev = loadBests()[topicId];
    return !practice && pct > 0 && (prev === undefined || pct > prev);
  });
  useEffect(() => {
    if (!practice) recordBest(topicId, pct);
  }, [practice, topicId, pct]);
  const v = verdictFor(pct);

  return (
    <main className="mx-auto max-w-3xl px-4 pb-20 pt-6 sm:px-6">
      <header className="flex items-center gap-3">
        <Link to="/" aria-label="Back to topics" className="block-card pressable focus-ring grid size-12 place-items-center rounded-xl">
          <HomeIcon className="size-6" />
        </Link>
        <TopicLogo topic={topic} size="sm" />
        <p className="text-lg font-bold">{title} · Results</p>
      </header>

      <section className="relative mt-10 flex flex-col items-center text-center">
        {pct >= 80 && (
          <Lottie animationData={clapAnim} loop={false} className="pointer-events-none absolute -top-16 left-1/2 size-72 -translate-x-1/2 opacity-90" />
        )}
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 220, damping: 16 }} className="relative">
          <ScoreRing pct={pct} />
          {isNewBest && (
            <motion.span
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 8 }}
              transition={{ delay: 1.1, type: "spring", stiffness: 400, damping: 12 }}
              className="absolute -right-6 top-2 rounded-full border-[2.5px] border-ink bg-[#ffd166] px-3 py-1 text-xs font-extrabold uppercase shadow-block-sm"
            >
              New best
            </motion.span>
          )}
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-6 text-4xl font-extrabold uppercase sm:text-5xl">
          {v.head}
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-2 max-w-md text-ink-muted">
          {v.sub}
        </motion.p>
      </section>

      <section className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat i={0} icon={<Check className="size-5" />} value={`${right}/${results.length}`} label="Correct" />
        <Stat i={1} icon={<Target className="size-5" />} value={`${pct}%`} label="Accuracy" />
        <Stat i={2} icon={<Clock className="size-5" />} value={`${avg.toFixed(1)}s`} label="Avg per question" />
        <Stat i={3} icon={<Flame className="size-5 text-[#e85d04]" />} value={String(bestRun)} label="Best streak" />
      </section>

      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-8 flex flex-wrap justify-center gap-3">
        <button onClick={onRetry} className="pressable focus-ring flex items-center gap-2 rounded-xl border-[2.5px] border-ink bg-ink px-5 py-3 font-bold text-white shadow-block-sm">
          <Retry className="size-5" /> New set
        </button>
        {missed.length > 0 && (
          <button
            onClick={() => onPractice(missed.map((r) => r.round.key))}
            className="pressable focus-ring flex items-center gap-2 rounded-xl border-[2.5px] border-ink bg-pop px-5 py-3 font-bold shadow-block-sm"
          >
            <Target className="size-5" /> Practise the {missed.length} I missed
          </button>
        )}
        <Link to="/" className="pressable focus-ring flex items-center gap-2 rounded-xl border-[2.5px] border-ink bg-white px-5 py-3 font-bold shadow-block-sm">
          Other topics
        </Link>
      </motion.section>

      <section className="mt-14">
        <h2 className="text-xl font-extrabold uppercase">Review</h2>
        <ol className="mt-4 space-y-5">
          {results.map((r, i) => {
            const q = r.round.question;
            return (
              <motion.li
                key={r.round.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                className="block-card overflow-hidden"
              >
                <div className={cn("flex items-center gap-3 border-b-[2.5px] border-ink px-5 py-2.5", r.correct ? "bg-[#d6f7df]" : "bg-[#ffe1e1]")}>
                  <span className={cn("grid size-7 place-items-center rounded-full border-2 border-ink text-white", r.correct ? "bg-good" : "bg-bad")}>
                    {r.correct ? <Check className="size-4" /> : <Cross className="size-4" />}
                  </span>
                  <span className="text-sm font-bold">Question {i + 1}</span>
                  <span className="ml-auto flex items-center gap-2 text-xs font-semibold text-ink/60">
                    {!topic && <TopicLogo topic={r.round.topic} size="sm" className="size-7 p-1 shadow-none" />}
                    {(r.ms / 1000).toFixed(1)}s
                  </span>
                </div>
                <div className="space-y-4 p-5">
                  <p className="font-bold leading-snug"><Rich text={q.prompt} /></p>
                  {q.code && <Code code={q.code} topic={r.round.topic.id} />}
                  <div className="space-y-2 text-sm">
                    {!r.correct && (
                      <p className="flex gap-2">
                        <span className="w-24 shrink-0 font-bold text-bad">You said</span>
                        <span className="font-semibold">{r.picked === null ? "Nothing, ran out of time" : q.options[r.picked]}</span>
                      </p>
                    )}
                    <p className="flex gap-2">
                      <span className="w-24 shrink-0 font-bold text-good">Answer</span>
                      <span className="font-semibold">{q.options[q.answer]}</span>
                    </p>
                  </div>
                  <p className="rounded-xl bg-mint-deep/60 px-4 py-3 text-sm leading-relaxed text-ink-soft"><Rich text={q.explain} /></p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </section>
    </main>
  );
};

export default Results;
