import { cn } from "@/lib/utils";
import {
  CYCLE_S,
  HUE_CYCLE,
  HUES,
} from "@/components/year-in-review/gradient-shadow-title";

// An eight-point burst, long and short points alternating, drawn in a
// 100-unit box.
const STAR_POINTS = Array.from({ length: 16 }, (_, i) => {
  const angle = (i * Math.PI) / 8 - Math.PI / 2;
  const r = i % 2 === 0 ? (i % 4 === 0 ? 50 : 40) : 21;
  return `${(50 + r * Math.cos(angle)).toFixed(1)},${(50 + r * Math.sin(angle)).toFixed(1)}`;
}).join(" ");

// Where each star sits around the hero, as a share of its box, with its size
// and tilt. On a phone the title fills the width, so the four that show there
// move out around it (mobile*), loosely placed and clear of the date and the
// letters. The last few only show from md up, where there is room beside
// the title.
const STARS = [
  {
    left: "6%",
    top: "22%",
    mobileLeft: "10%",
    mobileTop: "2%",
    size: 62,
    rotate: 12,
    color: "#FF9092",
  },
  {
    left: "90%",
    top: "14%",
    mobileLeft: "84%",
    mobileTop: "12%",
    size: 42,
    rotate: -8,
    color: "#7DA4FF",
  },
  {
    left: "84%",
    top: "78%",
    mobileLeft: "74%",
    mobileTop: "110%",
    size: 73,
    rotate: 20,
    color: "#FF9092",
  },
  {
    left: "12%",
    top: "86%",
    mobileLeft: "22%",
    mobileTop: "98%",
    size: 36,
    rotate: -16,
    color: "#5BE4C2",
  },
  { left: "22%", top: "6%", size: 25, rotate: 4, color: "#C5B3FF", wide: true },
  {
    left: "72%",
    top: "4%",
    size: 31,
    rotate: -24,
    color: "#FF9092",
    wide: true,
  },
  {
    left: "96%",
    top: "52%",
    size: 28,
    rotate: 8,
    color: "#C5B3FF",
    wide: true,
  },
];

/**
 * The shared grain: speckles of missing ink across a fill, the way a riso
 * print lays colour unevenly. Rendered once; stars and title point at it.
 */
export function RisoGrainFilter() {
  return (
    <svg aria-hidden className="absolute size-0">
      {/* Noise to alpha: most of the fill keeps full ink and a scatter of
          pixels drops out. The stars take a heavier grain than the title,
          whose letters have to stay crisp enough to read. */}
      {[
        { id: "riso-grain", alpha: "6 0 0 0 -0.7" },
        { id: "riso-grain-soft", alpha: "8 0 0 0 -0.5" },
      ].map((f) => (
        <filter key={f.id} id={f.id} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feColorMatrix
            in="noise"
            type="matrix"
            values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${f.alpha}`}
            result="speckle"
          />
          <feComposite in="SourceGraphic" in2="speckle" operator="in" />
        </filter>
      ))}
    </svg>
  );
}

type Star = (typeof STARS)[number];

function StarMark({ star }: { star: Star }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn(
        "absolute left-[var(--mobile-left)] top-[var(--mobile-top)] -translate-x-1/2 -translate-y-1/2 scale-[0.65] md:left-[var(--left)] md:top-[var(--top)] md:scale-100",
        "wide" in star && "hidden md:block",
        // Pastel ink glows on black, so dark prints it a little lighter.
        "dark-ui:opacity-70",
        "motion-reduce:[animation-play-state:paused]",
      )}
      style={{
        ["--left" as string]: star.left,
        ["--top" as string]: star.top,
        ["--mobile-left" as string]:
          "mobileLeft" in star ? star.mobileLeft : star.left,
        ["--mobile-top" as string]:
          "mobileTop" in star ? star.mobileTop : star.top,
        width: star.size,
        height: star.size,
        rotate: `${star.rotate}deg`,
        // Cycles through the same colours as the title's shadow, each star
        // starting from its own colour so they never all match at once.
        color: star.color,
        animation: `${HUE_CYCLE} ${CYCLE_S}s linear infinite`,
        animationDelay: `${(-HUES.indexOf(star.color) / HUES.length) * CYCLE_S}s`,
      }}
    >
      <polygon
        points={STAR_POINTS}
        fill="currentColor"
        filter="url(#riso-grain)"
      />
    </svg>
  );
}

/** A few riso-printed stars scattered around the hero title. */
export function RisoStars({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      {STARS.map((s, i) => (
        <StarMark key={i} star={s} />
      ))}
    </div>
  );
}
