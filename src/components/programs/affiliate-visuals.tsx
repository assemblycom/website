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
const STEP_MS = 900;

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
      <div
        aria-hidden
        className="relative flex w-full max-w-[360px] flex-col gap-2.5"
      >
        {COMMISSIONS.map((c, i) => (
          <div
            key={c.client}
            className={`transition-[opacity,transform] duration-500 ease-out ${
              i < count
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            }`}
          >
            <EarnPanel>
              <div className="flex items-center gap-3 px-4 py-3.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--mock-positive-bg)] text-sm tabular-nums text-[color:var(--mock-positive-fg)]">
                  $
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate leading-tight text-foreground">
                    Commission earned
                  </span>
                  <span className="mt-0.5 block truncate text-xs leading-tight text-muted-foreground">
                    {c.client}, {c.plan}
                  </span>
                </span>
                <span className="tabular-nums text-foreground">{c.amount}</span>
              </div>
            </EarnPanel>
          </div>
        ))}
      </div>
      {still ? null : (
        <PlayToggle playing={playing} onPlay={play} onStop={stop} />
      )}
    </div>
  );
}
