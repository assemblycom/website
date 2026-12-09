"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const MONO = "[font-family:var(--font-diatype-mono),ui-monospace,monospace]";

// The drawing lives in a 600 square; the coil runs between the two dots and
// the dashed leads carry it in from and out to the panel's edges.
const VIEW = 600;
const MID_Y = VIEW / 2;
const LEAD_IN = { from: 48, to: 168 };
const LEAD_OUT = { from: 432, to: 552 };
const LOOPS = 4;
const RADIUS_X = 52;
const RADIUS_Y = 120;
const SAMPLES = 480;
const DRAW_MS = 2400;

// How far into each end the coil takes to open to full size.
const OPEN = 0.2;

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// A drifting ellipse that opens from nothing at the first dot and closes to
// nothing at the second, so the line leaves and lands on the centre line and
// the loops between are all one size.
function coilPath() {
  const span = LEAD_OUT.from - LEAD_IN.to;
  const points: string[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const u = i / SAMPLES;
    const swell = smoothstep(0, OPEN, u) * smoothstep(1, 1 - OPEN, u);
    const angle = 2 * Math.PI * LOOPS * u;
    const x = LEAD_IN.to + span * u - RADIUS_X * swell * Math.sin(angle);
    const y = MID_Y + RADIUS_Y * swell * Math.cos(angle);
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
          <circle
            key={x}
            cx={x}
            cy={MID_Y}
            r={4}
            fill="var(--surface)"
          />
        ))}
      </svg>

      <span
        className={cn(
          MONO,
          "absolute left-[8%] top-[calc(50%-2.25rem)] text-xs text-muted-foreground",
        )}
      >
        {from}
      </span>
      <span
        className={cn(
          MONO,
          "absolute right-[8%] top-[calc(50%+1.25rem)] text-xs text-muted-foreground",
        )}
      >
        {to}
      </span>
      <span
        className={cn(
          MONO,
          "absolute bottom-5 right-5 text-xs text-foreground md:bottom-6 md:right-6",
        )}
      >
        {total}
      </span>
    </div>
  );
}
