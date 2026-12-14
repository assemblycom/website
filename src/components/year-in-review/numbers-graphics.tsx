import { cn } from "@/lib/utils";
import { WORLD_DOTS } from "@/components/year-in-review/world-dots";

// The year-in-numbers drawings, in the same hand as the numbers loop: thin
// strokes on the gray card, dots for counts, dashed guides and mono labels.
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
        "relative w-full overflow-hidden rounded-lg bg-[var(--surface)] text-foreground",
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

function Label({
  x,
  y,
  size,
  muted,
  anchor = "start",
  children,
}: {
  x: number;
  y: number;
  size: number;
  muted?: boolean;
  anchor?: "start" | "middle" | "end";
  children: React.ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor={anchor}
      stroke="none"
      fill={muted ? "var(--muted-foreground)" : "currentColor"}
    >
      {children}
    </text>
  );
}

// A seeded hash, so the scattered dots land in the same places on the server
// and the client.
function random(i: number, salt: number) {
  let h = (i + 1) * 374761393 + salt * 668265263;
  h = (h ^ (h >>> 13)) * 1274126177;
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

/* Apps built: the year's running total as one line, with the month the app
   builder opened to everyone marked where the line turns steeper. Monthly
   totals are placeholders that end on the published 6,700+ until the real
   figures are in. */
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
const G_VIEW: [number, number] = [960, 540];
const G_LEFT = 52;
const G_RIGHT = 848;
const G_TOP = 110;
const G_BOTTOM = 440;
const G_MAX = 7000;
const G_GRID = [0, 2000, 4000, 6000];
// A step above the other drawings' labels: this chart is read for its
// numbers, and at the column's width 13 came out near 9px.
const G_TEXT = 16;
// The axis numbers right-align on this edge so their digits line up.
const G_AXIS_X = 900;
const gx = (month: number) =>
  G_LEFT + (month / (APPS_BY_MONTH.length - 1)) * (G_RIGHT - G_LEFT);
const gy = (apps: number) => G_BOTTOM - (apps / G_MAX) * (G_BOTTOM - G_TOP);

export function AppsGrowthDrawing({ className }: { className?: string }) {
  const points = APPS_BY_MONTH.map((apps, m) => `${gx(m)},${gy(apps)}`);
  const last = APPS_BY_MONTH.length - 1;
  const total = APPS_BY_MONTH[last];

  return (
    <Panel
      ratio="aspect-video"
      view={G_VIEW}
      label={`Apps built on Assembly grew through the year to ${total.toLocaleString("en-US")}+, climbing faster after the app builder opened to everyone in August`}
      className={className}
    >
      {G_GRID.map((apps) => (
        <g key={apps}>
          <line
            x1={G_LEFT}
            x2={G_RIGHT}
            y1={gy(apps)}
            y2={gy(apps)}
            stroke="var(--muted-foreground)"
            strokeOpacity={apps === 0 ? 0.6 : 0.3}
            strokeDasharray={apps === 0 ? undefined : "2 4"}
          />
          <Label x={G_AXIS_X} y={gy(apps) + 5} size={G_TEXT} anchor="end" muted>
            {apps.toLocaleString("en-US")}
          </Label>
        </g>
      ))}

      {MONTHS.map((month, m) => (
        <Label
          key={month}
          x={gx(m)}
          y={G_BOTTOM + 34}
          size={G_TEXT}
          anchor="middle"
          muted
        >
          {month}
        </Label>
      ))}

      <polygon
        points={[
          `${gx(0)},${G_BOTTOM}`,
          ...points,
          `${gx(last)},${G_BOTTOM}`,
        ].join(" ")}
        fill="currentColor"
        fillOpacity={0.05}
        stroke="none"
      />

      {/* Where the app builder opened to everyone. */}
      <line
        x1={gx(OPENED_MONTH)}
        x2={gx(OPENED_MONTH)}
        y1={G_TOP - 24}
        y2={G_BOTTOM}
        stroke="var(--muted-foreground)"
        strokeDasharray="2 4"
      />
      <Label
        x={gx(OPENED_MONTH)}
        y={G_TOP - 38}
        size={G_TEXT}
        anchor="middle"
        muted
      >
        App builder opens
      </Label>

      <polyline points={points.join(" ")} />
      <circle
        cx={gx(last)}
        cy={gy(total)}
        r={4}
        fill="currentColor"
        stroke="none"
      />
      <Label x={gx(last) - 12} y={gy(total) - 16} size={G_TEXT} anchor="end">
        {total.toLocaleString("en-US")}+ apps
      </Label>
    </Panel>
  );
}

/* Countries: a dotted world map with the countries most signups came from
   filled in; the paragraph above it carries the counts. */
const SIGNUP_COUNTRIES = 161;
const BUILDER_COUNTRIES = 121;
const M_VIEW: [number, number] = [960, 411];
// The card is cut close to the map's own wide shape, so the map fills it with
// an even margin all round instead of empty bands above and below.
const M_PAD = 40;
const M_GAP = (M_VIEW[0] - 2 * M_PAD) / (WORLD_DOTS[0].length - 1);
const M_LEFT = (M_VIEW[0] - (WORLD_DOTS[0].length - 1) * M_GAP) / 2;
const M_TOP = (M_VIEW[1] - (WORLD_DOTS.length - 1) * M_GAP) / 2;
const M_DOT = 2.7;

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
          Array.from(row, (cell, c) =>
            cell === "." ? null : (
              <circle
                key={`${r}-${c}`}
                cx={M_LEFT + c * M_GAP}
                cy={M_TOP + r * M_GAP}
                r={M_DOT}
                fill={cell === "x" ? "currentColor" : "var(--muted-foreground)"}
                fillOpacity={cell === "x" ? 1 : 0.35}
              />
            ),
          ),
        )}
      </g>
    </Panel>
  );
}

