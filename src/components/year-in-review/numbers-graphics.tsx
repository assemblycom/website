import { Fragment } from "react";
import { cn } from "@/lib/utils";
import {
  WORLD_DOT_CODE_LENGTH,
  WORLD_DOTS,
} from "@/components/year-in-review/world-dots";

// The year-in-numbers graphics: plain bar charts in the site's own type, and
// a dotted world map drawn in SVG on the same gray card.
// Every graphic sits on the same gray card as the spotlight pictures, with no
// outline.
const FRAME = "rounded-lg bg-[var(--surface)]";
const MONO_FONT = "var(--font-diatype-mono), ui-monospace, monospace";
const STROKE = 1.25;

function Panel({
  ratio,
  view,
  label,
  className,
  children,
}: {
  ratio: string;
  view: [number, number];
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <figure
      className={cn(
        "relative w-full overflow-hidden text-foreground",
        FRAME,
        ratio,
        className,
      )}
    >
      <svg
        viewBox={`0 0 ${view[0]} ${view[1]}`}
        className="absolute inset-0 h-full w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth={STROKE}
        role="img"
        aria-label={label}
        style={{ fontFamily: MONO_FONT }}
      >
        {children}
      </svg>
    </figure>
  );
}

/* Apps built: each month's running total as a plain bar chart in the site's
   own type, value over each bar and months under the baseline. Bars turn
   black from the month the app builder opened to everyone. Monthly totals
   are placeholders that end on the published 6,700+ until the real figures
   are in. */
// A light halftone for the months before the builder opened, drawn in the
// bar's text color so it follows light and dark mode.
const DOT_SHADING = {
  backgroundImage: "radial-gradient(currentColor 0.8px, transparent 1.1px)",
  backgroundSize: "4px 4px",
  // Whole dots only: spread the tiles to fill the bar instead of clipping
  // the last row and column.
  backgroundRepeat: "space",
  // Centered, so a bar only one row tall keeps its dots in the middle rather
  // than against the top, and inset from the outline at the ends.
  backgroundPosition: "center",
  backgroundOrigin: "content-box",
};
const APPS_BY_MONTH = [
  120, 260, 450, 640, 860, 1100, 1400, 2300, 3400, 4500, 5600, 6700,
];
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const OPENED_MONTH = 7;
// Headroom over the tallest bar for its value label.
const APPS_SCALE = 7800;

export function AppsGrowthDrawing({ className }: { className?: string }) {
  const last = APPS_BY_MONTH.length - 1;
  const total = APPS_BY_MONTH[last].toLocaleString("en-US");

  return (
    <figure
      role="img"
      aria-label={`Apps built on Assembly grew through the year to ${total}+, climbing faster after the app builder opened to everyone in August`}
      className={cn(
        "flex aspect-[16/9] w-full flex-col p-5 md:p-8",
        FRAME,
        className,
      )}
    >
      <div aria-hidden className="flex min-h-0 flex-1 gap-1.5 md:gap-3">
        {APPS_BY_MONTH.map((apps, m) => (
          <div
            key={MONTHS[m]}
            className="flex flex-1 flex-col items-center justify-end"
          >
            <span
              className={cn(
                "mb-1.5 text-[11px] text-muted-foreground",
                m === last ? "block" : "hidden md:block",
              )}
            >
              {apps.toLocaleString("en-US")}
            </span>
            <div
              className={cn(
                "w-full rounded-[2px]",
                m >= OPENED_MONTH
                  ? "bg-foreground"
                  : "bg-foreground/[0.06] px-px text-foreground/40",
              )}
              style={{
                height: `${(apps / APPS_SCALE) * 100}%`,
                ...(m < OPENED_MONTH && DOT_SHADING),
              }}
            />
          </div>
        ))}
      </div>
      <div aria-hidden className="mt-2 flex gap-1.5 md:gap-3">
        {MONTHS.map((month) => (
          <span
            key={month}
            className="flex-1 text-center text-[10px] text-muted-foreground md:text-xs"
          >
            {month}
          </span>
        ))}
      </div>
    </figure>
  );
}

/* Countries: a dotted world map where a dot's size shows how many active
   users its country had, like a halftone. Tiers follow the top ten countries
   by active users; every other country gets the smallest dot. */
