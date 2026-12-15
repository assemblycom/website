"use client";

// ─────────────────────────────────────────────────────────────────────────
// WHAT YOU CAN BUILD (V2) — one picture per vertical, each saying its card's
// copy. Financial professionals and healthcare practices are close crops of
// one client's panel that move a step on when the card is hovered; accountants
// get a client list where hovering a row slides a white pill onto it.
//
// Decorative (aria-hidden): the hovers demo the picture, they are not controls.
// Colours come from the shared mock tokens in globals.css.
// ─────────────────────────────────────────────────────────────────────────

import { useState, type ComponentType } from "react";
import { IconDocuments } from "@/components/home/mock-icons";

// Rows are a fixed height so the pill can move by index alone.
const ROW_PX = 44;
// Where the pill rests when nothing is hovered, so the still frame shows one
// client mid-way through.
const DEFAULT_ROW = 2;

// The dark icon buttons are foreground-coloured, which flips to near-white in
// dark mode. There they step down to a raised gray fill with light text.
const INK_FILL =
  "bg-foreground text-background [[data-theme=dark]_&]:bg-white/[0.14] [[data-theme=dark]_&]:text-white/85";

// Below lg the cards stack full width, where a 4:3 box grows taller than the
// panels inside it; a fixed height keeps the three visuals compact there.
const VISUAL_BOX = "h-[260px] lg:h-auto lg:aspect-[4/3]";

const TINTS = [
  "bg-[var(--mock-avatar-a-bg)] text-[color:var(--mock-avatar-a-fg)]",
  "bg-[var(--mock-avatar-b-bg)] text-[color:var(--mock-avatar-b-fg)]",
  "bg-[var(--mock-avatar-c-bg)] text-[color:var(--mock-avatar-c-fg)]",
];

type Row = { name: string; status: string };

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((part) => /^[A-Za-z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

function HoverList({
  rows,
  Icon,
}: {
  rows: Row[];
  Icon: ComponentType<{ className?: string }>;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? DEFAULT_ROW;

  return (
    <div
      aria-hidden
      className={`relative select-none overflow-hidden ${VISUAL_BOX}`}
    >
      <ul
        className="absolute inset-x-1 top-1/2 max-w-[420px] -translate-y-1/2"
        onMouseLeave={() => setHovered(null)}
      >
        {/* The pill sits behind the rows and slides to the active one. */}
        <li
          className={`pointer-events-none absolute inset-x-0 rounded-full bg-[var(--mock-window)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`}
          style={{
            height: ROW_PX,
            transform: `translateY(${active * ROW_PX}px)`,
          }}
        />
        {rows.map((row, i) => (
          <li
            key={row.name}
            onMouseEnter={() => setHovered(i)}
            className="relative flex items-center px-2"
            style={{ height: ROW_PX }}
          >
            <span
              className={`mr-3 flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] ${TINTS[i % TINTS.length]}`}
            >
              {initials(row.name)}
            </span>
            <span className="min-w-0 flex-1 truncate text-sm text-foreground">
              {row.name}
            </span>
            {/* Takes no width until its row is active, so names elsewhere in
                the list use the whole row instead of truncating. */}
            <span
              className={`flex shrink-0 items-center gap-2 overflow-hidden transition-[max-width,opacity] duration-300 motion-reduce:transition-none ${
                active === i
                  ? "max-w-[180px] pl-2 opacity-100"
                  : "max-w-0 opacity-0"
              }`}
            >
              <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">
                {row.status}
              </span>
              <span
                className={`flex size-7 items-center justify-center rounded-full ${INK_FILL}`}
              >
                <Icon className="size-4" />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const STAGES = ["Onboarding", "Plan review", "Implementation"];

/**
 * Financial professionals — a close crop of one client's dashboard: who the
 * client is and the stage track, running off the card's edge. Hovering the
 * card moves the client a stage on: the track fills to the next stage and the
 * current one is checked off.
 *
 * Driven by the card's `group` hover, in CSS only. The panel bleeds through the
 * card's right padding (the negative inset matches it) so the card's own edge
 * is what crops it; the box itself keeps the other cards' 4/3 height.
 */
export function FinancialClientsVisual() {
  // One bar per stage: done is full, the current one is half way, the next is
  // empty, and hovering moves the client on a stage. The fill grows in width,
  // not scale, so its round end stays round. Dark keeps light's deep green:
  // its own mint glowed as a solid bar.
  const bar = (fill: string) => (
    <span className="relative block h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/[0.16]">
      <span
        className={`absolute inset-y-0 left-0 rounded-full bg-[var(--mock-positive-fg)] [[data-theme=dark]_&]:bg-[#1d7f45] transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${fill}`}
      />
    </span>
  );
  // Text that changes with the hover: both states share one cell, so the
  // line never reflows as they crossfade.
  const swap = (rest: string, hover: string) => (
    <span className="inline-grid">
      <span className="col-start-1 row-start-1 transition-opacity duration-500 group-hover:opacity-0 motion-reduce:transition-none">
        {rest}
      </span>
      <span className="col-start-1 row-start-1 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none">
        {hover}
      </span>
    </span>
  );

  return (
    <div
      aria-hidden
      className={`flex select-none items-center justify-center ${VISUAL_BOX}`}
    >
      {/* Just the plan, whole and centred on the card. */}
      <div className="w-full max-w-[280px] rounded-2xl bg-[var(--mock-window)] p-5">
        {/* The stage the client is in, how far along, then the track. */}
        <div className="flex items-baseline justify-between gap-3 text-[13px]">
          <span className="text-foreground">{swap(STAGES[1], STAGES[2])}</span>
          <span className="tabular-nums text-muted-foreground">
            {swap(`2 of ${STAGES.length}`, `3 of ${STAGES.length}`)}
          </span>
        </div>
        <div className="mt-2.5 flex gap-1">
          {bar("w-full")}
          {bar("w-1/2 group-hover:w-full")}
          {bar("w-0 group-hover:w-1/2")}
        </div>
      </div>
    </div>
  );
}

/** Accountants — onboarding and document collection, per engagement. */
export function AccountantEngagementsVisual() {
  return (
    <HoverList
      Icon={IconDocuments}
      rows={[
        { name: "Henderson Family", status: "Invite sent" },
        { name: "Northgate Dental", status: "All docs in" },
        { name: "Ridgeway Co", status: "2 missing" },
        { name: "Mara Lin", status: "Onboarding" },
      ]}
    />
  );
}

/**
 * Healthcare practices — just the patient's thread, straight on the card: their
 * question and the practice typing back.
 */
export function HealthcarePatientsVisual() {
  return (
    <div
      aria-hidden
      className={`flex select-none items-center justify-center px-6 md:px-8 ${VISUAL_BOX}`}
    >
      {/* Capped so the two sides read as one conversation on a wide card. */}
      <div className="flex w-full max-w-[320px] flex-col gap-2.5 text-[15px]">
        {/* The patient's bubble: white on the gray card, no outline. */}
        <span className="self-start whitespace-nowrap rounded-2xl bg-[var(--mock-window)] px-4 py-2.5 text-foreground [[data-theme=dark]_&]:bg-[var(--mock-well-2)]">
          Hi, I just sent my intake form
        </span>
        {/* The practice is replying. */}
        <span className="flex items-center gap-1.5 self-end rounded-2xl bg-[var(--mock-well-3)] px-4 py-3.5 text-muted-foreground">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="size-2 animate-[typing-dot_1.2s_ease-in-out_infinite] rounded-full bg-current motion-reduce:animate-none"
              style={{ animationDelay: `${dot * 150}ms` }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
