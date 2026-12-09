"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ACCENTS } from "@/components/year-in-review/accents";

// Modelled on Brik's Motion Tiles: every letter sits on its own tile, and on
// each beat a couple of letters per row grow while the rest shrink, so the
// title keeps rearranging without ever reading as a different word.
// Each beat eases for a little under half its length, so the title rests
// between moves instead of always being mid-change.
const BEAT_MS = 2600;
const EASE_MS = 1100;
// How far behind its left neighbour each tile starts easing, for the wave.
const STAGGER_MS = 45;
// A soft ease in and a long, gentle settle.
const EASE = "cubic-bezier(0.45,0,0.15,1)";
const BIG_PER_ROW = 2;
// Tile sizes as a share of the heading's own font size.
const BIG_SCALE = 1.6;
const SMALL_SCALE = 1;
// A word space, sized against the small letters so rows don't spread apart.
const SPACE_EM = 0.18;
// A tile is this much taller than its letter's font size.
const TILE_HEIGHT_EM = 1.05;
// Every row always holds a big tile, so its height is fixed at the big tile's
// and the page below never moves as the letters resize.
const ROW_HEIGHT_EM = BIG_SCALE * TILE_HEIGHT_EM;

// A seeded hash, so the first beat renders the same on the server and the
// client and every later beat is repeatable.
function random(beat: number, index: number, salt: number) {
  let h = (beat + 1) * 374761393 + index * 668265263 + salt * 2246822519;
  h = (h ^ (h >>> 13)) * 1274126177;
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

function tilesFor(line: string, row: number, beat: number) {
  const chars = [...line];
  const letters = chars
    .map((char, i) => ({ char, i }))
    .filter(({ char }) => char !== " ");
  const big = new Set(
    [...letters]
      .sort(
        (a, b) =>
          random(beat, row * 100 + a.i, 1) - random(beat, row * 100 + b.i, 1),
      )
      .slice(0, BIG_PER_ROW)
      .map(({ i }) => i),
  );
  return chars.map((char, i) => {
    const seed = row * 100 + i;
    if (char === " ") return { char, space: true as const };
    return {
      char,
      space: false as const,
      scale: big.has(i) ? BIG_SCALE : SMALL_SCALE,
      // Each tile changes colour every other beat, half of them on each, so
      // the colours drift rather than all flipping at once.
      colour:
        ACCENTS[
          Math.floor(
            random(Math.floor((beat + (seed % 2)) / 2), seed, 3) *
              ACCENTS.length,
          )
        ],
    };
  });
}

/**
 * The page title as moving letter tiles. The first line sits on the shared
 * middle line and the second hangs from it, so the two rows meet however the
 * letters are sized. Reduced motion keeps the first arrangement still.
 */
export function TileTitle({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setBeat((b) => b + 1), BEAT_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <h1 className={cn("flex flex-col items-center", className)}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, row) => (
        <span
          key={line}
          aria-hidden
          className={cn(
            "flex justify-center",
            row === 0 ? "items-end" : "items-start",
          )}
          style={{ height: `${ROW_HEIGHT_EM}em` }}
        >
          {tilesFor(line, row, beat).map((t, i) =>
            t.space ? (
              <span
                key={i}
                className="shrink-0"
                style={{ width: `${SPACE_EM}em` }}
              />
            ) : (
              <span
                key={i}
                className={cn(
                  "inline-flex shrink-0 items-center justify-center px-[0.08em] text-foreground leading-none transition-[font-size,background-color] motion-reduce:transition-none",
                )}
                style={{
                  fontSize: `${t.scale}em`,
                  backgroundColor: t.colour,
                  height: `${TILE_HEIGHT_EM}em`,
                  transitionDuration: `${EASE_MS}ms`,
                  transitionTimingFunction: EASE,
                  transitionDelay: `${i * STAGGER_MS}ms`,
                }}
              >
                {t.char}
              </span>
            ),
          )}
        </span>
      ))}
    </h1>
  );
}
