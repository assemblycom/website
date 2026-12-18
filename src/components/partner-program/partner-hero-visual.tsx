"use client";

// ─────────────────────────────────────────────────────────────────────────
// PARTNER HERO VISUAL — one partner, many branded clients. A row of tabs across
// the top switches between the partner's client workspaces; below it sits the
// portal that client's customers see, in that firm's own brand colour, mark
// and content. One point of view per layer: the tabs are the partner's, the
// window is the client's.
//
// The tabs are real buttons; the portal is decorative (aria-hidden). The
// portal is sized in container-query width units (cqw) off the frame so it
// scales as one picture, with px floors on the type so it stays legible on a
// phone, where the rail also drops to icons only.
//
// Brand colours are each client's own, so they stay fixed across themes; they
// reuse the light --mock-avatar-*-fg hues so the tab tile and the portal rail
// read as the same firm.
// ─────────────────────────────────────────────────────────────────────────

import { MOCK_PRIMARY } from "@/components/ui/mock-type";
import { useState, type ReactNode } from "react";
import {
  IconBloomhouseMark,
  IconBrandMark,
  IconCalendar,
  IconCard,
  IconChartScatter,
  IconChat,
  IconChecks,
  IconClipboard,
  IconDocuments,
  IconFolder,
  IconHome,
  IconLedgerline,
  IconMenu,
  IconPen,
} from "@/components/home/mock-icons";
import { PhoneShell } from "@/components/home/phone-shell";

type BannerPattern = "fan" | "converge" | "loops";

type Client = {
  id: string;
  name: string;
  brand: string;
  mark: (className: string) => ReactNode;
  /** The banner: a deep complement of the brand, and its lines a lighter
   * step of the same hue, so it reads as one colour with a pattern in it. */
  banner: { ground: string; lines: string; pattern: BannerPattern };
  user: string;
  /** The firm's apps in the portal sidebar, after Home. */
  apps: NavItem[];
  /** Pending count per action, in ACTIONS order. */
  pending: [number, number, number, number];
};

const NAV_ICON = "size-3.5 sm:size-[1cqw]";

type NavItem = { icon: ReactNode; label: string };

// Home leads every portal; the apps after it are the ones each firm chose.
const PORTAL_HOME: NavItem = {
  icon: <IconHome className={NAV_ICON} />,
  label: "Home",
};

const CLIENTS: Client[] = [
  {
    id: "ledgerline",
    name: "Ledgerline",
    brand: "#1f6f4a",
    banner: { ground: "#5e1f33", lines: "#8c3a56", pattern: "fan" },
    mark: (c) => <IconLedgerline className={c} />,
    user: "Dana",
    apps: [
      { icon: <IconDocuments className={NAV_ICON} />, label: "Documents" },
      { icon: <IconCard className={NAV_ICON} />, label: "Billing" },
      { icon: <IconChecks className={NAV_ICON} />, label: "Tasks" },
      { icon: <IconChat className={NAV_ICON} />, label: "Messages" },
    ],
    pending: [2, 1, 3, 1],
  },
  {
    id: "brandmages",
    name: "Brandmages",
    brand: "#5b3bbd",
    banner: { ground: "#464a53", lines: "#62666f", pattern: "loops" },
    mark: (c) => <IconBrandMark className={c} />,
    user: "Theo",
    apps: [
      { icon: <IconFolder className={NAV_ICON} />, label: "Projects" },
      { icon: <IconChecks className={NAV_ICON} />, label: "Approvals" },
      { icon: <IconChat className={NAV_ICON} />, label: "Messages" },
      { icon: <IconCard className={NAV_ICON} />, label: "Billing" },
    ],
    pending: [1, 1, 1, 1],
  },
  {
    id: "fieldstone",
    name: "Fieldstone",
    brand: "#2f5bc4",
    banner: {
      ground: "#9a4c34",
      lines: "rgba(255, 232, 222, 0.35)",
      pattern: "converge",
    },
    mark: (c) => <IconBloomhouseMark className={c} />,
    user: "Priya",
    apps: [
      { icon: <IconChartScatter className={NAV_ICON} />, label: "Portfolio" },
      { icon: <IconCalendar className={NAV_ICON} />, label: "Meetings" },
      { icon: <IconDocuments className={NAV_ICON} />, label: "Documents" },
      { icon: <IconChat className={NAV_ICON} />, label: "Messages" },
    ],
    pending: [1, 2, 1, 1],
  },
];

const ACTION_ICON = "size-3.5 sm:size-[1.2cqw]";

// The four glyphs come from different sets, each padded differently in its own
// box, so each is scaled until its drawn shape fills the same ~70% of the slot.

