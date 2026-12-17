"use client";

import { useEffect, useRef, useState } from "react";
import { IconPlus } from "@/components/home/mock-icons";
import { IconArrowUp } from "@/components/home/build-step-visual";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { PlayToggle } from "@/components/year-in-review/play-toggle";
import { cn } from "@/lib/utils";

const CANVAS_W = 880;
const CANVAS_H = 660;

const TYPE_MS = 45;
const START_MS = 700;

// The prompt, with the two apps marked so they can be drawn as references and
// shimmer the moment each one is typed: the picture's point is that two apps
// are being joined.
const SEGMENTS: { text: string; app?: boolean }[] = [
  { text: "Pull paid invoices from " },
  { text: "Billing app", app: true },
  { text: " into my " },
  { text: "KPI Goals app", app: true },
];
const STARTS = SEGMENTS.map((_, i) =>
  SEGMENTS.slice(0, i).reduce((n, s) => n + s.text.length, 0),
);
const FULL_LENGTH =
  STARTS[STARTS.length - 1] + SEGMENTS[SEGMENTS.length - 1].text.length;

const SHIMMER_CSS = `
@keyframes share-data-shimmer {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}
.share-data-shimmer {
  background-image: linear-gradient(
    90deg,
    var(--mock-ink) 0%,
    var(--mock-ink) 35%,
    var(--mock-line) 50%,
    var(--mock-ink) 65%,
    var(--mock-ink) 100%
  );
  background-size: 300% 100%;
  background-position: 0% 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: share-data-shimmer 1.1s ease-in-out 2;
}
`;

/**
 * How many characters are showing. The prompt types out once the first time
 * the card is seen and rests on the full text; it can be stopped or replayed.
 */
function useTypedLength() {
  const ref = useRef<HTMLDivElement>(null);
  const [length, setLength] = useState(0);
  const [cycle, setCycle] = useState(0);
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
        const next = length + 1;
        setLength(next);
        if (next >= FULL_LENGTH) setPlaying(false);
      },
      length === 0 ? START_MS : TYPE_MS,
    );
    return () => clearTimeout(timer);
  }, [length, playing]);

  return {
    ref,
    length: still ? FULL_LENGTH : length,
    cycle,
    still,
    playing,
    play: () => {
      setLength(0);
      setCycle((c) => c + 1);
      setPlaying(true);
    },
    stop: () => {
      setPlaying(false);
      setLength(FULL_LENGTH);
    },
  };
}

/**
 * The Apps that share data picture: a prompt being typed that names two of
 * the firm's apps, each one shimmering as it lands.
 */
export function ShareDataMock() {
  const { ref, length, cycle, still, playing, play, stop } = useTypedLength();

  const typing = length < FULL_LENGTH;

  return (
    <>
      <MockCanvas width={CANVAS_W} height={CANVAS_H} narrowZoom={2.1}>
        <style>{SHIMMER_CSS}</style>
        <div
          ref={ref}
          className="absolute left-1/2 top-1/2 w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-[18px] bg-[var(--mock-window)] group-data-[narrow]/canvas:w-[380px] px-5 pb-4 pt-5 text-[color:var(--mock-ink)]"
        >
          <p className="min-h-[64px] text-[16px] leading-[1.5]">
            {SEGMENTS.map((segment, i) => {
              const shown = segment.text.slice(
                0,
                Math.max(0, length - STARTS[i]),
              );
              if (!shown) return null;
              const done = shown.length === segment.text.length;
              if (!segment.app) return <span key={i}>{shown}</span>;
              return (
                <span
                  // Keyed by cycle so the shimmer plays again on every loop.
                  key={`${i}-${cycle}-${done}`}
                  className={cn(
                    "border-b border-dotted border-[var(--mock-ink)]",
                    done && !still && "share-data-shimmer",
                  )}
                >
                  {shown}
                </span>
              );
            })}
            {typing ? (
              <span className="ml-px inline-block h-[18px] w-px translate-y-[3px] bg-[var(--mock-ink)]" />
            ) : null}
          </p>
          <div className="mt-4 flex items-center">
            <IconPlus className="size-[20px]" />
            <span className="ml-auto text-[14px]">Sonnet 5</span>
            <span className="ml-4 flex size-[28px] items-center justify-center rounded-[8px] bg-[var(--mock-ink)] text-[color:var(--mock-window)]">
              <IconArrowUp className="size-[12px]" />
            </span>
          </div>
        </div>
      </MockCanvas>
      {still ? null : (
        <PlayToggle playing={playing} onPlay={play} onStop={stop} />
      )}
    </>
  );
}
