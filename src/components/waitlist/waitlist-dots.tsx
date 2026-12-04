import type { CSSProperties } from "react";

// Marks drawn in dots, like the close mark on the xxix site: the page's close
// and success icons share the dot size and spacing so they read as a set.

const DOT_R = 1.75;

/** Corner dots of the close mark, as [x, y] offsets from its centre. */
const CLOSE_CORNERS = [
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1],
] as const;
const CLOSE_STEP = 6;

/** The close mark: an x drawn in five dots, whose corners spread on hover. */
export function CloseDots() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="-9 -9 18 18"
      fill="currentColor"
      aria-hidden
    >
      <circle r={DOT_R} />
      {CLOSE_CORNERS.map(([x, y]) => (
        <circle
          key={`${x}${y}`}
          cx={x * CLOSE_STEP}
          cy={y * CLOSE_STEP}
          r={DOT_R}
          style={{ "--x": `${x}px`, "--y": `${y}px` } as CSSProperties}
          className="transition-transform duration-200 ease-out group-hover:translate-x-[var(--x)] group-hover:translate-y-[var(--y)] motion-reduce:transition-none"
        />
      ))}
    </svg>
  );
}

/** The check: one dot down from its start, three up to its tip. */
const CHECK_DOTS = [
  [-8, 2],
  [-4, 6],
  [0, 2],
  [4, -2],
  [8, -6],
] as const;

/** The success mark: a check drawn in five dots, in the close mark's style. */
export function CheckDots() {
  return (
    <svg
      width="16"
      height="13"
      viewBox="-10 -8 20 16"
      fill="currentColor"
      aria-hidden
    >
      {CHECK_DOTS.map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={DOT_R} />
      ))}
    </svg>
  );
}