/** The client home's Your actions tiles: label, then the noun for its count. */
const ACTIONS = [
  {
    icon: <IconCard className="size-full" />,
    label: "Invoices",
    unit: "invoice",
  },
  {
    icon: <IconPen className="size-[71%]" />,
    label: "Contracts",
    unit: "contract",
  },
  {
    icon: <IconChecks className="size-[114%] shrink-0" />,
    label: "Tasks",
    unit: "task",
  },
  {
    icon: <IconClipboard className="size-full" />,
    label: "Forms",
    unit: "form",
  },
];

// The banner's string-art lines: each joins a point on the top edge to the
// point with the same index on the bottom edge. The points bunch up around a
// different spot on each edge, so the lines stand upright at the ends and
// sweep into a fan across the middle.
const BANNER_LINE_COUNT = 90;

function bunched(t: number, centre: number) {
  const steps = 400;
  const density = (u: number) =>
    1 - 0.8 * Math.exp(-(((u - centre) / 0.17) ** 2));
  let total = 0;
  let upTo = 0;
  for (let i = 0; i < steps; i++) {
    const u = (i + 0.5) / steps;
    total += density(u);
    if (u < t) upTo += density(u);
  }
  return upTo / total;
}

const BANNER_LINES = Array.from({ length: BANNER_LINE_COUNT }, (_, i) => {
  const t = i / (BANNER_LINE_COUNT - 1);
  return { top: bunched(t, 0.66) * 100, bottom: bunched(t, 0.34) * 100 };
});

// Brandmages' loops: ellipses that all touch the same top and bottom line,
// opening from a sliver into a full circle as they move right. The middle
// ones lean over, the way a coil does when it is pulled out flat.
const LOOP_BOX = { width: 540, height: 100 };
const LOOP_COUNT = 26;
const LOOP_RY = 40;

const LOOPS = Array.from({ length: LOOP_COUNT }, (_, i) => {
  const t = i / (LOOP_COUNT - 1);
  // Opening runs over the first three quarters; the rest are full circles.
  const u = Math.min(1, t / 0.75);
  return {
    cx: 30 + 460 * (1 - (1 - t) ** 1.15),
    rx: Math.max(0.6, LOOP_RY * u ** 1.3),
    lean: 50 * Math.sin(Math.PI * u) * (1 - u),
  };
});

// Fieldstone's lines: evenly spaced along the top, all drawn down to one point
// at the bottom centre. The outer ones barely lean; the middle ones gather in.
const CONVERGE_LINES = BANNER_LINES.map((_, i) => {
  const t = i / (BANNER_LINE_COUNT - 1);
  const offset = t - 0.5;
  return {
    top: t * 100,
    bottom: (0.5 + Math.sign(offset) * 2 * offset ** 2) * 100,
  };
});

/** Stand-in for the banner image a firm uploads. */
function Banner({
  ground,
  lines,
  pattern,
  sparse = false,
}: {
  ground: string;
  lines: string;
  pattern: BannerPattern;
  /** Every other line, for the phone's narrow banner where all of them
      pack into a solid sheet. */
  sparse?: boolean;
}) {
  const stroke = {
    stroke: lines,
    strokeWidth: 1,
    fill: "none",
    vectorEffect: "non-scaling-stroke" as const,
  };
  return (
    <div
      className="relative h-20 shrink-0 overflow-hidden rounded-lg sm:h-[13cqw] sm:rounded-[0.8cqw]"
      style={{ backgroundColor: ground }}
    >
      {pattern === "fan" || pattern === "converge" ? (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          {(pattern === "fan" ? BANNER_LINES : CONVERGE_LINES)
            .filter((_, i) => !sparse || i % 2 === 0)
            .map((l, i) => (
              <line
                key={i}
                x1={l.top}
                y1={0}
                x2={l.bottom}
                y2={100}
                {...stroke}
              />
            ))}
        </svg>
      ) : (
        // Sliced rather than stretched, so the circles stay round.
        <svg
          viewBox={`0 0 ${LOOP_BOX.width} ${LOOP_BOX.height}`}
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          {LOOPS.map((l, i) => (
            <ellipse
              key={i}
              rx={l.rx}
              ry={LOOP_RY}
              transform={`translate(${l.cx} ${LOOP_BOX.height / 2}) skewX(${l.lean})`}
              {...stroke}
            />
          ))}
        </svg>
      )}
    </div>
  );
}

/** Type scales with the frame but never drops below a readable floor. The
    factors put it on the solution pages' hero scale at desktop width. */
