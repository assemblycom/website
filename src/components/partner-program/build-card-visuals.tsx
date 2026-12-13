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

import { useState, type ComponentType, type ReactNode } from "react";
import {
  IconCalendarDays,
  IconCheck,
  IconDocuments,
  IconForm,
} from "@/components/home/mock-icons";

// Rows are a fixed height so the pill can move by index alone.
const ROW_PX = 44;
// Where the pill rests when nothing is hovered, so the still frame shows one
// client mid-way through.
const DEFAULT_ROW = 2;

// One soft shadow for every floating piece, short enough to finish inside the
// card's padding. The panels are not clipped by their box (the card crops the
// bleed), so the shadow fades out rather than ending on a line.
const PANEL_SHADOW =
  "shadow-[0_1px_2px_rgba(16,24,40,0.05),0_8px_24px_-12px_rgba(16,24,40,0.2)] [[data-theme=dark]_&]:shadow-[0_1px_2px_rgba(0,0,0,0.3),0_10px_28px_-12px_rgba(0,0,0,0.6)]";

// The dark accents (icon buttons, the practice's bubbles, the stage track) are
// foreground-coloured, which flips to near-white in dark mode. There they step
// down to neutral greys: a raised fill with light text, and a softer line.
const INK_FILL =
  "bg-foreground text-background [[data-theme=dark]_&]:bg-white/[0.14] [[data-theme=dark]_&]:text-white/85";
const INK_LINE = "bg-foreground [[data-theme=dark]_&]:bg-white/60";
const INK_BORDER = "border-foreground [[data-theme=dark]_&]:border-white/60";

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
          className={`pointer-events-none absolute inset-x-0 rounded-full bg-[var(--mock-window)] ${PANEL_SHADOW} ring-1 ring-[var(--mock-line)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`}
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

// Stage columns are a fixed width so the segments between markers can be
// placed by arithmetic.
const STAGE_PX = 112;
// The track's left padding, the marker size, and the space a segment leaves
// either side of a marker.
const TRACK_INSET = 20;
const NODE_PX = 20;
const SEG_GAP_PX = 6;
const STAGES = ["Onboarding", "Plan review", "Implementation"];

/**
 * Financial professionals — a close crop of one client's dashboard: who the
 * client is, the stage track, and the next key date, running off the card's
 * edge. Hovering the card moves the client a stage on: the track fills to the
 * next stage, the current one is checked off, and the key date turns over.
 *
 * Driven by the card's `group` hover, in CSS only. The panel bleeds through the
 * card's right padding (the negative inset matches it) so the card's own edge
 * is what crops it; the box itself keeps the other cards' 4/3 height.
 */
export function FinancialClientsVisual() {
  const fade =
    "absolute inset-0 flex items-center justify-center transition-opacity duration-500 motion-reduce:transition-none";
  const done = (
    <span className="flex size-5 items-center justify-center rounded-full bg-[var(--mock-positive-fg)] text-white [[data-theme=dark]_&]:text-background">
      <IconCheck className="size-3" />
    </span>
  );
  // All three markers share the done check's 20px circle, so the track reads
  // as one even row: a ring with a dot for current, an empty ring for next.
  const current = (
    <span
      className={`flex size-5 items-center justify-center rounded-full border-2 ${INK_BORDER}`}
    >
      <span className={`size-1.5 rounded-full ${INK_LINE}`} />
    </span>
  );
  const upcoming = (
    <span className="size-5 rounded-full border-2 border-[var(--mock-well-3)]" />
  );
  const fill = `absolute inset-0 origin-left rounded-full ${INK_LINE} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`;
  // Each node is two states stacked, crossfaded on hover.
  const node = (rest: ReactNode, hover: ReactNode) => (
    <span className="relative size-5 shrink-0">
      <span className={`${fade} group-hover:opacity-0`}>{rest}</span>
      <span className={`${fade} opacity-0 group-hover:opacity-100`}>
        {hover}
      </span>
    </span>
  );

  return (
    <div aria-hidden className={`relative select-none ${VISUAL_BOX}`}>
      <div className="absolute inset-y-0 -right-6 left-0 md:-right-8">
        <div
          className={`absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden rounded-l-2xl bg-[var(--mock-window)] ring-1 ring-[var(--mock-line)] ${PANEL_SHADOW}`}
        >
          {/* Client. */}
          <div className="flex items-center gap-2.5 border-b border-[var(--mock-line)] px-5 py-3.5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--mock-avatar-a-bg)] text-[11px] text-[color:var(--mock-avatar-a-fg)]">
              EH
            </span>
            <span className="whitespace-nowrap text-sm text-foreground">
              Ellison Household
            </span>
          </div>

          {/* Stage track. */}
          <div className="relative px-5 pt-5">
            {/* One segment between each pair of markers, stopping short of
                both so the line never runs under a circle. The first is done;
                the second fills as the client moves on. */}
            {[0, 1].map((seg) => (
              <span
                key={seg}
                className="absolute top-[29px] h-0.5 overflow-hidden rounded-full bg-[var(--mock-well-2)]"
                style={{
                  left: TRACK_INSET + seg * STAGE_PX + NODE_PX + SEG_GAP_PX,
                  width: STAGE_PX - NODE_PX - SEG_GAP_PX * 2,
                }}
              >
                <span
                  className={`${fill} ${seg === 0 ? "" : "scale-x-0 group-hover:scale-x-100"}`}
                />
              </span>
            ))}
            <div className="relative flex">
              {STAGES.map((stage, i) => (
                <div
                  key={stage}
                  className="flex shrink-0 flex-col gap-2.5"
                  style={{ width: STAGE_PX }}
                >
                  {i === 0 && node(done, done)}
                  {i === 1 && node(current, done)}
                  {i === 2 && node(upcoming, current)}
                  <span
                    className={`whitespace-nowrap text-[13px] transition-colors duration-500 ${
                      i === 2
                        ? "text-muted-foreground group-hover:text-foreground"
                        : "text-foreground"
                    }`}
                  >
                    {stage}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Next key date. Both share one cell, so the swap is a crossfade. */}
          <div className="mx-5 mb-5 mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--mock-well)] px-3 py-1.5 text-xs text-muted-foreground">
            <IconCalendarDays className="size-3.5" />
            <span className="grid">
              <span className="col-start-1 row-start-1 transition-opacity duration-500 group-hover:opacity-0 motion-reduce:transition-none">
                Plan review, Mar 4
              </span>
              <span className="col-start-1 row-start-1 opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none">
                Implementation, Apr 1
              </span>
            </span>
          </div>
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
        { name: "Henderson Family", status: "Onboarding" },
        { name: "Northgate Dental", status: "6 of 6 docs" },
        { name: "Ridgeway Builders", status: "4 of 6 docs" },
        { name: "Mara Lin", status: "Onboarding" },
      ]}
    />
  );
}