/* Templates: installs as rows of dots, one dot per 20 installs, read against
   a scale across the top. */
const TEMPLATES = [
  { name: "Onboarding", installs: 561 },
  { name: "Project Tracker", installs: 468 },
  { name: "Proposals", installs: 348 },
  { name: "Documents", installs: 302 },
  { name: "Intake", installs: 279 },
];
const T_VIEW: [number, number] = [960, 540];
const T_PER_DOT = 20;
const T_LEFT = 260;
const T_GAP = 20;
const T_TOP = 170;
const T_ROW = 62;
const T_SCALE = [0, 100, 200, 300, 400, 500, 600];
const tx = (installs: number) => T_LEFT + (installs / T_PER_DOT) * T_GAP;

export function TemplatesDrawing({ className }: { className?: string }) {
  return (
    <Panel
      ratio="aspect-[16/9]"
      view={T_VIEW}
      label="Most installed templates: Onboarding 561, Project Tracker 468, Proposals 348, Documents 302, Intake 279"
      className={className}
    >
      <line x1={tx(0)} x2={tx(600)} y1={110} y2={110} />
      {T_SCALE.map((n) => (
        <g key={n}>
          <line x1={tx(n)} x2={tx(n)} y1={104} y2={116} />
          <line
            x1={tx(n)}
            x2={tx(n)}
            y1={116}
            y2={T_TOP + (TEMPLATES.length - 1) * T_ROW + 24}
            stroke="var(--muted-foreground)"
            strokeOpacity={0.4}
            strokeDasharray="2 4"
          />
          <Label x={tx(n)} y={92} size={15} anchor="middle" muted>
            {n}
          </Label>
        </g>
      ))}
      <Label x={tx(0) - 24} y={115} size={15} anchor="end" muted>
        Installs
      </Label>

      {TEMPLATES.map((t, row) => {
        const y = T_TOP + row * T_ROW;
        const dots = Math.round(t.installs / T_PER_DOT);
        return (
          <g key={t.name}>
            <Label x={tx(0) - 24} y={y + 5} size={17} anchor="end">
              {t.name}
            </Label>
            {Array.from({ length: dots }, (_, i) => (
              <circle
                key={i}
                cx={tx(0) + T_GAP / 2 + i * T_GAP}
                cy={y}
                r={row === 0 ? 7 : 6}
                fill={row === 0 ? "currentColor" : "none"}
                stroke={row === 0 ? "none" : "currentColor"}
              />
            ))}
            <Label x={tx(t.installs) + 22} y={y + 5} size={17} muted>
              {t.installs}
            </Label>
          </g>
        );
      })}
      <Label x={tx(0)} y={T_VIEW[1] - 40} size={15} muted>
        One dot per 20 installs
      </Label>
    </Panel>
  );
}

