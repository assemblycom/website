import { GoogleIcon } from "@/components/ui/google-icon";
import {
  MOCK_MICRO,
  MOCK_PRIMARY,
  MOCK_SECONDARY,
} from "@/components/ui/mock-type";

// ─────────────────────────────────────────────────────────────────────────
// V4 — ONE PLACE FOR EACH CLIENT. Fieldstone's own front door: its brand
// panel on the left and the sign-in on the right. The problem section above
// shows a pile of other vendors' sign-ins; this is the one that replaces
// them, in the practice's colour, with its mark.
//
// The brand panel wears the hero's stone with the mark large in its centre,
// so the sign-in and the portal behind it read as one practice. On phones the
// panel drops out and the form takes the whole window. Static and decorative.
// ─────────────────────────────────────────────────────────────────────────

const LINE = "border-[var(--mock-line)]";
const INK = "text-[color:var(--mock-ink)]";
const SOFT = "text-[color:var(--mock-ink-soft)]";
/** The panel's ground: soft warm lights (sand, taupe, pale stone) on the
    hero sidebar's stone, so the sign-in reads as Fieldstone's own. The flat
    slate it replaced read as dull. */
/** A light with a flat top and an eased falloff: a plain two-stop radial
    peaks to a point, and the centre of each circle showed. */
const light = (shape: string, rgb: string, a: number) =>
  `radial-gradient(${shape}, rgba(${rgb},${a}) 0%, rgba(${rgb},${a * 0.9}) 25%, rgba(${rgb},${a * 0.55}) 45%, rgba(${rgb},${a * 0.2}) 62%, transparent 80%)`;

const GLOW = [
  light("ellipse 80% 70% at 15% 95%", "150,132,116", 0.45),
  light("ellipse 85% 80% at 30% 25%", "200,170,140", 0.4),
  light("ellipse 90% 85% at 90% 75%", "92,76,66", 0.6),
  light("ellipse 70% 65% at 85% 5%", "225,205,180", 0.28),
  "linear-gradient(160deg, #3D3530, #29231f)",
].join(", ");

/** Tileable grey noise, the same grain the build cards use. */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/**
 * The panel's texture: a field of horizontal bars in columns, each bar's
 * thickness set by a slow wave plus a little noise, so it reads as a coarse
 * scanned image with darker and lighter regions rather than as static. Drawn
 * once from a fixed seed, so server and client lay out the same field and
 * nothing shifts on hydration.
 */
function seeded(seed: number) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const COLS = 20;
const ROWS = 64;
const W = 400;
const H = 440;

const BARS = (() => {
  const rand = seeded(11);
  const cw = W / COLS;
  const rh = H / ROWS;
  const out: { x: number; y: number; w: number; h: number }[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const wave =
        0.5 +
        0.3 * Math.sin(c * 0.55 + r * 0.09) +
        0.2 * Math.cos(r * 0.21 - c * 0.3);
      const v = wave + (rand() - 0.5) * 0.7;
      // Four weights, from none to a full band, so neighbours merge into
      // blocks where the wave is high.
      const k = v < 0.3 ? 0 : v < 0.55 ? 0.3 : v < 0.8 ? 0.6 : 1;
      if (!k) continue;
      const h = Math.max(1, rh * k);
      out.push({
        x: +(c * cw).toFixed(1),
        y: +(r * rh + (rh - h) / 2).toFixed(1),
        w: +(cw - 1).toFixed(1),
        h: +h.toFixed(1),
      });
    }
  }
  return out;
})();

function BarField() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <g fill="#fff" opacity="0.14" style={{ mixBlendMode: "overlay" }}>
        {BARS.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} />
        ))}
      </g>
    </svg>
  );
}

export function ConsultingSignInVisual() {
  return (
    <div
      aria-hidden
      className={`flex h-full flex-col overflow-hidden rounded-t-xl border border-b-0 bg-[var(--mock-window)] ${LINE}`}
    >
      <div className="flex min-h-0 flex-1">
        {/* The practice's panel. */}
        <div
          className="relative flex w-1/2 shrink-0 items-center overflow-hidden justify-center text-white max-md:hidden"
          style={{ background: "#3D3530" }}
        >
          {/* Blurred past the panel's edges, so the lights melt together and
              no centre or rim reads. */}
          <div
            className="pointer-events-none absolute -inset-[15%] blur-[48px]"
            style={{ background: GLOW }}
          />
          <BarField />
          {/* Grain over everything, so it reads as a surface, not a flat vector. */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.45] mix-blend-overlay"
            style={{ backgroundImage: GRAIN, backgroundSize: "160px 160px" }}
          />
        </div>

        {/* The sign-in. */}
        <div className="flex min-w-0 flex-1 items-center justify-center px-6 py-8">
          <div className="flex w-full max-w-[280px] flex-col gap-4">
            {/* Above the mock scale's title on purpose: on a sign-in the
                heading is the screen's one big line, and at 13.5px it read as
                a label over the buttons. */}
            <span className={`pb-1 text-center ${INK} text-[17px] leading-[1.25]`}>
              Sign in to Fieldstone
            </span>

            <span
              className={`flex h-[32px] items-center justify-center gap-2 rounded-[4px] border ${LINE} [[data-theme=dark]_&]:border-[var(--mock-well-3)] ${INK} ${MOCK_PRIMARY} [[data-theme=dark]_&]:bg-[var(--mock-well)]`}
            >
              <GoogleIcon className="size-[12px]" />
              Continue with Google
            </span>

            <span className={`flex items-center gap-2 ${SOFT} ${MOCK_MICRO}`}>
              <span className="h-px flex-1 bg-[var(--mock-line)]" />
              or
              <span className="h-px flex-1 bg-[var(--mock-line)]" />
            </span>

            <span className="flex flex-col gap-1.5">
              <span className={`${INK} ${MOCK_SECONDARY}`}>Email</span>
              <span
                className={`flex h-[32px] items-center rounded-[4px] border ${LINE} [[data-theme=dark]_&]:border-[var(--mock-well-3)] px-2.5 ${INK} ${MOCK_PRIMARY}`}
              >
                dana@kestrellogistics.com
                <span className="ml-px inline-block h-[11px] w-px animate-caret bg-[var(--mock-ink)] motion-reduce:animate-none" />
              </span>
            </span>

            <span
              // Fieldstone's stone in light; in dark it sinks into the panel, so
              // it takes the near-white CTA like the rest of the dark mock UI.
              className={`flex h-[32px] items-center justify-center rounded-[4px] bg-[#3D3530] text-white [[data-theme=dark]_&]:bg-[var(--mock-well-3)] [[data-theme=dark]_&]:text-[color:var(--mock-ink)] ${MOCK_PRIMARY}`}
            >
              Email me a sign-in link
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
