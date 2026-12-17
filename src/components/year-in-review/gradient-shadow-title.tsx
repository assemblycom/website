import { cn } from "@/lib/utils";

// Modelled on Brik's Gradient Extra Shadow: the title casts a long extruded
// shadow made of many copies of itself, each one a little lower and smaller,
// coloured along a band of the brand accents that slowly flows down the
// shadow. Pure CSS, so it is drawn on the server and there from first paint.
// Enough copies that each sits about a pixel below the last at the largest
// size; fewer showed as stair steps down the shadow's slanted edges.
const COPIES = 140;
// How far the shadow reaches below the title and how small its far end gets.
const DEPTH_EM = 1.5;
const END_SCALE = 0.55;
// The title's line height (type-display-xl), for working out how far the
// shrunken far copy actually reaches below the text.
const LINE_EM = 1.02;
// The accents the band flows through; the palest ones would vanish on white.
export const HUES = ["#F1522D", "#F9DF17", "#3E9B37", "#B5D334"];
export const CYCLE_S = 8;
// The colour cycle the shadow runs on; the hero stars run on it too.
export const HUE_CYCLE = "gradient-shadow";
// The share of the colour cycle laid along the shadow at once, so about
// three colours show at a time.
const BAND = 0.7;

const keyframes = HUES.map(
  (hue, i) => `${Math.round((i / HUES.length) * 100)}% { color: ${hue} }`,
).join(" ");

export function GradientShadowTitle({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  // Room below the text for the shadow's far end, so what follows clears it.
  const blockEm = lines.length * LINE_EM;
  const overhangEm = Math.max(0, DEPTH_EM - blockEm * (1 - END_SCALE));
  const text = lines.map((line, i) => (
    <span key={line}>
      {i > 0 && <br />}
      {line}
    </span>
  ));

  return (
    <h1
      className={cn("relative isolate", className)}
      style={{ paddingBottom: `${overhangEm}em` }}
    >
      <style>{`
        @keyframes ${HUE_CYCLE} { ${keyframes} 100% { color: ${HUES[0]} } }
        .gradient-shadow-copy { animation: ${HUE_CYCLE} ${CYCLE_S}s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .gradient-shadow-copy { animation-play-state: paused; } }
      `}</style>
      {/* The far end first, so nearer copies paint over it. A hair of blur
          on the whole shadow melts what is left of the steps between copies. */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 block [filter:blur(0.6px)]"
      >
        {Array.from({ length: COPIES }, (_, n) => {
          const i = COPIES - n;
          const t = i / COPIES;
          return (
            <span
              key={i}
              aria-hidden
              className={cn(
                "gradient-shadow-copy absolute inset-x-0 top-0 block origin-top select-none",
                // The title is a third of the size on a phone, so half the
                // copies already sit a pixel apart there; hidden copies skip
                // the colour animation, which halves the redraw on the
                // devices that feel it most.
                i % 2 === 1 && "max-md:hidden",
              )}
              style={{
                transform: `translateY(${t * DEPTH_EM}em) scale(${1 - t * (1 - END_SCALE)})`,
                animationDelay: `${-t * BAND * CYCLE_S}s`,
              }}
            >
              {text}
            </span>
          );
        })}
      </span>
      {/* A light riso grain on the letters themselves. */}
      <span className="relative block [filter:url(#riso-grain-soft)] dark-ui:text-[#FBFBF7]">
        {text}
      </span>
    </h1>
  );
}
