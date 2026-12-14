import { Fragment } from "react";
import { cn } from "@/lib/utils";
import {
  WORLD_DOT_CODE_LENGTH,
  WORLD_DOTS,
} from "@/components/year-in-review/world-dots";

// The year-in-numbers graphics: plain bar charts in the site's own type, and
// a dotted world map drawn in SVG on the same gray card.
// Every graphic sits in the same outlined frame: a hairline in the site's
// border color instead of a filled card.
const FRAME = "rounded-lg border border-border";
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
                m >= OPENED_MONTH ? "bg-foreground" : "bg-foreground/20",
              )}
              style={{ height: `${(apps / APPS_SCALE) * 100}%` }}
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

/* Countries: a dotted world map where a dot's size shows how many signups
   its country had, like a halftone. Only the leading countries are known so
   far; every other country gets the base size until per-country counts are
   in. */
// Tier per ISO numeric country code; 1 is the smallest dot.
const SIGNUP_TIERS: Record<string, number> = {
  "840": 5, // United States
  "124": 4, // Canada
  "036": 4, // Australia
  "826": 4, // United Kingdom
};
const DEFAULT_TIER = 2;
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
            if (code === "...") return null;
            return (
              <circle
                key={`${r}-${c}`}
                cx={M_LEFT + c * M_GAP}
                cy={M_TOP + r * M_GAP}
                r={TIER_RADIUS[SIGNUP_TIERS[code] ?? DEFAULT_TIER]}
                fill="currentColor"
              />
            );
          }),
        )}
      </g>
    </Panel>
  );
}

/* Horizontal bars in the same plain style as the apps chart: the label on
   the left, the value after the bar, and the first row in black. */
// Room past the longest bar for its value, as a share of that bar.
const BAR_VALUE_ROOM = 1.08;

function HorizontalBars({
  rows,
  label,
  className,
}: {
  rows: { name: string; value: number }[];
  label: string;
  className?: string;
}) {
  const scale = Math.max(...rows.map((r) => r.value)) * BAR_VALUE_ROOM;
  return (
    <figure
      role="img"
      aria-label={label}
      className={cn(
        "grid w-full grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 p-5 md:gap-x-4 md:gap-y-5 md:p-8",
        FRAME,
        className,
      )}
    >
      {rows.map((r, i) => (
        <Fragment key={r.name}>
          <span
            aria-hidden
            className="text-[10px] text-muted-foreground md:text-xs"
          >
            {r.name}
          </span>
          <div aria-hidden className="flex items-center gap-2">
            <div
              className={cn(
                "h-4 rounded-[2px] md:h-7",
                i === 0 ? "bg-foreground" : "bg-foreground/20",
              )}
              style={{ width: `${(r.value / scale) * 100}%` }}
            />
            <span className="text-[11px] text-muted-foreground">
              {r.value.toLocaleString("en-US")}
            </span>
          </div>
        </Fragment>
      ))}
    </figure>
  );
}

/* Templates: a radial pie. Each slice's angle is its share of the top five's
   installs, and its fill reaches out from the center in step with its
   installs, so Onboarding fills to the rim in black and the rest stop short
   in gray, as in the other charts. Labels give install counts, not shares, since the pie
   only splits these five. */
const TEMPLATES = [
  { name: "Onboarding", value: 561 },
  { name: "Project Tracker", value: 468 },
  { name: "Proposals", value: 348 },
  { name: "Documents", value: 302 },
  { name: "Intake", value: 279 },
];
const P_VIEW: [number, number] = [960, 540];
const P_CX = 480;
const P_CY = 270;
const P_R = 210;
const P_LEADER = 30;
const P_ELBOW = 22;
const P_TEXT = 22;
const SANS_FONT = "var(--font-pp-mori), system-ui, sans-serif";

const polar = (angle: number, radius: number) => ({
  x: P_CX + radius * Math.sin(angle),
  y: P_CY - radius * Math.cos(angle),
});

function wedge(start: number, end: number, radius: number) {
  const from = polar(start, radius);
  const to = polar(end, radius);
  const large = end - start > Math.PI ? 1 : 0;
  return `M${P_CX} ${P_CY} L${from.x} ${from.y} A${radius} ${radius} 0 ${large} 1 ${to.x} ${to.y} Z`;
}

const TEMPLATES_TOTAL = TEMPLATES.reduce((sum, t) => sum + t.value, 0);
const TEMPLATES_MAX = Math.max(...TEMPLATES.map((t) => t.value));
// Slices run clockwise from twelve o'clock, so each starts where the last ended.
let start = 0;
const TEMPLATE_SLICES = TEMPLATES.map((t) => {
  const end = start + (t.value / TEMPLATES_TOTAL) * 2 * Math.PI;
  const mid = (start + end) / 2;
  const slice = {
    ...t,
    outline: wedge(start, end, P_R),
    fill: wedge(start, end, (t.value / TEMPLATES_MAX) * P_R),
    edge: polar(mid, P_R + 6),
    elbow: polar(mid, P_R + P_LEADER),
    right: Math.sin(mid) >= 0,
  };
  start = end;
  return slice;
});

export function TemplatesDrawing({ className }: { className?: string }) {
  return (
    <Panel
      ratio="aspect-[16/9]"
      view={P_VIEW}
      label="Most installed templates: Onboarding 561, Project Tracker 468, Proposals 348, Documents 302, Intake 279"
      className={className}
    >
      {/* Each slice's full extent, tinted, with the background showing
          through as a gap between slices. */}
      {TEMPLATE_SLICES.map((s) => (
        <path
          key={`${s.name}-rim`}
          d={s.outline}
          fill="currentColor"
          fillOpacity={0.06}
          stroke="var(--background)"
          strokeWidth={3}
          strokeLinejoin="round"
        />
      ))}
      {TEMPLATE_SLICES.map((s, i) => (
        <path
          key={s.name}
          d={s.fill}
          fill="currentColor"
          fillOpacity={i === 0 ? 1 : 0.22}
          stroke="var(--background)"
          strokeWidth={3}
          strokeLinejoin="round"
        />
      ))}
      {TEMPLATE_SLICES.map((s) => {
        const endX = s.elbow.x + (s.right ? P_ELBOW : -P_ELBOW);
        return (
          <g key={`${s.name}-label`}>
            <polyline
              points={`${s.edge.x},${s.edge.y} ${s.elbow.x},${s.elbow.y} ${endX},${s.elbow.y}`}
              stroke="var(--muted-foreground)"
              strokeOpacity={0.6}
              strokeWidth={1}
            />
            <text
              x={endX + (s.right ? 10 : -10)}
              y={s.elbow.y + P_TEXT / 3}
              textAnchor={s.right ? "start" : "end"}
              fontSize={P_TEXT}
              fontFamily={SANS_FONT}
              stroke="none"
              fill="var(--muted-foreground)"
            >
              {s.name} {s.value}
            </text>
          </g>
        );
      })}
    </Panel>
  );
}

/* The longest app builder conversation against the runner-up. */
const CONVERSATIONS = [
  { name: "Longest", value: 1086 },
  { name: "Runner-up", value: 911 },
];

export function ConversationDrawing({ className }: { className?: string }) {
  return (
    <HorizontalBars
      rows={CONVERSATIONS}
      label="The longest app builder conversation ran to 1,086 messages; the runner-up was 911"
      className={className}
    />
  );
}
