import type { SVGProps } from "react";

const base = (d: string, extra?: SVGProps<SVGSVGElement>) =>
  function Icon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...extra} {...props}>
        <path d={d} />
      </svg>
    );
  };

export const HomeIcon = base("M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5");
export const ArrowRight = base("M5 12h14M13 6l6 6-6 6");
export const ArrowLeft = base("M19 12H5M11 6l-6 6 6 6");
export const Check = base("M5 12.5l4.5 4.5L19 7.5");
export const Cross = base("M6 6l12 12M18 6 6 18");
export const Clock = base("M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z");
export const Retry = base("M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5");
export const Search = base("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4");
export const Target = base("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 12h.01");
export const Bolt = base("M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z");
export const Flame = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M12.5 2.5c.5 3-1.2 4.6-2.7 6.2C8.4 10.2 7 11.8 7 14.5a5 5 0 0 0 10 0c0-1.7-.6-3-1.4-4.1-.2 1.2-.9 2.1-1.9 2.4.6-3.3-.2-7.2-1.2-10.3Z" />
  </svg>
);
