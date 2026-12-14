import { cn } from "@/lib/utils";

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

/* Countries: one dot per country that signed up, filled where people also
   built apps, with brackets measuring the two counts. */
const SIGNUP_COUNTRIES = 161;
const BUILDER_COUNTRIES = 121;
const C_VIEW = 600;
const C_COLS = 13;
const C_GAP = 24;
const C_LEFT = 156;
const C_TOP = 150;
const C_ROWS = Math.ceil(SIGNUP_COUNTRIES / C_COLS);
const C_BOTTOM = C_TOP + (C_ROWS - 1) * C_GAP;
const C_BUILT_BOTTOM =
  C_TOP + (Math.ceil(BUILDER_COUNTRIES / C_COLS) - 1) * C_GAP;

export function CountriesDrawing({ className }: { className?: string }) {
  return (
    <Panel
      ratio="aspect-square"
      view={[C_VIEW, C_VIEW]}
      label="161 countries signed up for Assembly this year, and people in 121 of them built apps"
      className={className}
    >
      {Array.from({ length: SIGNUP_COUNTRIES }, (_, i) => {
        const cx = C_LEFT + (i % C_COLS) * C_GAP;
        const cy = C_TOP + Math.floor(i / C_COLS) * C_GAP;
        return i < BUILDER_COUNTRIES ? (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={5}
            fill="currentColor"
            stroke="none"
          />
        ) : (
          <circle key={i} cx={cx} cy={cy} r={4.5} />
        );
      })}

      {/* Right bracket: every country that joined. */}
      <g stroke="var(--muted-foreground)">
        <line x1={480} x2={480} y1={C_TOP} y2={C_BOTTOM} />
        <line x1={474} x2={486} y1={C_TOP} y2={C_TOP} />
        <line x1={474} x2={486} y1={C_BOTTOM} y2={C_BOTTOM} />
        <line x1={466} x2={480} y1={C_TOP} y2={C_TOP} strokeDasharray="2 3" />
      </g>
      <Label x={496} y={C_TOP + 4} size={13}>
        161
      </Label>
      <Label x={496} y={C_TOP + 22} size={13} muted>
        joined
      </Label>

      {/* Left bracket: the countries where people built apps. */}
      <g stroke="var(--muted-foreground)">
        <line x1={120} x2={120} y1={C_TOP} y2={C_BUILT_BOTTOM} />
        <line x1={114} x2={126} y1={C_TOP} y2={C_TOP} />
        <line x1={114} x2={126} y1={C_BUILT_BOTTOM} y2={C_BUILT_BOTTOM} />
      </g>
      <Label x={104} y={C_BUILT_BOTTOM - 14} size={13} anchor="end">
        121
      </Label>
      <Label x={104} y={C_BUILT_BOTTOM + 4} size={13} anchor="end" muted>
        built apps
      </Label>

      {/* A ring round the first dots, where most signups came from. */}
      <circle
        cx={C_LEFT + 1.5 * C_GAP}
        cy={C_TOP}
        r={44}
        strokeDasharray="3 4"
      />
      <line
        x1={C_LEFT + 1.5 * C_GAP}
        x2={C_LEFT + 1.5 * C_GAP}
        y1={C_TOP - 44}
        y2={84}
      />
      <circle
        cx={C_LEFT + 1.5 * C_GAP}
        cy={84}
        r={3}
        fill="currentColor"
        stroke="none"
      />
      <Label x={C_LEFT + 1.5 * C_GAP + 12} y={88} size={13}>
        Most from US, CA, AU, GB
      </Label>

      <line x1={C_LEFT} x2={C_LEFT + (C_COLS - 1) * C_GAP} y1={500} y2={500} />
      <line x1={C_LEFT} x2={C_LEFT} y1={494} y2={506} />
      <line
        x1={C_LEFT + (C_COLS - 1) * C_GAP}
        x2={C_LEFT + (C_COLS - 1) * C_GAP}
        y1={494}
        y2={506}
      />
      <Label x={C_VIEW / 2} y={528} size={13} anchor="middle" muted>
        One dot per country
      </Label>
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