// Tier per ISO numeric country code; 1 is the smallest dot.
const SIGNUP_TIERS: Record<string, number> = {
  "840": 5, // United States, 53.6k
  "124": 4, // Canada, 9.4k
  "702": 4, // Singapore, 8.2k
  "356": 3, // India, 5.5k
  "036": 3, // Australia, 4.7k
  "826": 3, // United Kingdom, 4.2k
  "372": 3, // Ireland, 3.2k
  "156": 2, // China, 2.3k
  "608": 2, // Philippines, 1.2k
  "586": 2, // Pakistan, 1.2k
};
const DEFAULT_TIER = 1;
// Singapore falls between grid points, so it gets one dot on the nearest
// sea cell, keyed by row and column.
const EXTRA_DOTS: Record<string, string> = { "25-95": "702" };
const SIGNUP_COUNTRIES = 161;
const BUILDER_COUNTRIES = 121;
const TIER_RADIUS = [0, 1.1, 1.6, 2.2, 2.9, 3.6];
const COLS = WORLD_DOTS[0].length / WORLD_DOT_CODE_LENGTH;
const M_VIEW: [number, number] = [960, 411];
// The frame is cut close to the map's own wide shape, so the map fills it with
// an even margin all round instead of empty bands above and below.
const M_PAD = 40;
const M_GAP = (M_VIEW[0] - 2 * M_PAD) / (COLS - 1);
const M_LEFT = (M_VIEW[0] - (COLS - 1) * M_GAP) / 2;
const M_TOP = (M_VIEW[1] - (WORLD_DOTS.length - 1) * M_GAP) / 2;
// A key in the empty corner below the Pacific: each tier's rough share of
// signups. The shares are placeholders like the rest of
// the figures until per-country counts are in.
const M_KEY = [
  { share: "45%", name: "US" },
  { share: "15%", name: "UK" },
  { share: "40%", name: "Other" },
];
const M_KEY_X = M_PAD;
const M_KEY_TOP = 326;
const M_KEY_ROW = 24;
const M_KEY_TEXT = 15;

export function CountriesDrawing({ className }: { className?: string }) {
  return (
    <Panel
      ratio="aspect-[21/9]"
      view={M_VIEW}
      label={`${SIGNUP_COUNTRIES} countries signed up for Assembly this year and people in ${BUILDER_COUNTRIES} of them built apps, most from the US, Canada, Australia and the UK`}
      className={className}
    >
      <g stroke="none">
        {WORLD_DOTS.flatMap((row, r) =>
          Array.from({ length: COLS }, (_, c) => {
            const code = row.slice(
              c * WORLD_DOT_CODE_LENGTH,
              (c + 1) * WORLD_DOT_CODE_LENGTH,
            );
            const country = code === "..." ? EXTRA_DOTS[`${r}-${c}`] : code;
            if (!country) return null;
            return (
              <circle
                key={`${r}-${c}`}
                cx={M_LEFT + c * M_GAP}
                cy={M_TOP + r * M_GAP}
                r={TIER_RADIUS[SIGNUP_TIERS[country] ?? DEFAULT_TIER]}
                fill="currentColor"
              />
            );
          }),
        )}
      </g>
      <g stroke="none">
        {M_KEY.map((k, i) => (
          <text
            key={k.name}
            x={M_KEY_X}
            y={M_KEY_TOP + i * M_KEY_ROW + M_KEY_TEXT / 3}
            fontSize={M_KEY_TEXT}
            fontFamily={SANS_FONT}
            fill="var(--muted-foreground)"
          >
            {k.name} – <tspan fill="var(--foreground)">{k.share}</tspan>
          </text>
        ))}
      </g>
    </Panel>
  );
}

/* Templates: a ring split into the top five templates' shares of installs,
   each segment a rounded block with a gap around it. Onboarding is black and
   the rest step down through grays by size. Each segment's install count sits
   outside on an underlined leader line, and a legend under the ring names
   them. Counts, not shares, since the ring only splits these five. */
