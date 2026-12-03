"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { DemoPhone } from "./demo-phone";

// ─────────────────────────────────────────────────────────────────────────
// SUBHEAD — the waitlist's one paragraph. Three phrases in it carry a soft
// highlight chip; hovering or focusing one (tapping, on touch) floats a phone
// beside it playing a looping demo of that thing. The chip is plain text, not a
// link: nothing happens on click except the peek.
//
// Desktop: the phone sits in the open space beside the column and does not
// cover the sentence. Phones: a bottom sheet with its own close button. Esc,
// tapping elsewhere or moving away closes it.
// ─────────────────────────────────────────────────────────────────────────

const PEEK_W = 380;
const MARGIN = 12;

type Place = { left: number; top: number } | "sheet";

const PHRASES = ["follows up", "collects payments", "sends contracts to sign"];

export function WaitlistSubhead() {
  const column = useRef<HTMLDivElement>(null);
  const peek = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState<number | null>(null);
  const [place, setPlace] = useState<Place | null>(null);
  const showTimer = useRef<number | undefined>(undefined);
  const hideTimer = useRef<number | undefined>(undefined);

  const hide = useCallback((now = false) => {
    window.clearTimeout(showTimer.current);
    window.clearTimeout(hideTimer.current);
    const go = () => {
      setScene(null);
      setPlace(null);
    };
    if (now) go();
    else hideTimer.current = window.setTimeout(go, 120);
  }, []);

  const show = useCallback((i: number, el: HTMLElement) => {
    window.clearTimeout(hideTimer.current);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw <= 640) {
      setPlace("sheet");
    } else {
      const h = peek.current?.offsetHeight || 470;
      const rects = el.getClientRects();
      const first = rects[0];
      const last = rects[rects.length - 1];
      const col = column.current?.getBoundingClientRect();
      let left: number;
      let top: number;
      if (col && col.right + 32 + PEEK_W + 24 <= vw) {
        // Beside the column, centred on the phrase.
        left = col.right + 32;
        top = Math.min(
          Math.max(first.top + first.height / 2 - h / 2, MARGIN),
          vh - h - MARGIN,
        );
      } else {
        // Narrow desktop: under the phrase, or above it when there is no room.
        left = Math.min(Math.max(first.left, MARGIN), vw - PEEK_W - MARGIN);
        top = last.bottom + 12;
        if (top + h > vh - MARGIN) {
          const above = first.top - 12 - h;
          top = above >= MARGIN ? above : Math.max(MARGIN, vh - h - MARGIN);
        }
      }
      setPlace({ left, top });
    }
    setScene(i);
  }, []);

  // Esc, a click or tap anywhere else, or a resize closes the peek.
  useEffect(() => {
    if (scene === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide(true);
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element;
      if (
        !t.closest("[data-waitlist-chip]") &&
        !t.closest("[data-waitlist-peek]")
      )
        hide(true);
    };
    const onResize = () => hide(true);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", onResize);
    };
  }, [scene, hide]);

  useEffect(
    () => () => {
      window.clearTimeout(showTimer.current);
      window.clearTimeout(hideTimer.current);
    },
    [],
  );

  const canHover = () => window.matchMedia("(hover: hover)").matches;

  const chip = (i: number) => (
    <span
      key={PHRASES[i]}
      data-waitlist-chip
      role="button"
      tabIndex={0}
      aria-haspopup="true"
      aria-expanded={scene === i}
      className="waitlist-chip text-foreground"
      onMouseEnter={(e) => {
        if (!canHover()) return;
        const el = e.currentTarget;
        window.clearTimeout(hideTimer.current);
        showTimer.current = window.setTimeout(() => show(i, el), 70);
      }}
      onMouseLeave={() => canHover() && hide()}
      onFocus={(e) =>
        e.currentTarget.matches(":focus-visible") && show(i, e.currentTarget)
      }
      onBlur={() => hide()}
      onClick={(e) => {
        // Touch: tap toggles. With a pointer, hover already did the work.
        if (canHover()) return;
        if (scene === i) hide(true);
        else show(i, e.currentTarget);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (scene === i) hide(true);
          else show(i, e.currentTarget);
        }
      }}
    >
      {PHRASES[i]}
    </span>
  );

  const sheet = place === "sheet";

  return (
    <div ref={column}>
      <p className="type-h3 mt-4 text-pretty text-muted-foreground md:text-[1.5rem]">
        Tag Assembly from{" "}
        {/* Slack's own mark, unaltered, bound to the word so the line cannot
            break between them. */}
        <span className="whitespace-nowrap">
          <Image
            src="/images/logos/slack.png"
            alt=""
            width={96}
            height={96}
            className="mr-[0.28em] inline-block size-[0.9em] align-[-0.1em]"
          />
          Slack
        </span>{" "}
        to help manage your clients. Assembly&rsquo;s assistant {chip(0)},{" "}
        {chip(1)} from your clients and {chip(2)}, and your clients hear back
        from you wherever you communicate with them.
      </p>

      {/* The floating demo. Always mounted so its size can be measured; hidden
          until a phrase asks for it. The phone is decorative (the same
          information is in the sentence above), so only it is aria-hidden; the
          phone sheet's close button sits outside that subtree so assistive tech
          can find it. */}
      <div
        ref={peek}
        data-waitlist-peek
        className={`fixed z-[60] transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          scene === null
            ? "pointer-events-none invisible translate-y-1.5 opacity-0"
            : `visible translate-y-0 opacity-100 ${sheet ? "" : "pointer-events-none"}`
        } ${sheet ? "inset-x-4 bottom-[max(12px,env(safe-area-inset-bottom))]" : ""}`}
        style={
          !sheet && place
            ? { left: place.left, top: place.top, width: PEEK_W }
            : undefined
        }
      >
        {/* One centred, width-capped box holds both, so the close button stays
            over the phone's header whatever the screen width. */}
        <div className="relative mx-auto w-full max-w-[380px]">
          <div aria-hidden>
            {scene !== null && <DemoPhone key={scene} sceneIndex={scene} />}
          </div>
          {scene !== null && sheet && (
            // Laid over the phone's header, where the demo's own close used to be.
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => hide(true)}
              className="absolute right-5 top-10 grid size-7 cursor-pointer place-items-center rounded-full border border-border bg-[var(--v69-box)] text-base leading-none text-[var(--v69-ink)]"
            >
              &times;
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