/* The longest app builder conversation: one dot per message, packed into a
   band that loosens toward the end, with the runner-up marked on the way. */
const LONGEST = 1086;
const RUNNER_UP = 911;
const L_VIEW: [number, number] = [960, 540];
const L_ROWS = 10;
const L_LEFT = 80;
const L_RIGHT = 880;
const L_TOP = 210;
const L_ROW = 12;
const L_COLS = Math.ceil(LONGEST / L_ROWS);
const L_STEP = (L_RIGHT - L_LEFT) / L_COLS;
// The last stretch scatters, the way a long conversation trails off.
const L_LOOSE_FROM = 1000;
const lx = (message: number) => L_LEFT + (message / L_ROWS) * L_STEP;

export function ConversationDrawing({ className }: { className?: string }) {
  const bandBottom = L_TOP + (L_ROWS - 1) * L_ROW;
  return (
    <Panel
      ratio="aspect-[16/9]"
      view={L_VIEW}
      label="The longest app builder conversation ran to 1,086 messages; the runner-up was 911"
      className={className}
    >
      {Array.from({ length: LONGEST }, (_, i) => {
        const col = Math.floor(i / L_ROWS);
        const row = i % L_ROWS;
        let cx = L_LEFT + col * L_STEP;
        let cy = L_TOP + row * L_ROW;
        if (i >= L_LOOSE_FROM) {
          const loose = (i - L_LOOSE_FROM) / (LONGEST - L_LOOSE_FROM);
          cx += (random(i, 1) - 0.5) * 24 * loose;
          cy += (random(i, 2) - 0.5) * 40 * loose;
        }
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={2.4}
            fill="currentColor"
            stroke="none"
          />
        );
      })}

      {/* Scale under the band, arrowed at both ends. */}
      <line
        x1={L_LEFT - 20}
        x2={L_RIGHT + 30}
        y1={bandBottom + 60}
        y2={bandBottom + 60}
      />
      <path
        d={`M${L_LEFT - 12} ${bandBottom + 55} L${L_LEFT - 20} ${bandBottom + 60} L${L_LEFT - 12} ${bandBottom + 65}`}
      />
      <path
        d={`M${L_RIGHT + 22} ${bandBottom + 55} L${L_RIGHT + 30} ${bandBottom + 60} L${L_RIGHT + 22} ${bandBottom + 65}`}
      />
      {[0, 250, 500, 750, 1000].map((n) => (
        <g key={n}>
          <line
            x1={lx(n)}
            x2={lx(n)}
            y1={L_TOP - 40}
            y2={bandBottom + 60}
            stroke="var(--muted-foreground)"
            strokeOpacity={0.4}
            strokeDasharray="2 4"
          />
          <Label x={lx(n)} y={L_TOP - 52} size={15} anchor="middle" muted>
            {n === 0 ? "0" : n.toLocaleString("en-US")}
          </Label>
        </g>
      ))}

      {/* The runner-up, marked where it would have stopped. */}
      <line
        x1={lx(RUNNER_UP)}
        x2={lx(RUNNER_UP)}
        y1={L_TOP - 12}
        y2={bandBottom + 110}
        strokeDasharray="3 4"
      />
      <circle
        cx={lx(RUNNER_UP)}
        cy={bandBottom + 110}
        r={3}
        fill="currentColor"
        stroke="none"
      />
      <Label
        x={lx(RUNNER_UP) - 12}
        y={bandBottom + 114}
        size={15}
        anchor="end"
        muted
      >
        911, runner-up
      </Label>

      <line x1={lx(LONGEST)} x2={lx(LONGEST)} y1={L_TOP - 12} y2={110} />
      <circle
        cx={lx(LONGEST)}
        cy={110}
        r={3}
        fill="currentColor"
        stroke="none"
      />
      <Label x={lx(LONGEST) - 12} y={104} size={17} anchor="end">
        1,086 messages
      </Label>
      <Label x={lx(LONGEST) - 12} y={126} size={15} anchor="end" muted>
        The longest conversation
      </Label>

      <Label x={L_LEFT} y={L_VIEW[1] - 40} size={15} muted>
        One dot per message
      </Label>
    </Panel>
  );
}
