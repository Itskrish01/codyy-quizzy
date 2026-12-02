import { forwardRef, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { GROUPS, TOPICS, TOTAL_QUESTIONS, type Group, type Topic } from "../data/topics";
import { COUNTS, MIX_ID, TIMERS, loadBests, loadSettings, saveSettings, type Settings } from "../lib/quiz";
import TopicLogo from "../components/TopicLogo";
import Segmented from "../components/Segmented";
import { ArrowRight, Bolt, Search } from "../components/Icons";
import { cn } from "../lib/utils";

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.05 * i, type: "spring", stiffness: 260, damping: 24 } }),
};

const BestChip = ({ best }: { best?: number }) =>
  best === undefined ? (
    <span className="text-xs font-semibold text-ink/50">Not tried yet</span>
  ) : (
    <span className={cn("rounded-full border-2 border-ink px-2 py-0.5 text-xs font-bold", best >= 80 ? "bg-good text-white" : best >= 50 ? "bg-[#ffd166]" : "bg-white")}>
      Best {best}%
    </span>
  );

const TopicCard = forwardRef<HTMLLIElement, { topic: Topic; best?: number; i: number }>(({ topic, best, i }, ref) => (
  <motion.li ref={ref} layout variants={rise} custom={i} initial="hidden" animate="show" exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}>
    <Link to={`/quiz/${topic.id}`} className="block-card pressable focus-ring group flex h-full flex-col gap-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <motion.span whileHover={{ rotate: -8, scale: 1.06 }} transition={{ type: "spring", stiffness: 400, damping: 12 }}>
          <TopicLogo topic={topic} />
        </motion.span>
        <BestChip best={best} />
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-bold">{topic.name}</h3>
        <p className="mt-1 text-sm leading-snug text-ink-muted">{topic.blurb}</p>
      </div>
      <div className="flex items-center justify-between text-sm font-semibold text-ink/60">
        <span>{topic.questions.length} questions</span>
        <span className="flex items-center gap-1 text-ink transition-transform group-hover:translate-x-1">
          Start <ArrowRight className="size-4" />
        </span>
      </div>
    </Link>
  </motion.li>
));
TopicCard.displayName = "TopicCard";

const Home = () => {
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [group, setGroup] = useState<Group | "All">("All");
  const [query, setQuery] = useState("");
  const bests = useMemo(loadBests, []);

  const update = (s: Partial<Settings>) => {
    const next = { ...settings, ...s };
    setSettings(next);
    saveSettings(next);
  };

  const shown = TOPICS.filter(
    (t) =>
      (group === "All" || t.group === group) &&
      (t.name + " " + t.blurb).toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">
      <header className="flex items-center justify-between">
        <Link to="/" className="focus-ring flex items-center gap-2 rounded-lg font-mono text-lg font-semibold">
          <span className="grid size-9 place-items-center rounded-lg border-[2.5px] border-ink bg-pop shadow-block-sm">{"</>"}</span>
          coddy quzzy
        </Link>
        <span className="hidden text-sm font-semibold text-ink/60 sm:block">
          {TOPICS.length} topics · {TOTAL_QUESTIONS} questions
        </span>
      </header>

      <section className="mt-14 text-center sm:mt-20">
        <motion.p initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="inline-block rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest shadow-block-sm">
          Pick a topic. No sign-up.
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, type: "spring", stiffness: 200, damping: 20 }}
          className="mt-5 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-7xl"
        >
          How well do you
          <br />
          <span className="relative inline-block">
            <span className="relative z-10">really</span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-[-6px] bottom-1 h-[38%] origin-left -rotate-1 bg-pop sm:bottom-2"
            />
          </span>{" "}
          know it?
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mx-auto mt-5 max-w-xl text-lg text-ink-muted">
          Short, practical questions on the languages and tools you use every day. Every answer comes with a one-line explanation.
        </motion.p>
      </section>

      <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        <Segmented id="count" label="Questions" value={settings.count} options={COUNTS.map((c) => ({ value: c, label: String(c) }))} onChange={(count) => update({ count })} />
        <Segmented id="timer" label="Timer" value={settings.seconds} options={TIMERS.map((s) => ({ value: s, label: s ? `${s}s` : "Off" }))} onChange={(seconds) => update({ seconds })} />
      </motion.section>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, type: "spring", stiffness: 220, damping: 24 }} className="mt-12">
        <Link to={`/quiz/${MIX_ID}`} className="pressable focus-ring group relative flex flex-col items-start gap-5 overflow-hidden rounded-2xl border-[2.5px] border-ink bg-ink p-6 text-white shadow-block sm:flex-row sm:items-center sm:p-8">
          <div className="pointer-events-none absolute -right-6 -top-10 select-none font-mono text-[160px] font-semibold leading-none text-white/5">{"{ }"}</div>
          <TopicLogo size="lg" />
          <div className="relative flex-1">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-pop">
              <Bolt className="size-4" /> Mixed bag
            </p>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">Questions from every topic</h2>
            <p className="mt-1 text-white/70">The quickest way to find your weak spots.</p>
          </div>
          <span className="relative flex items-center gap-2 rounded-xl border-[2.5px] border-white bg-pop px-5 py-3 font-bold text-ink transition-transform group-hover:translate-x-1">
            Start <ArrowRight className="size-5" />
          </span>
          {bests[MIX_ID] !== undefined && <span className="relative text-sm font-semibold text-white/70 sm:absolute sm:right-8 sm:top-4">Best {bests[MIX_ID]}%</span>}
        </Link>
      </motion.div>

      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(["All", ...GROUPS] as const).map((g) => (
              <button
                key={g}
                onClick={() => setGroup(g)}
                className={cn(
                  "focus-ring rounded-full border-[2.5px] border-ink px-4 py-1.5 text-sm font-bold transition-all",
                  group === g ? "bg-ink text-white shadow-none" : "bg-white shadow-block-sm hover:-translate-y-0.5",
                )}
              >
                {g}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 rounded-xl border-[2.5px] border-ink bg-white px-3 py-2 shadow-block-sm focus-within:ring-4 focus-within:ring-pop sm:w-72">
            <Search className="size-5 text-ink/50" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search topics" className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-ink/40" />
          </label>
        </div>

        <motion.ul layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((t, i) => (
              <TopicCard key={t.id} topic={t} best={bests[t.id]} i={i} />
            ))}
          </AnimatePresence>
        </motion.ul>
        {shown.length === 0 && <p className="mt-10 text-center font-semibold text-ink/60">Nothing matches "{query}".</p>}
      </section>

      <footer className="mt-16 flex flex-wrap items-center justify-center gap-2 text-sm text-ink/60">
        Tip: answer with <span className="kbd">1</span>–<span className="kbd">4</span> and move on with <span className="kbd">Enter</span>
      </footer>
    </main>
  );
};

export default Home;
