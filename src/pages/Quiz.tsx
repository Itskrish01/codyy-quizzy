import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";

// The results screen pulls in the clap animation, so it loads only when needed
const Results = lazy(() => import("../components/Results"));
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { topicById } from "../data/topics";
import { MIX_ID, buildRounds, loadSettings, type Result } from "../lib/quiz";
import TopicLogo from "../components/TopicLogo";
import OptionButton, { type OptionState } from "../components/OptionButton";
import Code from "../components/Code";
import Rich from "../components/Rich";

import { ArrowRight, Clock, Flame, HomeIcon } from "../components/Icons";
import { cn } from "../lib/utils";

const LETTERS = ["A", "B", "C", "D"];
const LEVEL_STYLE = { easy: "bg-[#d6f7df]", medium: "bg-[#ffe9a8]", hard: "bg-[#ffd0d0]" };

type Answer = { picked: number | null } | null;

const Quiz = () => {
  const { topicId = "" } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const only = (location.state as { only?: string[] } | null)?.only;
  const topic = topicById(topicId);
  const isMix = topicId === MIX_ID;

  const [settings] = useState(loadSettings);
  // Each new attempt gets a new seed; "practice mistakes" carries the questions to replay
  const [seed, setSeed] = useState<{ n: number; only?: string[] }>({ n: 0, only });
  const rounds = useMemo(() => buildRounds(topicId, settings.count, seed.only), [topicId, settings.count, seed]);

  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [left, setLeft] = useState(settings.seconds);
  const startedAt = useRef(performance.now());
  const panelRef = useRef<HTMLDivElement>(null);

  const round = rounds[index];
  const done = rounds.length > 0 && index >= rounds.length;
  const streak = useMemo(() => {
    let n = 0;
    for (let i = results.length - 1; i >= 0 && results[i].correct; i--) n++;
    return n;
  }, [results]);

  const settle = useCallback(
    (picked: number | null) => {
      if (!round || answer) return;
      setAnswer({ picked });
      setResults((r) => [...r, { round, picked, correct: picked === round.question.answer, ms: performance.now() - startedAt.current }]);
      // On small screens, bring the explanation into view
      setTimeout(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 250);
    },
    [round, answer],
  );

  const next = useCallback(() => {
    if (!answer) return;
    setAnswer(null);
    setIndex((i) => i + 1);
    setLeft(settings.seconds);
    startedAt.current = performance.now();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [answer, settings.seconds]);

  const restart = (practice?: string[]) => {
    setSeed((s) => ({ n: s.n + 1, only: practice }));
    setIndex(0);
    setAnswer(null);
    setResults([]);
    setLeft(settings.seconds);
    startedAt.current = performance.now();
  };

  // Countdown for the current question
  useEffect(() => {
    if (!settings.seconds || answer || done) return;
    const id = setInterval(() => {
      const remaining = Math.max(0, settings.seconds - (performance.now() - startedAt.current) / 1000);
      setLeft(remaining);
      if (remaining <= 0) settle(null);
    }, 100);
    return () => clearInterval(id);
  }, [settings.seconds, answer, done, settle, index]);

  // Keyboard: 1-4 or A-D to answer, Enter or → to continue, Esc to leave
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || !round || done) return;
      const k = e.key.toLowerCase();
      const pos = "1234".indexOf(k) >= 0 ? "1234".indexOf(k) : "abcd".indexOf(k);
      if (pos >= 0 && !answer) settle(round.order[pos]);
      else if ((k === "enter" || k === "arrowright") && answer) {
        e.preventDefault();
        next();
      } else if (k === "escape") navigate("/");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [round, answer, done, settle, next, navigate]);

  if (!topic && !isMix) return <Navigate to="/" replace />;
  if (rounds.length === 0) return <Navigate to="/" replace />;

  const title = isMix ? "Mixed bag" : topic!.name;

  if (done) {
    return (
      <Suspense fallback={null}>
        <Results topicId={topicId} title={title} topic={topic} results={results} practice={!!seed.only} onRetry={() => restart()} onPractice={(keys) => restart(keys)} />
      </Suspense>
    );
  }

  const q = round.question;
  const stateFor = (orig: number): OptionState => {
    if (!answer) return "idle";
    if (orig === answer.picked) return orig === q.answer ? "right" : "wrong";
    if (orig === q.answer) return "reveal";
    return "dim";
  };
  const verdict = !answer ? null : answer.picked === null ? "time" : answer.picked === q.answer ? "right" : "wrong";
  const urgent = settings.seconds > 0 && left <= 5 && !answer;

  return (
    <main className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
      {/* Top bar */}
      <header className="flex items-center gap-3">
        <Link to="/" aria-label="Back to topics" className="block-card pressable focus-ring grid size-12 shrink-0 place-items-center rounded-xl">
          <HomeIcon className="size-6" />
        </Link>
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <TopicLogo topic={isMix ? round.topic : topic} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-lg font-bold leading-tight">{title}</p>
            <p className="text-xs font-semibold text-ink/60">
              Question {index + 1} of {rounds.length}
              {isMix && <> · {round.topic.name}</>}
            </p>
          </div>
        </div>
        <AnimatePresence>
          {streak >= 2 && (
            <motion.span
              key={streak}
              initial={{ scale: 0.4, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 14 }}
              className="flex items-center gap-1 rounded-full border-[2.5px] border-ink bg-[#ffd166] px-3 py-1 text-sm font-extrabold shadow-block-sm"
              title={`${streak} right in a row`}
            >
              <Flame className="size-4 text-[#e85d04]" /> {streak}
            </motion.span>
          )}
        </AnimatePresence>
        {settings.seconds > 0 && (
          <span
            className={cn(
              "flex w-[74px] items-center justify-center gap-1 rounded-full border-[2.5px] border-ink px-2.5 py-1 font-mono text-sm font-semibold tabular-nums shadow-block-sm transition-colors",
              urgent ? "scale-110 bg-bad text-white" : "bg-white",
            )}
          >
            <Clock className="size-4" /> {Math.ceil(left)}s
          </span>
        )}
      </header>

      {/* Progress: one segment per question */}
      <div className="mt-6 flex gap-1.5" aria-hidden>
        {rounds.map((r, i) => {
          const res = results[i];
          return (
            <div key={r.key} className="h-3 flex-1 overflow-hidden rounded-full border-2 border-ink bg-white">
              <motion.div
                className={cn("h-full", res ? (res.correct ? "bg-good" : "bg-bad") : "bg-pop")}
                initial={false}
                animate={{ width: res || i === index ? "100%" : "0%" }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
              />
            </div>
          );
        })}
      </div>

      {/* Time left on this question */}
      {settings.seconds > 0 && (
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10">
          <div
            className={cn("h-full rounded-full transition-[width] duration-100 ease-linear", urgent ? "bg-bad" : "bg-ink")}
            style={{ width: `${(left / settings.seconds) * 100}%` }}
          />
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.section
          key={round.key + index}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="mt-8"
        >
          <div className="flex items-center gap-2">
            <span className={cn("rounded-full border-2 border-ink px-2.5 py-0.5 text-xs font-bold capitalize", LEVEL_STYLE[q.level])}>{q.level}</span>
          </div>
          <h1 className="mt-3 text-2xl font-bold leading-snug sm:text-[28px]"><Rich text={q.prompt} /></h1>
          {q.code && (
            <div className="mt-5">
              <Code code={q.code} topic={round.topic.id} />
            </div>
          )}

          <ul className="mt-7 space-y-4">
            {round.order.map((orig, pos) => (
              <OptionButton
                key={orig}
                index={pos}
                letter={LETTERS[pos]}
                text={q.options[orig]}
                state={stateFor(orig)}
                disabled={!!answer}
                onPick={() => settle(orig)}
              />
            ))}
          </ul>

          <AnimatePresence>
            {verdict && (
              <motion.div
                ref={panelRef}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 26, delay: 0.1 }}
                className={cn(
                  "mt-8 flex flex-col gap-4 rounded-2xl border-[2.5px] border-ink p-5 shadow-block sm:flex-row sm:items-center",
                  verdict === "right" ? "bg-[#d6f7df]" : verdict === "wrong" ? "bg-[#ffe1e1]" : "bg-[#ffe9a8]",
                )}
              >
                <div className="flex-1">
                  <p className="text-lg font-extrabold">
                    {verdict === "right" ? (streak >= 3 ? `Right, ${streak} in a row.` : "Right.") : verdict === "wrong" ? "Not quite." : "Time's up."}
                  </p>
                  <p className="mt-1 leading-relaxed text-ink-soft"><Rich text={q.explain} /></p>
                </div>
                <button
                  onClick={next}
                  autoFocus
                  className="pressable focus-ring flex shrink-0 items-center justify-center gap-2 rounded-xl border-[2.5px] border-ink bg-ink px-5 py-3 font-bold text-white shadow-block-sm"
                >
                  {index + 1 === rounds.length ? "See results" : "Next"} <ArrowRight className="size-5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      </AnimatePresence>
    </main>
  );
};

export default Quiz;
