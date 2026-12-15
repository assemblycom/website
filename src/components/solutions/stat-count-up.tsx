"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A huge faded figure that counts from one number to another once when it
 * scrolls into view (up or down), with its caption set over the figure's
 * foot. Reduced motion shows the final number straight away.
 */
export function StatCountUp({
  from = 0,
  to,
  suffix = "",
  caption,
  duration = 1800,
  size = "text-[clamp(64px,15vw,200px)]",
}: {
  /** Font-size classes for the figure. A single digit wants far more. */
  size?: string;
  from?: number;
  to: number;
  suffix?: string;
  caption: React.ReactNode;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(from);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Reduced motion lands on the final figure on the first frame.
    const span = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : duration;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = span === 0 ? 1 : Math.min(1, (now - start) / span);
          // A short run (5 to 1) steps evenly so each figure is seen; a long
          // one eases out, fast at first, settling into the final figure.
          const eased =
            Math.abs(to - from) < 10 ? t : 1 - Math.pow(1 - t, 3);
          setValue(Math.round(from + (to - from) * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [from, to, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <span
        aria-hidden
        className={`select-none whitespace-nowrap bg-gradient-to-b from-foreground/[0.09] to-foreground/[0.02] bg-clip-text ${size} leading-[0.9] tracking-[-0.03em] text-transparent tabular-nums`}
      >
        {value.toLocaleString("en-US")}
        {suffix}
      </span>
      <h2 className="type-h2 relative -mt-[0.6em] max-w-xl md:-mt-[0.9em] md:text-balance">
        {caption}
      </h2>
    </div>
  );
}