const TEMPLATES = [
  { name: "Onboarding", value: 561 },
  { name: "Project Tracker", value: 468 },
  { name: "Proposals", value: 348 },
  { name: "Documents", value: 302 },
  { name: "Intake", value: 279 },
];
const P_VIEW: [number, number] = [960, 540];
const P_CX = 480;
const P_CY = 262;
const P_R_OUT = 150;
const P_R_IN = 128;
// Space between segments, measured along the ring's middle.
const P_GAP = 10;
// Corner rounding: each segment is drawn this much inside its true edge and
// then stroked back out with round joins.
const P_CORNER = 3;
// Leader lines leave the ring, bend, then run out to the number's underline.
const P_LEADER = 26;
const P_LINE_END = 280;
const P_NUMBER = 24;
const P_LEGEND_Y = 500;
const P_LEGEND_TEXT = 15;
const P_LEGEND_DOT = 5;
// Fill per segment, largest first: black for the leader, then lighter grays.
const P_TONES = [1, 0.42, 0.3, 0.2, 0.12];
const SANS_FONT = "var(--font-pp-mori), system-ui, sans-serif";
// Solid mixes of ink into the card gray, so a segment's rounding stroke and
// its fill don't stack into a darker edge the way two translucent layers do.
const toneColor = (tone: number) =>
  `color-mix(in srgb, var(--foreground) ${tone * 100}%, var(--surface))`;

const polar = (angle: number, radius: number) => ({
  x: P_CX + radius * Math.sin(angle),
  y: P_CY - radius * Math.cos(angle),
});

function ringSegment(start: number, end: number) {
  const out = P_R_OUT - P_CORNER;
  const inn = P_R_IN + P_CORNER;
  const large = end - start > Math.PI ? 1 : 0;
  const a = polar(start, out);
  const b = polar(end, out);
  const c = polar(end, inn);
  const d = polar(start, inn);
  return `M${a.x} ${a.y} A${out} ${out} 0 ${large} 1 ${b.x} ${b.y} L${c.x} ${c.y} A${inn} ${inn} 0 ${large} 0 ${d.x} ${d.y} Z`;
}

const TEMPLATES_TOTAL = TEMPLATES.reduce((sum, t) => sum + t.value, 0);
const P_GAP_ANGLE = (P_GAP + 2 * P_CORNER) / ((P_R_OUT + P_R_IN) / 2);
// Segments run clockwise from twelve o'clock, so each starts where the last
// ended.
let start = 0;
const TEMPLATE_SLICES = TEMPLATES.map((t, i) => {
  const end = start + (t.value / TEMPLATES_TOTAL) * 2 * Math.PI;
  const mid = (start + end) / 2;
  const right = Math.sin(mid) >= 0;
  const edge = polar(mid, (P_R_OUT + P_R_IN) / 2);
  const elbow = polar(mid, P_R_OUT + P_LEADER);
  const slice = {
    ...t,
    tone: P_TONES[i],
    path: ringSegment(start + P_GAP_ANGLE / 2, end - P_GAP_ANGLE / 2),
    edge,
    elbow,
    right,
    lineEnd: P_CX + (right ? P_LINE_END : -P_LINE_END),
  };
  start = end;
  return slice;
});
// The legend's items, spaced by their names' rough widths so the row centers.
const P_LEGEND_GAP = 28;
const legendWidth = (name: string) =>
  P_LEGEND_DOT * 2 + 10 + name.length * P_LEGEND_TEXT * 0.5;
const P_LEGEND_TOTAL =
  TEMPLATES.reduce((sum, t) => sum + legendWidth(t.name), 0) +
  P_LEGEND_GAP * (TEMPLATES.length - 1);
let legendX = P_CX - P_LEGEND_TOTAL / 2;
const P_LEGEND = TEMPLATE_SLICES.map((s) => {
  const item = { name: s.name, tone: s.tone, x: legendX };
  legendX += legendWidth(s.name) + P_LEGEND_GAP;
  return item;
});

