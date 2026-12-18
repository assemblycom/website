"use client";

// ─────────────────────────────────────────────────────────────────────────
// PARTNER EARN TOUR — "What you earn": one large frame that shows the three
// ways a partner makes money one at a time, with the three cards under it as
// the legend. The rule above each card fills while its panel is showing, then
// hands off to the next, looping (the homepage How it works pattern). Click a
// card to jump to it. The clock only runs while the section is on screen.
//
// The panels: a quote the partner prices, a retainer billed every month, and
// the 20% share Assembly pays on top. Same partner and client names as the
// hero, so the page reads as one story. Colours come from the shared mock
// tokens in globals.css, the same ones the hero visual uses.
// ─────────────────────────────────────────────────────────────────────────

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  IconBloomhouseMark,
  IconBrandMark,
  IconLedgerline,
} from "@/components/home/mock-icons";

const MONO = { fontFamily: "var(--font-diatype-mono)" };

/** One panel inside the frame: no shadow, an outline unless it sits over a
    photograph. */
export function EarnPanel({
  children,
  outline = true,
}: {
  children: ReactNode;
  /** Off over a photograph; in dark the panel there also takes the mock's
      lightest gray so it stands off the picture. */
  outline?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden rounded-xl bg-[var(--mock-window)] text-sm ${outline ? "border border-[var(--mock-line)]" : "[[data-theme=dark]_&]:bg-[var(--mock-well-3)]"}`}
    >
      {children}
    </div>
  );
}

function ClientMark({ children, tint }: { children: ReactNode; tint: string }) {
  return (
    <span
      className={`flex size-7 shrink-0 items-center justify-center rounded-md ${tint}`}
    >
      {children}
    </span>
  );
}

const LEDGERLINE_TINT =
  "bg-[var(--mock-avatar-c-bg)] text-[color:var(--mock-avatar-c-fg)]";

/** Card header: the client the shot is about, and what the document is. */
function ClientHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-[var(--mock-line)] px-4 py-3">
      <ClientMark tint={LEDGERLINE_TINT}>
        <IconLedgerline className="size-4" />
      </ClientMark>
      <span className="min-w-0 flex-1">
        <span className="block truncate leading-tight text-foreground">
          {title}
        </span>
        <span className="mt-0.5 block truncate text-xs leading-tight text-muted-foreground">
          {sub}
        </span>
      </span>
    </div>
  );
}

const QUOTE_LINES = [
  { label: "Workspace setup", amount: "$1,800" },
  { label: "Branded client portal", amount: "$2,400" },
  { label: "Onboarding app", amount: "$1,600" },
];

/** Custom builds — a quote the partner prices line by line. */
function EarnBuildsPanel() {
  return (
    <EarnPanel>
      <ClientHeader title="Client portal build" sub="Quote for Ledgerline" />
      <div className="flex flex-col gap-2.5 px-4 py-3.5">
        {QUOTE_LINES.map((line) => (
          <div key={line.label} className="flex items-center justify-between">
            <span className="text-muted-foreground">{line.label}</span>
            <span className="tabular-nums text-foreground">{line.amount}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-[var(--mock-line)] bg-[var(--mock-well-soft)] px-4 py-3">
        <span className="text-foreground">Total</span>
        <span className="text-[15px] tabular-nums text-foreground">$5,800</span>
      </div>
    </EarnPanel>
  );
}

// What the retainer paid for this month: the requests the partner handled.
const RETAINER_REQUESTS = [
  { label: "Tax documents page", date: "Jun 4" },
  { label: "New intake form", date: "Jun 12" },
  { label: "Invoice reminders", date: "Jun 20" },
];

/** Monthly retainers — a set fee for upkeep and new requests. Laid out like
    the build quote beside it: header, rows, a total. */
function EarnRetainerPanel() {
  return (
    <EarnPanel>
      <ClientHeader
        title="Upkeep and new requests"
        sub="Retainer for Ledgerline"
      />
      <div className="flex flex-col gap-2.5 px-4 py-3.5">
        {RETAINER_REQUESTS.map((req) => (
          <div key={req.label} className="flex items-center justify-between">
            <span className="text-muted-foreground">{req.label}</span>
            <span className="tabular-nums text-muted-foreground">
              {req.date}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-[var(--mock-line)] bg-[var(--mock-well-soft)] px-4 py-3">
        <span className="text-foreground">June retainer</span>
        <span className="text-[15px] tabular-nums text-foreground">$750</span>
      </div>
    </EarnPanel>
  );
}

const SHARE_ROWS = [
  {
    name: "Ledgerline",
    amount: "$468",
    mark: <IconLedgerline className="size-4" />,
    tint: LEDGERLINE_TINT,
  },
  {
    name: "Brandmages",
    amount: "$432",
    mark: <IconBrandMark className="size-4" />,
    tint: "bg-[var(--mock-avatar-b-bg)] text-[color:var(--mock-avatar-b-fg)]",
  },
  {
    name: "Fieldstone Advisory",
    amount: "$336",
    mark: <IconBloomhouseMark className="size-4" />,
    tint: "bg-[var(--mock-avatar-a-bg)] text-[color:var(--mock-avatar-a-fg)]",
  },
];

/** 20% from Assembly — the partner's share, client by client. */
function EarnSharePanel() {
  return (
    <EarnPanel>
      <div className="border-b border-[var(--mock-line)] px-4 py-3.5">
        <span className="block text-xs leading-tight text-muted-foreground">
          Partner earnings from Assembly
        </span>
        <span className="mt-1.5 block text-[22px] leading-none tabular-nums text-foreground">
          $1,236
        </span>
      </div>
      <div className="flex flex-col gap-2.5 px-4 py-3.5">
        {SHARE_ROWS.map((row) => (
          <div key={row.name} className="flex items-center gap-2.5">
            <ClientMark tint={row.tint}>{row.mark}</ClientMark>
            <span className="min-w-0 flex-1 truncate text-foreground">
              {row.name}
            </span>
            <span className="tabular-nums text-foreground">{row.amount}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--mock-line)] bg-[var(--mock-well-soft)] px-4 py-3 text-xs text-muted-foreground">
        <span style={MONO}>20%</span> of each client&rsquo;s first year
      </div>
    </EarnPanel>
  );
}

// How long each panel holds before the tour moves on: long enough to read it.
const DWELL_MS = 5000;
// One long throttled frame must never jump the bar.
const MAX_FRAME_MS = 64;

const PANELS = [EarnBuildsPanel, EarnRetainerPanel, EarnSharePanel];

export function PartnerEarnTour({
  cards,
}: {
  cards: { title: string; body: string }[];
}) {
  const [active, setActive] = useState(0);
  // Refs so the rAF loop paints the bars directly, with no render per frame.
  const activeRef = useRef(0);
  const progressRef = useRef(0);
  const onScreenRef = useRef(true);
  // With reduced motion the active card's rule is simply full; nothing sweeps.
  const reducedRef = useRef(false);
  // Once a visitor picks a card the tour stops, so they can read it for as
  // long as they need.
  const pickedRef = useRef(false);
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);

  const paint = () => {
    fills.current.forEach((el, i) => {
      if (!el) return;
      const full =
        reducedRef.current || pickedRef.current ? 1 : progressRef.current;
      el.style.transform = `scaleX(${i === activeRef.current ? full : 0})`;
    });
  };

  const activate = (i: number) => {
    pickedRef.current = true;
    activeRef.current = i;
    progressRef.current = 0;
    paint();
    setActive(i);
  };

  useEffect(() => {
    // Reduced motion keeps the cards clickable but never advances on its own.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reducedRef.current = true;
      return;
    }

    const el = rootRef.current;
    let io: IntersectionObserver | undefined;
    if (el && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([entry]) => {
        onScreenRef.current = entry.isIntersecting;
      });
      io.observe(el);
    }

    let raf = 0;
    let last = 0;
    const tick = (ts: number) => {
      if (pickedRef.current || !onScreenRef.current || document.hidden) {
        // Resume with a fresh delta rather than one leap for the time away.
        last = 0;
      } else {
        if (!last) last = ts;
        progressRef.current += Math.min(ts - last, MAX_FRAME_MS) / DWELL_MS;
        last = ts;
        if (progressRef.current >= 1) {
          // Move the ref in the same frame, or the finished bar flashes full.
          progressRef.current = 0;
          activeRef.current = (activeRef.current + 1) % PANELS.length;
          setActive(activeRef.current);
        }
      }
      paint();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef}>
      {/* All panels share one grid cell, so the frame holds the tallest one's
          height and never jumps between them. */}
      <div
        aria-hidden
        className="pointer-events-none grid select-none overflow-hidden rounded-xl bg-[var(--surface)] px-6 py-12 ring-1 ring-black/[0.05] sm:px-10 md:py-20 [[data-theme=dark]_&]:ring-white/[0.08]"
      >
        {PANELS.map((Panel, i) => (
          <div
            key={i}
            className={`col-start-1 row-start-1 mx-auto flex w-full max-w-[420px] items-center transition-opacity duration-700 ease-out motion-reduce:transition-none ${
              active === i ? "opacity-100" : "opacity-0"
            }`}
          >
            <Panel />
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-8 md:mt-12 lg:grid-cols-3">
        {cards.map((card, i) => (
          <button
            key={card.title}
            type="button"
            onClick={() => activate(i)}
            aria-pressed={active === i}
            className="group block text-left"
          >
            {/* The card's rule doubles as its progress bar. It starts full on the
                first card so the still, server-rendered frame reads right. */}
            <span className="relative block h-0.5 overflow-hidden bg-border [[data-theme=dark]_&]:bg-white/15">
              <span
                ref={(el) => {
                  fills.current[i] = el;
                }}
                className="absolute inset-0 origin-left bg-foreground"
                style={{ transform: i === 0 ? "scaleX(1)" : "scaleX(0)" }}
              />
            </span>
            <h3
              className={`mt-6 text-base leading-snug transition-colors ${
                active === i
                  ? "text-foreground"
                  : "text-muted-foreground group-hover:text-foreground"
              }`}
            >
              {card.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {card.body}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
