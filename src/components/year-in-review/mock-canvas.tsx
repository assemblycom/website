"use client";

import { Inter } from "next/font/google";
import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// The product's own UI face, so a picture reads as the app rather than as the
// marketing site around it.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// The light mock grays carry a slight blue cast; these are the same steps with
// equal RGB, so the pictures read as neutral gray. Dark's grays are already
// neutral, so only light is touched.
const NEUTRAL_GRAYS = [
  "light-ui:[--mock-window:#fcfcfc]",
  "light-ui:[--mock-well:#f7f7f7]",
  "light-ui:[--mock-well-2:#f2f2f2]",
  "light-ui:[--mock-well-3:#ececec]",
  "light-ui:[--mock-line:#e8e8e8]",
  "light-ui:[--mock-nav-rest:#8f8f8f]",
  "light-ui:[--muted:#f6f6f6]",
  "light-ui:[--color-muted:#f6f6f6]",
];

// Dark's mock grays sit within a few steps of the card, so the pictures read
// as one flat slab. Lifted the way Linear's dark UI is: the window clearly
// brighter than its card, recesses brighter again, visible row lines and
// secondary text light enough to read.
const DARK_LIFT = [
  "dark-ui:[--mock-window:#222222]",
  "dark-ui:[--mock-well-soft:#252525]",
  "dark-ui:[--mock-well:#262626]",
  "dark-ui:[--mock-well-2:#282828]",
  "dark-ui:[--mock-well-3:#2e2e2e]",
  "dark-ui:[--mock-raise:#313131]",
  "dark-ui:[--mock-line:#333333]",
  "dark-ui:[--mock-nav-rest:#9a9a9a]",
  "dark-ui:[--mock-ink-soft:#ababab]",
  "dark-ui:[--mock-ink:#f2f2f2]",
  // One narrow band of dark grays across every picture, so none looks brighter
  // than the rest; the hairline edges, not lightness, separate the layers.
  "dark-ui:[&_[class*='bg-[var(--mock-window)]']]:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]",
  "dark-ui:[&_[class*='bg-[var(--mock-well-2)]']]:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]",
  "dark-ui:[&_[class*='bg-[var(--mock-raise)]']]:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),inset_0_0_0_1px_rgba(255,255,255,0.08)]",
];

/**
 * Draws a product picture once on a fixed canvas and scales it to fill the
 * card's width, so it crops the same way at every width instead of reflowing
 * into a different picture on a phone.
 */
// Below this card width a picture with a narrowZoom is drawn larger.
const NARROW_CARD = 520;

interface Fit {
  scale: number;
  x: number;
  y: number;
}

export function MockCanvas({
  width,
  height,
  narrowZoom = 1,
  className,
  children,
}: {
  width: number;
  height: number;
  // How much larger to draw the picture on a phone-width card, zoomed on its
  // center. For pictures whose UI sits small in the middle of a wide canvas,
  // which would otherwise be too small to read on a phone.
  narrowZoom?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  // Unknown until the card is measured; the picture stays hidden until then,
  // so it never paints at its drawn size and then jumps to fit.
  const [fit, setFit] = useState<Fit | null>(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = (w: number, h: number) => {
      const base = w / width;
      if (w >= NARROW_CARD || narrowZoom === 1) {
        setFit({ scale: base, x: 0, y: 0 });
        return;
      }
      const scale = base * narrowZoom;
      setFit({
        scale,
        x: (w - width * scale) / 2,
        y: (h - height * scale) / 2,
      });
    };
    const rect = box.getBoundingClientRect();
    measure(rect.width, rect.height);
    const observer = new ResizeObserver(([entry]) => {
      measure(entry.contentRect.width, entry.contentRect.height);
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [width, height, narrowZoom]);

  return (
    <div
      ref={boxRef}
      aria-hidden
      className={cn(
        inter.className,
        NEUTRAL_GRAYS,
        DARK_LIFT,
        "absolute inset-0 select-none overflow-hidden",
        className,
      )}
    >
      <div
        data-narrow={fit && fit.x !== 0 ? "" : undefined}
        className="group/canvas relative origin-top-left"
        style={{
          width,
          height,
          transform: fit
            ? `translate(${fit.x}px, ${fit.y}px) scale(${fit.scale})`
            : undefined,
          visibility: fit === null ? "hidden" : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}
