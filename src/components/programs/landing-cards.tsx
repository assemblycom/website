"use client";

// ─────────────────────────────────────────────────────────────────────────
// LANDING CARDS — the picture beside both program pages' "How it works": event
// cards land one at a time on the handoff gradient, with the year-in-review
// stop and play control. Decorative throughout (aria-hidden); the steps beside
// it carry the meaning.
// ─────────────────────────────────────────────────────────────────────────

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { GRAIN } from "@/components/comparison/brand-panel";
import { EarnPanel } from "@/components/partner-program/partner-earn-visuals";
import { PlayToggle } from "@/components/programs/play-toggle";

const START_MS = 400;
const STEP_MS = 1100;
const CLEAR_MS = 250;
const CARD_GAP_PX = 10;
// A soft ease-out with no overshoot, so a card settles rather than bounces.
const LAND_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const DEFAULT_BG = "/images/partners/handoff-bg.webp";

export type LandingCard = {
  key: string;
  /** What sits in the gray square: a glyph or a short mark like "$". */
  badge: ReactNode;
  title: string;
  detail: string;
  trailing?: string;
};

function Card({ badge, title, detail, trailing }: Omit<LandingCard, "key">) {
  return (
    <EarnPanel outline={false}>
      <div className="flex items-center gap-2.5 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3.5">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-[var(--mock-well-2)] text-xs [[data-theme=dark]_&]:bg-[var(--mock-well-3)] tabular-nums text-muted-foreground sm:size-8 sm:text-sm">
          {badge}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm leading-tight text-foreground sm:text-base">
            {title}
          </span>
          <span className="mt-0.5 block truncate text-[11px] leading-tight text-muted-foreground sm:text-xs">
            {detail}
          </span>
        </span>
        {trailing ? (
          <span className="text-sm tabular-nums text-foreground sm:text-base">
            {trailing}
          </span>
        ) : null}
      </div>
    </EarnPanel>
  );
}

/**
 * How many cards are showing. They land one at a time the first time the
 * picture is seen and rest on all of them; stop skips to the end and play
 * runs it again.
 */
function useLanded(total: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [still, setStill] = useState(false);
  // Replay fades the finished stack out and resets it unseen; letting the
  // cards transition back to their start played the landing in reverse.
  const [clearing, setClearing] = useState(false);
  const [instant, setInstant] = useState(false);
  const replayTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(replayTimer.current), []);

  useEffect(() => {
    const el = ref.current;
    if (!el || started) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      setStill(reduced);
      setStarted(true);
      setPlaying(!reduced);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => {
        const next = count + 1;
        setCount(next);
        if (next >= total) setPlaying(false);
      },
      count === 0 ? START_MS : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [count, playing, total]);

  return {
    ref,
    count: still ? total : count,
    still,
    playing: playing || clearing,
    clearing,
    instant,
    play: () => {
      setClearing(true);
      replayTimer.current = setTimeout(() => {
        setInstant(true);
        setCount(0);
        setClearing(false);
        // Two frames so the reset paints before transitions come back on.
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            setInstant(false);
            setPlaying(true);
          }),
        );
      }, CLEAR_MS);
    },
    stop: () => {
      clearTimeout(replayTimer.current);
      setClearing(false);
      setInstant(false);
      setPlaying(false);
      setCount(total);
    },
  };
}

export function LandingCards({
  cards,
  background = DEFAULT_BG,
  grain = false,
}: {
  cards: LandingCard[];
  background?: string;
  /** Film grain over the picture, for a ground that has none of its own. */
  grain?: boolean;
}) {
  const total = cards.length;
  const { ref, count, still, playing, clearing, instant, play, stop } =
    useLanded(total);

  return (
    <div
      ref={ref}
      className="relative flex h-full min-h-[300px] w-full items-center justify-center overflow-hidden px-6 pb-16 pt-8 sm:min-h-[320px] sm:p-6"
    >
      <Image
        src={background}
        alt=""
        fill
        // Served as supplied: re-encoding flattens the grain that keeps the
        // gradient from reading as blur.
        unoptimized
        className="object-cover"
      />
      {grain ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay"
          style={{ backgroundImage: GRAIN }}
        />
      ) : null}
      {/* Dark only: lifts the image's pure black to the raised surface gray so
          the picture doesn't sink into the page; the purple is brighter than
          that gray, so "lighten" leaves it untouched. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden bg-[var(--surface-2)] mix-blend-lighten [[data-theme=dark]_&]:block"
      />
      <div
        aria-hidden
        className="relative w-full max-w-[280px] transition-opacity ease-out sm:max-w-[360px]"
        style={{
          opacity: clearing ? 0 : 1,
          transitionDuration: `${CLEAR_MS}ms`,
        }}
      >
        {/* Invisible copies hold the stack's full height, so the picture never
            resizes while cards land over them. */}
        <div className="invisible flex flex-col gap-2.5">
          {cards.map((c) => (
            <Card
              key={c.key}
              badge={c.badge}
              title={c.title}
              detail={c.detail}
              trailing={c.trailing}
            />
          ))}
        </div>
        {cards.map((c, i) => {
          const landed = i < count;
          // Newest on top, pushing the earlier ones down, and the group kept
          // centred as it grows. A card waiting to land sits just above the
          // slot it will take.
          const slot = landed
            ? count - 1 - i + (total - count) / 2
            : (total - (i + 1)) / 2 - 0.35;
          return (
            <div
              key={c.key}
              className="absolute inset-x-0 top-0"
              style={{
                transform: `translateY(calc(${slot} * (100% + ${CARD_GAP_PX}px))) scale(${landed ? 1 : 0.94})`,
                opacity: landed ? 1 : 0,
                filter: landed ? "blur(0)" : "blur(4px)",
                // Reduced motion shows the finished stack without the cards moving.
                transition:
                  still || instant
                    ? "none"
                    : `transform 700ms ${LAND_EASE}, opacity 350ms ease-out, filter 450ms ease-out`,
              }}
            >
              <Card
                badge={c.badge}
                title={c.title}
                detail={c.detail}
                trailing={c.trailing}
              />
            </div>
          );
        })}
      </div>
      {still ? null : (
        <PlayToggle playing={playing} onPlay={play} onStop={stop} />
      )}
    </div>
  );
}
