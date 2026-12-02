import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { Check, Cross } from "./Icons";

export type OptionState = "idle" | "right" | "wrong" | "reveal" | "dim";

type Props = {
  letter: string;
  text: string;
  state: OptionState;
  disabled: boolean;
  onPick: () => void;
  index: number;
};

const STYLES: Record<OptionState, string> = {
  idle: "bg-white hover:bg-pop/25",
  right: "bg-good text-white",
  wrong: "bg-bad text-white",
  reveal: "bg-[#d6f7df] ring-4 ring-good ring-offset-2 ring-offset-mint",
  dim: "bg-white/70 text-ink/45 border-ink/40 shadow-none",
};

const OptionButton = ({ letter, text, state, disabled, onPick, index }: Props) => {
  // Option text that looks like code gets the mono font
  const codeish = /[(){}[\];<>=]|^\.|^[a-z-]+\(|^`/.test(text) && text.length < 60;
  return (
    <motion.li
      initial={{ opacity: 0, x: 40 }}
      animate={
        state === "wrong"
          ? { opacity: 1, x: [0, -10, 10, -7, 7, -3, 0], transition: { duration: 0.45 } }
          : state === "right"
            ? { opacity: 1, x: 0, scale: [1, 1.035, 1], transition: { duration: 0.35 } }
            : { opacity: 1, x: 0, transition: { delay: 0.12 + index * 0.06, type: "spring", stiffness: 320, damping: 26 } }
      }
    >
      <button
        type="button"
        onClick={onPick}
        disabled={disabled}
        aria-label={`Option ${letter}: ${text}`}
        className={cn(
          "focus-ring group flex w-full items-center gap-4 rounded-2xl border-[2.5px] border-ink px-4 py-4 text-left shadow-block transition-[transform,box-shadow,background-color,color] duration-150 sm:px-5",
          !disabled && "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#083344] active:translate-x-1 active:translate-y-1 active:shadow-block-sm",
          STYLES[state],
        )}
      >
        <span
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink text-sm font-extrabold transition-colors",
            state === "idle" && "bg-mint-deep group-hover:bg-ink group-hover:text-white",
            (state === "right" || state === "wrong") && "border-white bg-white/20 text-white",
            state === "reveal" && "bg-good text-white",
            state === "dim" && "border-ink/30 bg-transparent",
          )}
        >
          {state === "right" || state === "reveal" ? (
            <motion.span initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 500, damping: 15 }}>
              <Check className="size-5" />
            </motion.span>
          ) : state === "wrong" ? (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 15 }}>
              <Cross className="size-5" />
            </motion.span>
          ) : (
            letter
          )}
        </span>
        <span className={cn("flex-1 font-semibold leading-snug", codeish ? "font-mono text-[15px]" : "text-base sm:text-lg")}>{text}</span>
        {state === "idle" && <span className="kbd hidden sm:inline-flex">{index + 1}</span>}
      </button>
    </motion.li>
  );
};

export default OptionButton;
