"use client";

import { useEffect, useId, useRef } from "react";

// A ribbon of text that trails the cursor while it is over the section, the
// way a streamer follows a stick: the head chases the pointer and every point
// behind it is pulled along at a fixed distance, so the ribbon bends through
// the path the cursor took instead of sliding as one straight piece.
const FOLLOW = 0.22; // how far the head closes on the pointer each frame
const STIFFNESS = 0.55; // how hard each point is pulled toward the one ahead
const SEGMENT = 6; // px between points along the ribbon
const FONT_SIZE = 26;
const RIBBON_HEIGHT = 44;
const FADE_MS = 260;

export function RibbonTrail({ text }: { text: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const strokeRef = useRef<SVGPathElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const pathId = `ribbon-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const svg = svgRef.current;
    const host = svg?.parentElement;
    const stroke = strokeRef.current;
    const label = textRef.current;
    if (!svg || !host || !stroke || !label) return;
    // A trail chasing a finger would only get in the way of scrolling, and a
    // visitor who asked for less motion has said so.
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || still.matches) return;

    // The ribbon is exactly as long as its words; the round caps give the ends
    // their breathing room.
    // Measured off-screen: text on a path that has no shape yet measures zero.
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;
    ctx.font = `${FONT_SIZE}px ${getComputedStyle(label).fontFamily}`;
    const length = ctx.measureText(text).width;
    const count = Math.max(2, Math.round(length / SEGMENT) + 1);
    const pts = Array.from({ length: count }, () => ({ x: 0, y: 0 }));
    const target = { x: 0, y: 0 };
    let inside = false;
    let raf = 0;

    const draw = () => {
      const head = pts[0];
      head.x += (target.x - head.x) * FOLLOW;
      head.y += (target.y - head.y) * FOLLOW;
      for (let i = 1; i < count; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        // Only pulled when stretched past its spacing, so a resting ribbon
        // bunches up under the cursor instead of springing back out straight.
        if (d > SEGMENT) {
          const k = ((d - SEGMENT) / d) * STIFFNESS;
          b.x -= dx * k;
          b.y -= dy * k;
        }
      }
      // Tail to head, so the words read in the direction of travel.
      let d = `M ${pts[count - 1].x} ${pts[count - 1].y}`;
      for (let i = count - 2; i > 0; i--) {
        const mx = (pts[i].x + pts[i - 1].x) / 2;
        const my = (pts[i].y + pts[i - 1].y) / 2;
        d += ` Q ${pts[i].x} ${pts[i].y} ${mx} ${my}`;
      }
      d += ` L ${head.x} ${head.y}`;
      stroke.setAttribute("d", d);
      raf = requestAnimationFrame(draw);
    };

    const local = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const enter = (e: PointerEvent) => {
      const p = local(e);
      target.x = p.x;
      target.y = p.y;
      // Gathered at the cursor, so it unfurls from there rather than flying in.
      if (!inside) pts.forEach((pt) => Object.assign(pt, p));
      inside = true;
      svg.style.opacity = "1";
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      if (!inside) return enter(e);
      const p = local(e);
      target.x = p.x;
      target.y = p.y;
    };
    const leave = () => {
      inside = false;
      svg.style.opacity = "0";
      setTimeout(() => {
        if (inside) return;
        cancelAnimationFrame(raf);
        raf = 0;
      }, FADE_MS);
    };

    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [text]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-hidden opacity-0"
      style={{ transition: `opacity ${FADE_MS}ms ease` }}
    >
      <path
        ref={strokeRef}
        id={pathId}
        fill="none"
        strokeWidth={RIBBON_HEIGHT}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-[#D9ED92] [[data-theme=dark]_&]:stroke-[#7DA4FF]"
      />
      <text
        ref={textRef}
        dy={FONT_SIZE * 0.35}
        fontSize={FONT_SIZE}
        className="fill-neutral-900 font-normal"
      >
        <textPath href={`#${pathId}`}>
          {text}
        </textPath>
      </text>
    </svg>
  );
}
