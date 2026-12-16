"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { DEMO_SCENES, DemoPhone } from "./demo-phone";

// ─────────────────────────────────────────────────────────────────────────
// The demo phone that stays on the page, and the scene it plays, shared with
// the sentence whose phrases pick it. The phone works through the scenes in
// turn by itself; hovering, focusing or tapping a phrase jumps to its scene.
// ─────────────────────────────────────────────────────────────────────────

type Demo = { scene: number; play: (i: number) => void };

const DemoContext = createContext<Demo | null>(null);
const HOLD = () => {};

export function WaitlistDemoProvider({ children }: { children: ReactNode }) {
  const [scene, setScene] = useState(0);
  return (
    <DemoContext.Provider value={{ scene, play: setScene }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useWaitlistDemo() {
  const demo = useContext(DemoContext);
  if (!demo) throw new Error("useWaitlistDemo needs a WaitlistDemoProvider");
  return demo;
}

/**
 * The phone itself. Decorative: the sentence says the same thing. The page
 * places it differently by screen size; only one copy (`drive`) moves the
 * scenes on, so two copies never advance them twice.
 */
export function WaitlistDemoPhone({
  className = "",
  drive = true,
}: {
  className?: string;
  drive?: boolean;
}) {
  const { scene, play } = useWaitlistDemo();
  const next = useCallback(
    () => play((scene + 1) % DEMO_SCENES.length),
    [play, scene],
  );
  return (
    // A click or tap on the phone moves to the next scene; keyboard users pick
    // scenes from the sentence's phrases instead.
    <div
      aria-hidden
      data-cursor-active
      onClick={next}
      className={`cursor-pointer select-none ${className}`}
    >
      <DemoPhone sceneIndex={scene} onDone={drive ? next : HOLD} />
    </div>
  );
}

/** Space between the action and the top of the desktop phone. */
const HERO_PHONE_TOP_GAP = 48;
/** Largest the desktop phone grows to on tall windows. */
const HERO_PHONE_MAX_ZOOM = 1.75;
/** Least space between the phone and the sentence and links beside it. */
const HERO_PHONE_SIDE_GAP = 24;

/**
 * The desktop phone, standing on the footer line so its bottom meets the
 * sentence and the link blocks. It is sized to the room between the action
 * and that line, and kept clear of the sentence's columns beside it.
 */
export function WaitlistHeroPhone() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = frame.current?.closest<HTMLElement>("[data-waitlist-root]");
    const join = root?.querySelector("[data-waitlist-join]");
    const lead = root?.querySelector("footer p");
    const links = root?.querySelector("footer nav");
    const el = frame.current;
    if (!root || !join || !lead || !links || !el) return;
    const fit = () => {
      const zoom = parseFloat(getComputedStyle(el).zoom) || 1;
      // The frame's box is drawn at the current zoom, so both sides are divided
      // back to the phone's own size.
      const box = el.getBoundingClientRect();
      const height = box.height / zoom;
      const width = box.width / zoom;
      const centre = box.left + box.width / 2;
      const bottom = el.parentElement!.getBoundingClientRect().bottom;
      const top = join.getBoundingClientRect().bottom + HERO_PHONE_TOP_GAP;
      const byHeight = (bottom - top) / height;
      // Clear of the sentence on the left and the links on the right.
      const room = Math.min(
        centre - lead.getBoundingClientRect().right,
        links.getBoundingClientRect().left - centre,
      );
      const byWidth = (room - HERO_PHONE_SIDE_GAP) / (width / 2);
      const next = Math.max(
        0.5,
        Math.min(byHeight, byWidth, HERO_PHONE_MAX_ZOOM),
      );
      root.style.setProperty("--waitlist-phone-zoom", next.toFixed(3));
    };
    fit();
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-6 top-0 hidden items-end justify-center xl:flex">
      <div
        ref={frame}
        className="pointer-events-auto w-[320px] shrink-0 [zoom:var(--waitlist-phone-zoom)]"
      >
        <WaitlistDemoPhone drive={false} />
      </div>
    </div>
  );
}
