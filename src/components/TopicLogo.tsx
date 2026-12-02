import type { Topic } from "../data/topics";
import { cn } from "../lib/utils";

type Props = { topic?: Topic; size?: "sm" | "md" | "lg"; className?: string };

const SIZES = { sm: "size-9 rounded-lg p-1.5", md: "size-14 rounded-xl p-2.5", lg: "size-20 rounded-2xl p-4" };

/** A brand-coloured tile with the topic's logo. With no topic it's the "mixed bag" tile. */
const TopicLogo = ({ topic, size = "md", className }: Props) => (
  <span
    className={cn("grid shrink-0 place-items-center border-[2.5px] border-ink shadow-block-sm", SIZES[size], className)}
    style={{ backgroundColor: topic?.color ?? "#0fd8df" }}
    aria-hidden
  >
    {topic ? (
      <svg viewBox="0 0 24 24" className="size-full" fill={topic.ink}>
        <path d={topic.icon} />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className="size-full" fill="none" stroke="#083344" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
      </svg>
    )}
  </span>
);

export default TopicLogo;
