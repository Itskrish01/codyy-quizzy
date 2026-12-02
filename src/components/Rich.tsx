/** Renders text where `backticked` parts become inline code */
const Rich = ({ text }: { text: string }) => (
  <>
    {text.split(/(`[^`]+`)/g).map((part, i) =>
      part.length > 2 && part.startsWith("`") && part.endsWith("`") ? (
        <code key={i} className="rounded-md border border-ink/15 bg-ink/[0.07] px-1.5 py-px font-mono text-[0.9em] font-semibold">
          {part.slice(1, -1)}
        </code>
      ) : (
        part
      ),
    )}
  </>
);

export default Rich;