const fs = (cqw: number, minPx: number) => ({
  fontSize: `max(${minPx}px, ${cqw}cqw)`,
});

export function PartnerHeroVisual() {
  const [activeId, setActiveId] = useState(CLIENTS[0].id);
  const client = CLIENTS.find((c) => c.id === activeId) ?? CLIENTS[0];

  // The client home as the product draws it: greeting, the firm's banner,
  // then what is waiting on the client.
  // In the phone the action tiles stack: two across a phone screen cut
  // their labels short.
  const home = (inPhone: boolean) => (
    <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-hidden p-3.5 sm:gap-[1.5cqw] sm:p-[2.2cqw]">
      <div className="flex shrink-0 flex-col gap-1.5 sm:gap-[0.6cqw]">
        <span
          className="truncate leading-tight text-foreground"
          style={fs(1.15, 15)}
        >
          Good morning, {client.user}
        </span>
        <span
          className="leading-snug text-muted-foreground"
          style={fs(0.83, 11)}
        >
          {inPhone ? (
            "Here's your day"
          ) : (
            <>Here&apos;s what needs your attention today</>
          )}
        </span>
      </div>

      <Banner {...client.banner} sparse={inPhone} />

      <div className="shrink-0 rounded-lg border border-[var(--mock-line)] bg-[var(--mock-well-soft)] p-3 sm:rounded-[0.9cqw] sm:p-[1.4cqw] [[data-theme=dark]_&]:border-[var(--mock-well-3)] [[data-theme=dark]_&]:bg-[var(--mock-well)]">
        <span
          className="block leading-none text-foreground"
          style={fs(0.95, 13)}
        >
          Your actions
        </span>
        <span
          className="mt-1.5 block leading-none text-muted-foreground sm:mt-[0.6cqw]"
          style={fs(0.8, 11)}
        >
          You have{" "}
          <span className="text-foreground">
            {client.pending.reduce((a, b) => a + b, 0)}
          </span>{" "}
          pending items
        </span>
        <div
          className={`mt-2.5 grid gap-1.5 sm:mt-[1.1cqw] sm:gap-[0.9cqw] ${inPhone ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-4"}`}
        >
          {ACTIONS.map((a, i) => {
            const n = client.pending[i];
            return (
              <div
                key={a.label}
                className="flex flex-col gap-1.5 rounded-md border border-[var(--mock-line)] bg-[var(--mock-window)] p-2 sm:gap-[0.7cqw] sm:rounded-[0.6cqw] sm:p-[1cqw] [[data-theme=dark]_&]:border-[var(--mock-well-3)] [[data-theme=dark]_&]:bg-[var(--mock-well-2)]"
              >
                <div className="flex items-center gap-2 text-foreground sm:gap-[0.7cqw]">
                  {/* A square gray tile behind each glyph, one well step
                          darker than the tile so it reads against it. */}
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-[5px] bg-[var(--mock-well-3)] sm:size-[2.1cqw] sm:rounded-[0.5cqw]">
                    <span
                      className={`flex items-center justify-center text-muted-foreground ${ACTION_ICON}`}
                    >
                      {a.icon}
                    </span>
                  </span>
                  <span
                    className="min-w-0 flex-1 truncate leading-none"
                    style={fs(0.8, 11)}
                  >
                    {a.label}
                  </span>
                </div>
                <span
                  className="truncate leading-none text-muted-foreground"
                  style={fs(0.76, 10)}
                >
                  <span className="text-foreground">{n}</span> {a.unit}
                  {n === 1 ? "" : "s"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  // The firm's rail, in its own brand. Fixed pixels, not cqw, and class for
  // class the solution pages' branded rail (branded-portal-visual's), so the
  // two heroes draw one sidebar.
  const rail = (
    <div
      // Toned down in dark, where the full brand colour was the brightest
      // patch in the shot: mixed toward black so it still reads as the firm's.
      className="flex w-[160px] shrink-0 flex-col gap-[2px] bg-[var(--rail)] px-2.5 py-3 text-white [[data-theme=dark]_&]:bg-[color-mix(in_oklab,var(--rail)_60%,black)]"
      style={{ "--rail": client.brand } as React.CSSProperties}
    >
      <span className="flex items-center gap-2 px-2 pb-3">
        <span
          className="flex size-[18px] shrink-0 items-center justify-center rounded-[4px] bg-white"
          style={{ color: client.brand }}
        >
          {client.mark("size-[12px]")}
        </span>
        <span className={`truncate text-white ${MOCK_PRIMARY}`}>
          {client.name}
        </span>
      </span>
      {[PORTAL_HOME, ...client.apps].map((n, i) => (
        <span
          key={n.label}
          className={`flex items-center gap-2 rounded-[4px] px-2 py-[6px] ${MOCK_PRIMARY} ${
            i === 0
              ? "bg-white/15 text-white [[data-theme=dark]_&]:bg-white/[0.09]"
              : "text-white/70"
          }`}
        >
          <span className="flex shrink-0 items-center [&>svg]:size-[12px]">
            {n.icon}
          </span>
          <span className="truncate">{n.label}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative flex w-full select-none flex-col overflow-hidden rounded-xl bg-[var(--surface)] ring-1 ring-black/[0.05] [container-type:inline-size] sm:h-auto sm:aspect-[16/7]">
      {/* Client workspace tabs: under the phone on phones, above the window
          from sm. */}
      <div
        role="tablist"
        aria-label="Client workspaces"
        className="order-last grid shrink-0 grid-cols-3 gap-1 p-1.5 sm:order-none sm:p-2"
      >
        {CLIENTS.map((c) => {
          const active = c.id === client.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(c.id)}
              className={`flex min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-1.5 py-2 text-xs transition-colors sm:gap-2 sm:px-2 sm:py-2.5 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 ${
                active
                  ? "bg-[var(--mock-window)] text-foreground ring-1 ring-black/[0.06] [[data-theme=dark]_&]:bg-[var(--mock-well-2)] [[data-theme=dark]_&]:ring-white/[0.08]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {/* Solid brand fill, not the pale tint: the tint washed out on
                  the gray tab strip. */}
              <span
                className="flex size-4 shrink-0 items-center justify-center rounded-[4px] text-white sm:size-5 sm:rounded-[5px]"
                style={{ backgroundColor: c.brand }}
              >
                {c.mark("size-2.5 sm:size-3")}
              </span>
              <span className="truncate">{c.name}</span>
            </button>
          );
        })}
      </div>

      {/* The active client's portal, running off the bottom edge: in a phone
          on phones, as the client portal page shows it, and in a desktop
          window from sm. Dark stacks darkest at the back and a step lighter
          per layer (well, window, card, tiles), with hairline edges, so the
          layers separate instead of muddying together. */}
      <div
        aria-hidden
        className="pointer-events-none relative mx-1.5 mt-1.5 min-h-0 flex-1 rounded-lg border border-black/[0.05] sm:mx-0 sm:mt-0 sm:rounded-xl sm:rounded-b-none sm:border-b-0 bg-[var(--mock-well-soft)] [[data-theme=dark]_&]:border-white/[0.06] [[data-theme=dark]_&]:bg-[var(--card)]"
      >
        {/* The phone sets the height and runs past the well's bottom edge, so
            it bleeds off the frame with no gap or foot line under it. */}
        <div className="relative overflow-hidden rounded-b-[7px] px-6 pt-6 sm:hidden">
          <div
            key={client.id}
            className="mx-auto -mb-4 w-full max-w-[260px] animate-fade-in motion-reduce:animate-none"
          >
            <PhoneShell
              melt={false}
              sideButtons={false}
              squareFoot
              screenBg="bg-[var(--mock-window)]"
            >
              {/* The portal's phone bar, as on the home page's phone: the
                  side menu folds into a button, with the page's name. */}
              <div className="flex shrink-0 items-center gap-2.5 border-b border-[var(--mock-line)] px-3.5 py-2">
                <span className="flex size-[22px] shrink-0 items-center justify-center rounded-[4px] border border-[var(--mock-line)] text-foreground">
                  <IconMenu className="size-[11px]" />
                </span>
                <span className="text-[13px] text-foreground">Home</span>
              </div>
              {home(true)}
            </PhoneShell>
          </div>
          {/* Softens the cut at the well's edge: a light blur that fades in,
              under a wash of the well's own color. The block is rounded to
              the well's inner corner (8px less its 1px border), and so is
              the wash itself: browsers don't clip a backdrop blur to a parent's
              rounded corners. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 rounded-b-[7px] bg-gradient-to-t from-[var(--mock-well-soft)] to-transparent [[data-theme=dark]_&]:from-[var(--card)] backdrop-blur-[2px] [mask-image:linear-gradient(to_top,black_30%,transparent)]"
          />
        </div>
        <div
          key={client.id}
          className="mock-edge absolute inset-x-[4%] bottom-0 top-[6%] hidden animate-fade-in overflow-hidden rounded-t-[1.2cqw] border border-b-0 border-[var(--mock-line)] bg-[var(--mock-window)] motion-reduce:animate-none sm:flex"
        >
          {rail}
          {home(false)}
        </div>
      </div>
    </div>
  );
}
