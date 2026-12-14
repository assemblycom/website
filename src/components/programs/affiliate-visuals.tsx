"use client";

// ─────────────────────────────────────────────────────────────────────────
// AFFILIATE VISUALS — the affiliate page's mocks, drawn in the same panel shell
// and mock tokens as the partner page's earn tour so the two programs read as
// one family. Decorative throughout (aria-hidden); the copy beside them carries
// the meaning.
// ─────────────────────────────────────────────────────────────────────────

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { EarnPanel } from "@/components/partner-program/partner-earn-visuals";
import { PlayToggle } from "@/components/programs/play-toggle";

// One commission per paid plan, at 20% of the plan's yearly-billed monthly
// price, so the amounts match the pricing page.
const COMMISSIONS = [
  { client: "Northwind Studio", plan: "Professional plan", amount: "+$19.80" },
  { client: "Halden & Co", plan: "Starter plan", amount: "+$5.80" },
  { client: "Brightpath Coaching", plan: "Advanced plan", amount: "+$99.80" },
];
const START_MS = 400;
const STEP_MS = 1100;
const CARD_GAP_PX = 10;
// A soft ease-out with no overshoot, so a card settles rather than bounces.
const LAND_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function CommissionCard({
  client,
  plan,
  amount,
}: (typeof COMMISSIONS)[number]) {
  return (
    <EarnPanel>
      <div className="flex items-center gap-3 px-4 py-3.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[var(--mock-well-2)] text-sm tabular-nums text-muted-foreground">
          $
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate leading-tight text-foreground">
            Commission earned
          </span>
          <span className="mt-0.5 block truncate text-xs leading-tight text-muted-foreground">
            {client}, {plan}
          </span>
        </span>
        <span className="tabular-nums text-foreground">{amount}</span>
      </div>
    </EarnPanel>
  );
}

/**
 * How many commissions are showing. They land one at a time the first time
 * the picture is seen and rest on all three; stop skips to the end and play
 * runs it again, the same control as the year-in-review pictures.
 */
function useLanded() {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [still, setStill] = useState(false);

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
        if (next >= COMMISSIONS.length) setPlaying(false);
      },
      count === 0 ? START_MS : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [count, playing]);

  return {
    ref,
    count: still ? COMMISSIONS.length : count,
    still,
    playing,
    play: () => {
      setCount(0);
      setPlaying(true);
    },
    stop: () => {
      setPlaying(false);
      setCount(COMMISSIONS.length);
    },
  };
}

/** Beside the steps: commissions landing one by one on the partner page's ground. */
export function AffiliateStepsVisual() {
  const { ref, count, still, playing, play, stop } = useLanded();

  return (
    <div
      ref={ref}
      className="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden p-6"
    >
      <Image
        src="/images/partners/handoff-bg.webp"
        alt=""
        fill
        // Served as supplied, like the partner page: re-encoding flattens the
        // grain that keeps the gradient from reading as blur.
        unoptimized
        className="object-cover"
      />
      {/* Dark only: lifts the image's pure black to the raised surface gray so
          the picture doesn't sink into the page; the purple is brighter than
          that gray, so "lighten" leaves it untouched. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden bg-[var(--surface-2)] mix-blend-lighten [[data-theme=dark]_&]:block"
      />
      <div aria-hidden className="relative w-full max-w-[360px]">
        {/* Invisible copies hold the stack's full height, so the picture never
            resizes while cards land over them. */}
        <div className="invisible flex flex-col gap-2.5">
          {COMMISSIONS.map((c) => (
            <CommissionCard key={c.client} {...c} />
          ))}
        </div>
        {COMMISSIONS.map((c, i) => {
          const landed = i < count;
          // Newest on top, pushing the earlier ones down, and the group kept
          // centred as it grows. A card waiting to land sits just above the
          // slot it will take.
          const slot = landed
            ? count - 1 - i + (COMMISSIONS.length - count) / 2
            : (COMMISSIONS.length - (i + 1)) / 2 - 0.35;
          return (
            <div
              key={c.client}
              className="absolute inset-x-0 top-0"
              style={{
                transform: `translateY(calc(${slot} * (100% + ${CARD_GAP_PX}px))) scale(${landed ? 1 : 0.94})`,
                opacity: landed ? 1 : 0,
                filter: landed ? "blur(0)" : "blur(4px)",
                // Reduced motion shows the finished stack without the cards moving.
                transition: still
                  ? "none"
                  : `transform 700ms ${LAND_EASE}, opacity 350ms ease-out, filter 450ms ease-out`,
              }}
            >
              <CommissionCard {...c} />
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
