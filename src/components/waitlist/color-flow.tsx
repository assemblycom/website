// ─────────────────────────────────────────────────────────────────────────
// COLOUR FLOW — the soft, slowly drifting colour along the bottom edge of the
// waitlist page, in the blue / lilac / pink / coral / mint of Assembly's sign-in
// page. Four big blurred blobs, each a stack of concentric bands so it reads as
// a rising arc of colour; a fade from the page ground sits over the top so the
// colour comes up out of white. Pure CSS (transform drift, see globals.css), no
// canvas, no per-frame JS. Decorative.
// ─────────────────────────────────────────────────────────────────────────

const CORAL = "#fd9ca2";
const PINK = "#fbd6ef";
const LILAC = "#dfe0fc";
const BLUE = "#8aacfa";
const MINT = "#d3f0ec";

const arc = (...stops: string[]) =>
  `radial-gradient(ellipse 50% 50% at 50% 50%, ${stops.join(", ")})`;

const ARCS = [
  {
    cls: "waitlist-arc-a left-[-18%] bottom-[-52%] h-[128%] w-[66%]",
    bg: arc(
      `${CORAL} 0 24%`,
      `${PINK} 44%`,
      `${LILAC} 62%`,
      `${BLUE} 76%`,
      "rgba(138,172,250,0) 100%",
    ),
  },
  {
    cls: "waitlist-arc-b left-[24%] bottom-[-60%] h-[110%] w-[36%] opacity-90",
    bg: arc(`${MINT} 0 30%`, `${LILAC} 60%`, "rgba(223,224,252,0) 100%"),
  },
  {
    cls: "waitlist-arc-c left-[48%] bottom-[-54%] h-[124%] w-[48%]",
    bg: arc(
      `${BLUE} 0 26%`,
      `${LILAC} 52%`,
      `${MINT} 70%`,
      "rgba(211,240,236,0) 100%",
    ),
  },
  {
    cls: "waitlist-arc-d right-[-22%] bottom-[-56%] h-[126%] w-[58%]",
    bg: arc(
      `${CORAL} 0 24%`,
      `${PINK} 50%`,
      `${LILAC} 72%`,
      "rgba(223,224,252,0) 100%",
    ),
  },
];

export function ColorFlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[42vh] overflow-hidden min-[481px]:h-[min(60vh,640px)] [[data-theme=dark]_&]:opacity-60"
    >
      {ARCS.map((a) => (
        <div
          key={a.cls}
          className={`absolute rounded-full blur-[38px] will-change-transform ${a.cls}`}
          style={{ backgroundImage: a.bg }}
        />
      ))}
      {/* The page ground fading down into the colour. */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-background from-0% via-background/20 via-45% to-transparent to-75%" />
    </div>
  );
}