/**
 * Healthcare practices — a close crop of one patient's panel: the intake form
 * and the patient's thread, running off the card's edge like the financial one.
 * Hovering the card finishes the intake and brings in the practice's reply.
 * CSS only, on the card's `group` hover.
 */
export function HealthcarePatientsVisual() {
  const fade =
    "transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none";

  return (
    <div aria-hidden className={`relative select-none ${VISUAL_BOX}`}>
      <div className="absolute inset-y-0 -right-6 left-0 md:-right-8">
        <div
          className={`absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden rounded-l-2xl bg-[var(--mock-window)] ring-1 ring-[var(--mock-line)] ${PANEL_SHADOW}`}
        >
          {/* Patient. */}
          <div className="flex items-center gap-2.5 border-b border-[var(--mock-line)] px-5 py-3.5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--mock-avatar-c-bg)] text-[11px] text-[color:var(--mock-avatar-c-fg)]">
              GK
            </span>
            <span className="whitespace-nowrap text-sm text-foreground">
              Grace Kim
            </span>
          </div>

          <div className="flex flex-col gap-3 px-5 pb-5 pt-4">
            {/* Intake form, finished on hover. The same pill as the financial
                card's key date, so the two pictures read as one set. */}
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-[var(--mock-well)] px-3 py-1.5 text-xs text-muted-foreground">
              <span className="grid size-3.5 place-items-center">
                <IconForm
                  className={`col-start-1 row-start-1 size-3.5 ${fade} group-hover:opacity-0`}
                />
                <span
                  className={`col-start-1 row-start-1 flex size-3.5 items-center justify-center rounded-full bg-[var(--mock-positive-fg)] text-white [[data-theme=dark]_&]:text-background opacity-0 ${fade} group-hover:opacity-100`}
                >
                  <IconCheck className="size-2.5" />
                </span>
              </span>
              <span className="grid">
                <span
                  className={`col-start-1 row-start-1 whitespace-nowrap ${fade} group-hover:opacity-0`}
                >
                  Intake form, 3 of 5
                </span>
                <span
                  className={`col-start-1 row-start-1 whitespace-nowrap opacity-0 ${fade} group-hover:opacity-100`}
                >
                  Intake form complete
                </span>
              </span>
            </span>

            {/* The thread: the patient on the left, the practice on the right.
                The panel's right edge is the card's, so pr-5 keeps the reply
                clear of the crop. */}
            <div className="flex flex-col gap-2 text-[13px]">
              <span className="self-start whitespace-nowrap rounded-2xl rounded-bl-md bg-[var(--mock-well-2)] px-3 py-2 text-foreground">
                Do I need to bring anything?
              </span>
              {/* Typing at rest, the reply on hover: one cell, crossfaded, so
                  the thread never jumps. */}
              <span className="grid justify-items-end self-end">
                <span
                  className={`col-start-1 row-start-1 flex items-center gap-1 rounded-2xl rounded-br-md px-3 py-2.5 ${INK_FILL} ${fade} group-hover:opacity-0`}
                >
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="size-1 animate-pulse rounded-full bg-current motion-reduce:animate-none"
                      style={{ animationDelay: `${dot * 200}ms` }}
                    />
                  ))}
                </span>
                <span
                  className={`col-start-1 row-start-1 translate-y-1 whitespace-nowrap rounded-2xl rounded-br-md px-3 py-2 opacity-0 ${INK_FILL} ${fade} group-hover:translate-y-0 group-hover:opacity-100`}
                >
                  Just your ID. See you Thursday
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
