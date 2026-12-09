"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const MONO = "[font-family:var(--font-diatype-mono),ui-monospace,monospace]";

// The drawing lives in a 600 square; the coil runs between the two dots and
// the dashed leads carry it in from and out to the panel's edges, where a
// hairline ties each end to its label.
const VIEW = 600;
const MID_Y = VIEW / 2;
const LEAD_IN = { from: 40, to: 175 };
const LEAD_OUT = { from: 425, to: 560 };
const LEADER = 200;
const LOOPS = 4;
const RADIUS_X = 42;
const RADIUS_Y = 120;
const SAMPLES = 600;
const DRAW_MS = 2400;

// Equal loops drifting right. The line leaves the first dot at a loop's left
// edge and lands on the second at a loop's right edge, so no loop reaches
// back over either lead.
function coilPath() {
  const start = Math.PI;
  const end = 2 * Math.PI * LOOPS;
  const drift = LEAD_OUT.from - LEAD_IN.to - 2 * RADIUS_X;
  const centre = LEAD_IN.to + RADIUS_X;
  const points: string[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const t = i / SAMPLES;
    const angle = start + (end - start) * t;
    const x = centre + drift * t + RADIUS_X * Math.cos(angle);
    const y = MID_Y - RADIUS_Y * Math.sin(angle);
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
}

const COIL = coilPath();

/**
 * Every app of the year as one line: it comes in as a description, loops
 * through the build and leaves running for clients. The coil draws itself the
 * first time the panel scrolls into view.
 */
export function NumbersLoop({
  from,
  to,
  total,
  className,
}: {
  from: string;
  to: string;
  total: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "relative aspect-square w-full overflow-hidden rounded-lg bg-[var(--surface)] text-foreground",
        className,
      )}
    >
      <svg
        viewBox={`0 0 ${VIEW} ${VIEW}`}
        className="absolute inset-0 h-full w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.25}
        aria-hidden
      >
        <line
          x1={LEAD_IN.from}
          x2={LEAD_IN.to}
          y1={MID_Y}
          y2={MID_Y}
          strokeDasharray="3 4"
        />
        <line
          x1={LEAD_OUT.from}
          x2={LEAD_OUT.to}
          y1={MID_Y}
          y2={MID_Y}
          strokeDasharray="3 4"
        />
        <g stroke="var(--muted-foreground)" strokeOpacity={0.6}>
          <line
            x1={LEAD_IN.from}
            x2={LEAD_IN.from}
            y1={MID_Y - LEADER}
            y2={MID_Y}
          />
          <line
            x1={LEAD_OUT.to}
            x2={LEAD_OUT.to}
            y1={MID_Y}
            y2={MID_Y + LEADER}
          />
        </g>
        <path
          d={COIL}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={drawn ? 0 : 1}
          strokeLinecap="round"
          // Reduced motion shows the line already drawn; the CSS beats the
          // offset attribute.
          className="transition-[stroke-dashoffset] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none motion-reduce:[stroke-dashoffset:0]"
          style={{ transitionDuration: `${DRAW_MS}ms` }}
        />
        {[LEAD_IN.to, LEAD_OUT.from].map((x) => (
          <circle key={x} cx={x} cy={MID_Y} r={4} fill="var(--surface)" />
        ))}
      </svg>

      {/* Each label hangs off its hairline: the first reads down from the
          top of it, the second up from the bottom. */}
      <p
        className={cn(
          MONO,
          "absolute left-[calc(100%*40/600+0.625rem)] top-[calc(100%*100/600)] text-xs text-foreground",
        )}
      >
        {from}
      </p>
      <p
        className={cn(
          MONO,
          "absolute bottom-[calc(100%*100/600)] right-[calc(100%*40/600+0.625rem)] text-right text-xs",
        )}
      >
        <span className="block text-foreground">{to}</span>
        <span className="mt-1 block text-muted-foreground">{total}</span>
      </p>
    </div>
  );
}
