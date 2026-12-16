"use client";

import { useEffect, useRef } from "react";

/** How far the dot closes on the pointer each frame: a short, soft trail. */
const FOLLOW = 0.35;
/** The dot's size, and its size over anything that can be clicked. */
const DOT_PX = 14;
const DOT_ACTIVE_PX = 7;
/** Set on <html> while the page shows its own cursor (see globals.css). */
const CURSOR_CLASS = "waitlist-cursor";
const CLICKABLE =
  "a, button, [role=button], label, summary, [data-cursor-active]";
const TYPEABLE = "input, textarea, select, [contenteditable]";

/**
 * The page's own cursor: a white dot that inverts what it passes over and
 * shrinks over anything clickable. Only with a mouse or trackpad; touch keeps
 * no cursor, and text fields keep the system's text cursor.
 */
export function WaitlistCursor() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dot.current;
    if (!el || !matchMedia("(pointer: fine)").matches) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    html.classList.add(CURSOR_CLASS);

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let shown = false;
    let frame = 0;

    const draw = () => {
      x += (tx - x) * (reduce ? 1 : FOLLOW);
      y += (ty - y) * (reduce ? 1 : FOLLOW);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame =
        Math.abs(tx - x) + Math.abs(ty - y) > 0.1
          ? requestAnimationFrame(draw)
          : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        // Start where the pointer is, not sliding in from the corner.
        x = tx;
        y = ty;
        shown = true;
      }
      const target = e.target as Element | null;
      const typing = !!target?.closest(TYPEABLE);
      const active = !typing && !!target?.closest(CLICKABLE);
      el.style.opacity = typing ? "0" : "1";
      el.style.setProperty("--dot", `${active ? DOT_ACTIVE_PX : DOT_PX}px`);
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onLeave = () => {
      el.style.opacity = "0";
      shown = false;
    };

    addEventListener("pointermove", onMove);
    html.addEventListener("pointerleave", onLeave);
    return () => {
      html.classList.remove(CURSOR_CLASS);
      removeEventListener("pointermove", onMove);
      html.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] opacity-0 mix-blend-difference transition-opacity duration-200"
    >
      <div className="size-[var(--dot,14px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-[width,height] duration-200 ease-out" />
    </div>
  );
}
