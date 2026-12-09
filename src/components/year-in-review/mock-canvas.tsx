"use client";

import { Inter } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// The product's own UI face, so a picture reads as the app rather than as the
// marketing site around it.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/**
 * Draws a product picture once on a fixed canvas and scales it to fill the
 * card's width, so it crops the same way at every width instead of reflowing
 * into a different picture on a phone.
 */
export function MockCanvas({
  width,
  height,
  className,
  children,
}: {
  width: number;
  height: number;
  className?: string;
  children: React.ReactNode;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / width);
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div
      ref={boxRef}
      aria-hidden
      className={cn(
        inter.className,
        "absolute inset-0 select-none overflow-hidden",
        className,
      )}
    >
      <div
        className="relative origin-top-left"
        style={{ width, height, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
