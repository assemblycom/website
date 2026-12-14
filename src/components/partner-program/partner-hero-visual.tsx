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

import { useState, type ReactNode } from "react";
import {
  IconAreaChart,
  IconBloomhouseMark,
  IconCard,
  IconChat,
  IconDocuments,
  IconFolder,
  IconHome,
  IconLedgerline,
  IconPen,
  IconPenNib,
} from "@/components/home/mock-icons";

type Client = {
  id: string;
  name: string;
  brand: string;
  tint: string;
  mark: (className: string) => ReactNode;
  user: string;
  lede: string;
  cards: { icon: ReactNode; label: string; sub: string }[];
};

const CARD_ICON = "size-4 sm:size-[1.4cqw]";

const CLIENTS: Client[] = [
  {
    id: "ledgerline",
    name: "Ledgerline",
    brand: "#1f6f4a",
    tint: "bg-[var(--mock-avatar-c-bg)] text-[color:var(--mock-avatar-c-fg)]",
    mark: (c) => <IconLedgerline className={c} />,
    user: "Dana",
    lede: "Your year-end documents are ready to review.",
    cards: [
      {
        icon: <IconDocuments className={CARD_ICON} />,
        label: "Year-end documents",
        sub: "4 ready to review",
      },
      {
        icon: <IconCard className={CARD_ICON} />,
        label: "Q4 invoice",
        sub: "Due Jan 15",
      },
    ],
  },
  {
    id: "brandmages",
    name: "Brandmages",
    brand: "#5b3bbd",
    tint: "bg-[var(--mock-avatar-b-bg)] text-[color:var(--mock-avatar-b-fg)]",
    mark: (c) => <IconPenNib className={c} />,
    user: "Theo",
    lede: "Your launch assets are ready for feedback.",
    cards: [
      {
        icon: <IconFolder className={CARD_ICON} />,
        label: "Launch assets",
        sub: "12 files to review",
      },
      {
        icon: <IconChat className={CARD_ICON} />,
        label: "Brand guidelines v2",
        sub: "2 new comments",
      },
    ],
  },
  {
    id: "fieldstone",
    name: "Fieldstone",
    brand: "#2f5bc4",
    tint: "bg-[var(--mock-avatar-a-bg)] text-[color:var(--mock-avatar-a-fg)]",
    mark: (c) => <IconBloomhouseMark className={c} />,
    user: "Priya",
    lede: "Your quarterly review is ready.",
    cards: [
      {
        icon: <IconAreaChart className={CARD_ICON} />,
        label: "Q3 portfolio review",
        sub: "Shared Oct 2",
      },
      {
        icon: <IconPen className={CARD_ICON} />,
        label: "Engagement letter",
        sub: "Ready to sign",
      },
    ],
  },
];

const NAV_ICON = "size-3.5 sm:size-[1.3cqw]";

/** The client portal's own nav, the same for every firm. */
const PORTAL_NAV = [
  { icon: <IconHome className={NAV_ICON} />, label: "Home" },
  { icon: <IconDocuments className={NAV_ICON} />, label: "Documents" },
  { icon: <IconChat className={NAV_ICON} />, label: "Messages" },
  { icon: <IconCard className={NAV_ICON} />, label: "Billing" },
];

/** Type scales with the frame but never drops below a readable floor. */
const fs = (cqw: number, minPx: number) => ({
  fontSize: `max(${minPx}px, ${cqw}cqw)`,
});

