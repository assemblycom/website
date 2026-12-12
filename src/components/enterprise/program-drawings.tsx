// Section 4's line drawings, one per program, in the page's technical line
// style: currentColor strokes, solid for what is done, dotted for what is to
// come, filled dots for where the client is now.

const SVG_PROPS = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  "aria-hidden": true,
  className: "h-full w-auto max-w-full",
} as const;

const LABEL = "fill-current text-[11px]";

/** Client onboarding: six steps in order, four done. */
function OnboardingDrawing() {
  const xs = [30, 70, 110, 150, 190, 230];
  const done = 4;
  return (
    <svg viewBox="0 0 260 140" {...SVG_PROPS}>
      <path d={`M${xs[0]} 70 H${xs[done - 1]}`} className="text-foreground" />
      <path
        d={`M${xs[done - 1]} 70 H${xs[xs.length - 1]}`}
        strokeDasharray="1 4"
        strokeLinecap="round"
        className="text-muted-foreground"
      />
      {xs.map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={70}
          r={i === done - 1 ? 4.5 : 3.5}
          className={i < done ? "text-foreground" : "text-muted-foreground"}
          fill={i < done ? "currentColor" : "var(--background)"}
        />
      ))}
      <text x={xs[done - 1]} y={50} textAnchor="middle" stroke="none" className={`${LABEL} text-foreground`}>
        Approvals
      </text>
      <text x={xs[1]} y={98} textAnchor="middle" stroke="none" className={`${LABEL} text-muted-foreground`}>
        Documents
      </text>
    </svg>
  );
}

/** Partner program: many partners into one review, then out approved. */
function PartnerDrawing() {
  const partners = [30, 70, 110];
  return (
    <svg viewBox="0 0 260 140" {...SVG_PROPS}>
      {partners.map((y) => (
        <g key={y} className="text-muted-foreground">
          <path d={`M40 ${y} L130 70`} strokeDasharray="1 4" strokeLinecap="round" />
          <circle cx={40} cy={y} r={3.5} fill="var(--background)" />
        </g>
      ))}
      <g className="text-foreground">
        <path d="M130 70 H220" />
        <circle cx={130} cy={70} r={4.5} fill="currentColor" />
        <circle cx={220} cy={70} r={3.5} fill="var(--background)" />
      </g>
      <text x={130} y={50} textAnchor="middle" stroke="none" className={`${LABEL} text-foreground`}>
        Review
      </text>
      <text x={220} y={50} textAnchor="middle" stroke="none" className={`${LABEL} text-muted-foreground`}>
        Approved
      </text>
    </svg>
  );
}

/** Patient intake: the visits around one patient, the next one marked. */
function IntakeDrawing() {
  const cx = 130;
  const cy = 70;
  const r = 52;
  const visits = [200, 290, 20, 110].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  return (
    <svg viewBox="0 0 260 140" {...SVG_PROPS}>
      <circle cx={cx} cy={cy} r={r} className="text-foreground" />
      <circle
        cx={cx}
        cy={cy}
        r={30}
        strokeDasharray="1 4"
        strokeLinecap="round"
        className="text-muted-foreground"
      />
      <circle cx={cx} cy={cy} r={3} fill="currentColor" className="text-foreground" />
      {visits.map((v, i) => (
        <circle
          key={i}
          cx={v.x}
          cy={v.y}
          r={i === 2 ? 4.5 : 3.5}
          fill={i === 2 ? "currentColor" : "var(--background)"}
          className="text-foreground"
        />
      ))}
      <text x={visits[2].x + 10} y={visits[2].y + 4} stroke="none" className={`${LABEL} text-foreground`}>
        Next visit
      </text>
    </svg>
  );
}

export const PROGRAM_DRAWINGS = {
  onboarding: OnboardingDrawing,
  partner: PartnerDrawing,
  intake: IntakeDrawing,
} as const;

export type ProgramDrawing = keyof typeof PROGRAM_DRAWINGS;
