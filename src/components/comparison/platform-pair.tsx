"use client";

import { useState } from "react";

export interface PlatformPairItem {
  title: string;
  body: string;
  /** The product's screen. Fills its frame and runs off the panel's foot. */
  window: React.ReactNode;
}

// The windows overlap by a fixed width rather than a share of the panel, so
// the one behind is always covered by the same amount: enough to hide the
// portal's 160px nav slab at every width, which a percentage left peeking out
// on narrower screens.
export const PLATFORM_OVERLAP_PX = 200;
const INSET_PX = 32;
const WINDOW_W = `calc(50% - ${INSET_PX}px + ${PLATFORM_OVERLAP_PX / 2}px)`;
const SECOND_COL_X = `calc(50% - ${PLATFORM_OVERLAP_PX / 2}px)`;

const BODY = "mt-3 max-w-sm text-pretty text-muted-foreground";

/**
 * Two products, two columns of copy, one shared panel. Pointing at either
 * side, its copy or its window, brings that window to the front and steps the
 * other one back. Below `lg` the overlap squeezes both windows and the copy
 * into a tablet's width, so each window sits in its own panel under its copy.
 */
export function PlatformPair({
  items,
  initialFront = 0,
}: {
  items: [PlatformPairItem, PlatformPairItem];
  /** Which window is in front before the visitor points at either. */
  initialFront?: 0 | 1;
}) {
  const [front, setFront] = useState<number>(initialFront);

  return (
    <div className="mt-12">
      {/* Phones and tablets: copy, then its window in its own panel, twice. */}
      <div className="flex flex-col gap-12 lg:hidden">
        {items.map((item) => (
          <div key={item.title}>
            <h3 className="type-h4 text-balance leading-[1.25]">{item.title}</h3>
            <p className={BODY}>{item.body}</p>
            <div className="mt-6 h-[300px] overflow-hidden rounded-3xl bg-[var(--surface)] px-5 pt-5 sm:h-[360px]">
              {/* Faded at the foot, on the window rather than the panel, so the
                  screen runs out softly instead of being sliced by the card. */}
              <div className="mock-foot-fade h-full">{item.window}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden lg:block">
        {/* The first column sits on the heading's edge; the second starts
            where its window does. */}
        <div
          className="grid pb-10"
          style={{ gridTemplateColumns: `${SECOND_COL_X} 1fr` }}
        >
          {items.map((item, i) => (
            <div
              key={item.title}
              onPointerEnter={() => setFront(i)}
            >
              <h3 className="type-h4 text-balance leading-[1.25]">
                {item.title}
              </h3>
              <p className={BODY}>{item.body}</p>
            </div>
          ))}
        </div>

        <div className="relative h-[500px] overflow-hidden rounded-3xl bg-[var(--surface)]">
          {items.map((item, i) => {
            const isFront = front === i;
            return (
              <div
                key={item.title}
                aria-hidden
                onPointerEnter={() => setFront(i)}
                className="absolute bottom-0 transition-[transform,filter] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none"
                style={{
                  top: INSET_PX,
                  width: WINDOW_W,
                  [i === 0 ? "left" : "right"]: INSET_PX,
                  zIndex: isFront ? 1 : 0,
                  // The one behind drops a step, so the pair reads as one in
                  // front of the other rather than two cut to fit.
                  transform: `translateY(${isFront ? 0 : 12}px)`,
                  // A light blur on the one behind keeps the eye on the one in
                  // front without hiding what the other product is.
                  filter: `blur(${isFront ? 0 : 1}px)`,
                }}
              >
                {item.window}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