export function PartnerHeroVisual() {
  const [activeId, setActiveId] = useState(CLIENTS[0].id);
  const client = CLIENTS.find((c) => c.id === activeId) ?? CLIENTS[0];

  return (
    <div className="relative flex aspect-[4/3] w-full select-none flex-col overflow-hidden rounded-xl bg-[var(--surface)] ring-1 ring-black/[0.05] [container-type:inline-size] sm:aspect-[16/7] [[data-theme=dark]_&]:ring-white/[0.08]">
      {/* Client workspace tabs. */}
      <div
        role="tablist"
        aria-label="Client workspaces"
        className="grid shrink-0 grid-cols-3 gap-1 p-1.5 sm:p-2"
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
              className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-2 py-2 text-[13px] transition-colors sm:py-2.5 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 ${
                active
                  ? "bg-[var(--mock-window)] text-foreground shadow-[0_1px_2px_rgba(16,24,40,0.06)] ring-1 ring-black/[0.06] [[data-theme=dark]_&]:bg-[var(--mock-well-2)] [[data-theme=dark]_&]:ring-white/[0.08]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span
                className={`hidden size-5 shrink-0 items-center justify-center rounded-full sm:flex ${c.tint}`}
              >
                {c.mark("size-3")}
              </span>
              <span>{c.name}</span>
            </button>
          );
        })}
      </div>

      {/* The active client's portal, running off the bottom edge. */}
      <div
        aria-hidden
        className="pointer-events-none relative min-h-0 flex-1 rounded-t-xl border border-b-0 border-black/[0.05] bg-[var(--mock-well-soft)] [[data-theme=dark]_&]:border-white/[0.06]"
      >
        <div
          key={client.id}
          className="mock-edge absolute inset-x-[4%] bottom-0 top-[6%] flex animate-fade-in overflow-hidden rounded-t-[1.2cqw] border border-b-0 border-[var(--mock-line)] bg-[var(--mock-window)] motion-reduce:animate-none"
        >
          {/* The firm's rail, in its own brand. */}
          <div
            className="flex shrink-0 flex-col gap-3 p-2.5 text-white sm:w-[max(19%,160px)] sm:gap-[1cqw] sm:p-[1.2cqw]"
            style={{ backgroundColor: client.brand }}
          >
            <div className="flex items-center gap-[0.8cqw] sm:px-[0.7cqw] sm:pb-[0.6cqw]">
              <span
                className="flex size-6 shrink-0 items-center justify-center rounded-md bg-white sm:size-[1.9cqw] sm:rounded-[0.5cqw]"
                style={{ color: client.brand }}
              >
                {client.mark("size-4 sm:size-[1.2cqw]")}
              </span>
              <span
                className="hidden min-w-0 truncate leading-none text-white/95 sm:block"
                style={fs(1, 12)}
              >
                {client.name}
              </span>
            </div>
            <div className="flex flex-col gap-1 sm:gap-[0.2cqw]">
              {PORTAL_NAV.map((n, i) => (
                <div
                  key={n.label}
                  className={`flex items-center justify-center gap-[0.8cqw] rounded-md p-1.5 sm:justify-start sm:rounded-[0.5cqw] sm:px-[0.7cqw] sm:py-[0.5cqw] ${
                    i === 0 ? "bg-white/15 text-white" : "text-white/70"
                  }`}
                >
                  <span className="shrink-0">{n.icon}</span>
                  <span
                    className="hidden leading-none sm:inline"
                    style={fs(0.92, 11)}
                  >
                    {n.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* What the client sees once they sign in. */}
          <div className="flex min-w-0 flex-1 flex-col gap-3 p-3.5 sm:gap-[1.6cqw] sm:p-[2.2cqw]">
            <div className="flex flex-col gap-1.5 sm:gap-[0.7cqw]">
              <span
                className="truncate leading-none text-foreground"
                style={fs(1.5, 15)}
              >
                Welcome back, {client.user}
              </span>
              <span
                className="leading-snug text-muted-foreground"
                style={fs(0.95, 11)}
              >
                {client.lede}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-[1.4cqw]">
              {client.cards.map((card) => (
                <div
                  key={card.label}
                  className="flex flex-col gap-1.5 rounded-lg border border-[var(--mock-line)] bg-[var(--mock-well-soft)] p-3 sm:gap-[0.7cqw] sm:rounded-[0.9cqw] sm:p-[1.4cqw] [[data-theme=dark]_&]:border-[var(--mock-well-2)] [[data-theme=dark]_&]:bg-[var(--mock-well)]"
                >
                  <span className="flex size-7 items-center justify-center rounded-md bg-[var(--mock-well-2)] text-muted-foreground sm:size-[2.4cqw] sm:rounded-[0.6cqw] [[data-theme=dark]_&]:bg-[var(--mock-well-3)]">
                    {card.icon}
                  </span>
                  <span
                    className="mt-0.5 truncate leading-none text-foreground sm:mt-[0.3cqw]"
                    style={fs(1, 12)}
                  >
                    {card.label}
                  </span>
                  <span
                    className="truncate leading-none text-muted-foreground"
                    style={fs(0.85, 11)}
                  >
                    {card.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