export function TemplatesDrawing({ className }: { className?: string }) {
  return (
    <Panel
      ratio="aspect-[16/9]"
      view={P_VIEW}
      label="Most installed templates: Onboarding 561, Project Tracker 468, Proposals 348, Documents 302, Intake 279"
      className={className}
    >
      {TEMPLATE_SLICES.map((s) => (
        <path
          key={`${s.name}-segment`}
          d={s.path}
          style={{ fill: toneColor(s.tone), stroke: toneColor(s.tone) }}
          strokeWidth={P_CORNER * 2}
          strokeLinejoin="round"
        />
      ))}
      <g stroke="var(--muted-foreground)" strokeOpacity={0.6} strokeWidth={1}>
        {TEMPLATE_SLICES.map((s) => (
          <polyline
            key={`${s.name}-leader`}
            points={`${s.edge.x},${s.edge.y} ${s.elbow.x},${s.elbow.y} ${s.lineEnd},${s.elbow.y}`}
          />
        ))}
      </g>
      <g stroke="none" fill="currentColor" fontFamily={SANS_FONT}>
        {TEMPLATE_SLICES.map((s) => (
          <text
            key={`${s.name}-count`}
            x={s.lineEnd}
            y={s.elbow.y - 9}
            textAnchor={s.right ? "end" : "start"}
            fontSize={P_NUMBER}
          >
            {s.value}
          </text>
        ))}
        {P_LEGEND.map((l) => (
          <g key={`${l.name}-legend`}>
            <circle
              cx={l.x + P_LEGEND_DOT}
              cy={P_LEGEND_Y}
              r={P_LEGEND_DOT}
              style={{ fill: toneColor(l.tone) }}
            />
            <text
              x={l.x + P_LEGEND_DOT * 2 + 10}
              y={P_LEGEND_Y + P_LEGEND_TEXT / 3}
              fontSize={P_LEGEND_TEXT}
            >
              {l.name}
            </text>
          </g>
        ))}
      </g>
    </Panel>
  );
}

/* The longest app builder conversation against the runner-up, as two
   strips of dots whose lengths compare like bars, the longest in black. Each
   strip is rounded to whole columns so both end on a clean edge; the exact
   counts sit beside them. */
const CONVERSATIONS = [
  { name: "Longest chat", value: 1086 },
  { name: "Second longest", value: 911 },
];
const MESSAGES_PER_DOT = 10;
const DOT_ROWS = 3;
const DOT_GAP = 10;
const DOT_R = 2.4;
const DOT_COLS = CONVERSATIONS.map((c) =>
  Math.round(c.value / MESSAGES_PER_DOT / DOT_ROWS),
);
const DOT_COLS_MAX = Math.max(...DOT_COLS);
// The longest strip's share of its row, leaving room for "1,086 messages"
// so neither strip gets squeezed out of proportion.
const DOT_STRIP_MAX = 75;

export function ConversationDrawing({ className }: { className?: string }) {
  return (
    <figure
      role="img"
      aria-label="The longest app builder conversation ran to 1,086 messages; the runner-up was 911"
      className={cn(
        "grid w-full grid-cols-[auto_1fr] items-center gap-x-3 gap-y-4 p-5 md:gap-x-4 md:gap-y-6 md:p-8",
        FRAME,
        className,
      )}
    >
      {CONVERSATIONS.map((c, i) => {
        const cols = DOT_COLS[i];
        return (
          <Fragment key={c.name}>
            <span
              aria-hidden
              className="text-[10px] text-muted-foreground md:text-xs"
            >
              {c.name}
            </span>
            <div aria-hidden className="flex items-center gap-2 md:gap-3">
              {/* Same viewBox units per column in both strips, so widths
                  as a share of the longest keep the dots the same size. */}
              <svg
                viewBox={`0 0 ${cols * DOT_GAP} ${DOT_ROWS * DOT_GAP}`}
                style={{ width: `${(cols / DOT_COLS_MAX) * DOT_STRIP_MAX}%` }}
                className={cn(
                  "shrink-0",
                  i === 0 ? "text-foreground" : "text-foreground/25",
                )}
              >
                {Array.from({ length: cols * DOT_ROWS }, (_, d) => (
                  <circle
                    key={d}
                    cx={Math.floor(d / DOT_ROWS) * DOT_GAP + DOT_GAP / 2}
                    cy={(d % DOT_ROWS) * DOT_GAP + DOT_GAP / 2}
                    r={DOT_R}
                    fill="currentColor"
                  />
                ))}
              </svg>
              <span className="text-[11px] text-muted-foreground">
                {c.value.toLocaleString("en-US")} messages
              </span>
            </div>
          </Fragment>
        );
      })}
    </figure>
  );
}
