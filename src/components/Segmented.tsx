import { motion } from "framer-motion";
import { cn } from "../lib/utils";

type Props<T extends string | number> = {
  id: string;
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
};

/** A row of choices with a block that slides to the selected one */
function Segmented<T extends string | number>({ id, label, value, options, onChange }: Props<T>) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-bold uppercase tracking-wider text-ink/60">{label}</span>
      <div role="radiogroup" aria-label={label} className="flex rounded-xl border-[2.5px] border-ink bg-white p-1 shadow-block-sm">
        {options.map((o) => {
          const on = o.value === value;
          return (
            <button
              key={String(o.value)}
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o.value)}
              className={cn("focus-ring relative rounded-lg px-3 py-1 text-sm font-bold transition-colors", on ? "text-white" : "text-ink/70 hover:text-ink")}
            >
              {on && <motion.span layoutId={`seg-${id}`} className="absolute inset-0 rounded-lg bg-ink" transition={{ type: "spring", stiffness: 500, damping: 35 }} />}
              <span className="relative">{o.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Segmented;
