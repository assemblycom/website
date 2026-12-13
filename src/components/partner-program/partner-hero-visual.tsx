// ─────────────────────────────────────────────────────────────────────────
// PARTNER HERO VISUAL (V1) — the partner's account with its workspace switcher
// open: "Tallgrass Studio" over its three client workspaces, and behind it the
// client experience the active one (Ledgerline) ships at portal.ledgerline.com.
// It is the brief's hero shot made real — one partner, many branded clients.
//
// Decorative only (aria-hidden, pointer-events-none). Everything is sized in
// container-query width units (cqw) off the frame, so the whole scene scales as
// one picture at any width and holds its 16/7 proportion. The portal window
// sits inside the card and runs off its bottom edge. Below sm the layered
// scene is too small to read, so the switcher card stands alone there — it is
// the part that carries the claim.
//
// Colours come from the shared mock tokens (globals.css): --mock-window / line
// for chrome (dark mode steps edges and fills one rung up the --mock-well scale,
// since --mock-line nearly vanishes on its dark window), --mock-brand for the client's own rail, the
// --mock-avatar-* identity tints so each client logo reads as a different firm,
// and --mock-firm for the partner's own mark.
// ─────────────────────────────────────────────────────────────────────────

import {
  IconBloomhouseMark,
  IconBrandMark,
  IconCard,
  IconChat,
  IconCheck,
  IconChevronDown,
  IconDocuments,
  IconHome,
  IconLedgerline,
  IconLock,
  IconPenNib,
  IconPlus,
} from "@/components/home/mock-icons";

/** The partner's client workspaces, as the switcher lists them. */
const CLIENTS = [
  {
    name: "Ledgerline Accounting & Advisory",
    domain: "portal.ledgerline.com",
    mark: <IconLedgerline className="size-[3.75cqw]" />,
    tint: "bg-[var(--mock-avatar-c-bg)] text-[color:var(--mock-avatar-c-fg)]",
    active: true,
  },
  {
    name: "Brandmages",
    domain: "portal.brandmages.com",
    mark: <IconPenNib className="size-[4cqw]" />,
    tint: "bg-[var(--mock-avatar-b-bg)] text-[color:var(--mock-avatar-b-fg)]",
    active: false,
  },
  {
    name: "Fieldstone Advisory",
    domain: "portal.fieldstone.co",
    mark: <IconBloomhouseMark className="size-[4.25cqw]" />,
    tint: "bg-[var(--mock-avatar-a-bg)] text-[color:var(--mock-avatar-a-fg)]",
    active: false,
  },
];

/** The client portal's own nav, in the firm's brand. */
const PORTAL_NAV = [
  { icon: <IconHome className="size-[1.3cqw]" />, label: "Home" },
  { icon: <IconDocuments className="size-[1.3cqw]" />, label: "Documents" },
  { icon: <IconChat className="size-[1.3cqw]" />, label: "Messages" },
  { icon: <IconCard className="size-[1.3cqw]" />, label: "Billing" },
];

/** What the client sees once they sign in — a couple of their apps. */
const PORTAL_CARDS = [
  { label: "Year-end documents", sub: "4 ready to review" },
  { label: "Q1 statements", sub: "Shared Apr 10" },
];

/**
 * The switcher card on its own — used both as the floating popover in the full
 * scene and as the whole picture below sm. `t` tunes the type for the two
 * contexts: a touch larger when it stands alone in the narrow frame.
 */
function WorkspaceSwitcher({ floating = false }: { floating?: boolean }) {
  // Type is drawn at the floating size; the card is 40% of the frame, hence 2.5.
  const t = (floating ? 1 : 1.4) * 2.5;
  return (
    <div className="[container-type:inline-size]">
      <div
        className={`overflow-hidden rounded-[2.75cqw] border border-[var(--mock-line)] bg-[var(--mock-window)] [[data-theme=dark]_&]:border-[var(--mock-well-3)] [[data-theme=dark]_&]:bg-[var(--mock-well-soft)] ${
          floating
            ? "shadow-[0_4cqw_11.25cqw_-4cqw_rgba(16,24,40,0.32)] [[data-theme=dark]_&]:shadow-[0_4.5cqw_12.5cqw_-3.5cqw_rgba(0,0,0,0.65)]"
            : "shadow-[0_5cqw_15cqw_-5cqw_rgba(16,24,40,0.28)] [[data-theme=dark]_&]:shadow-[0_5cqw_15cqw_-4cqw_rgba(0,0,0,0.6)]"
        }`}
      >
        {/* Account header — the partner, Tallgrass Studio. */}
        <div className="flex items-center gap-[2.75cqw] border-b border-[var(--mock-line)] px-[4cqw] py-[3.5cqw] [[data-theme=dark]_&]:border-[var(--mock-well-2)]">
          <span className="flex size-[6cqw] shrink-0 items-center justify-center rounded-[1.5cqw] bg-[var(--mock-firm)] text-[color:var(--mock-firm-ink)]">
            <IconBrandMark className="size-[3.25cqw]" />
          </span>
          <span className="min-w-0 flex-1">
            <span
              className="block truncate leading-none text-foreground"
              style={{ fontSize: `${1.1 * t}cqw` }}
            >
              Tallgrass Studio
            </span>
            <span
              className="mt-[1.25cqw] block leading-none text-muted-foreground"
              style={{ fontSize: `${0.85 * t}cqw` }}
            >
              3 client workspaces
            </span>
          </span>
          <IconChevronDown className="size-[2.75cqw] shrink-0 text-muted-foreground" />
        </div>

        {/* The client workspaces. */}
        <div className="px-[2.25cqw] py-[2cqw]">
          <p
            className="px-[1.75cqw] pb-[1.75cqw] pt-[1cqw] leading-none text-muted-foreground"
            style={{ fontSize: `${0.78 * t}cqw` }}
          >
            Client workspaces
          </p>
          <div className="flex flex-col gap-[0.5cqw]">
            {CLIENTS.map((c) => (
              <div
                key={c.name}
                className={`flex items-center gap-[2.5cqw] rounded-[1.75cqw] px-[1.75cqw] py-[1.75cqw] ${
                  c.active
                    ? "bg-[var(--mock-well)] [[data-theme=dark]_&]:bg-[var(--mock-well-2)]"
                    : ""
                }`}
              >
                <span
                  className={`flex size-[5.75cqw] shrink-0 items-center justify-center rounded-[1.5cqw] ${c.tint}`}
                >
                  {c.mark}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className="block truncate leading-none text-foreground"
                    style={{ fontSize: `${0.98 * t}cqw` }}
                  >
                    {c.name}
                  </span>
                  <span
                    className="mt-[1.125cqw] block truncate leading-none text-muted-foreground"
                    style={{
                      fontSize: `${0.82 * t}cqw`,
                      fontFamily: "var(--font-diatype-mono)",
                    }}
                  >
                    {c.domain}
                  </span>
                </span>
                {c.active ? (
                  <IconCheck className="size-[3cqw] shrink-0 text-[color:var(--mock-positive-fg)]" />
                ) : null}
              </div>
            ))}
          </div>

          {/* Add another client. */}
          <div className="mt-[1cqw] flex items-center gap-[2.5cqw] rounded-[1.75cqw] px-[1.75cqw] py-[1.75cqw] text-muted-foreground">
            <span className="flex size-[5.75cqw] shrink-0 items-center justify-center rounded-[1.5cqw] border border-dashed border-[var(--mock-line)] [[data-theme=dark]_&]:border-[var(--mock-well-3)]">
              <IconPlus className="size-[2.75cqw]" />
            </span>
            <span
              className="leading-none"
              style={{ fontSize: `${0.98 * t}cqw` }}
            >
              Add client workspace
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PartnerHeroVisual() {
  return (
    <div
      aria-hidden
      className="pointer-events-none relative aspect-[4/3] w-full select-none overflow-hidden rounded-xl bg-[var(--surface)] ring-1 ring-black/[0.05] [container-type:inline-size] sm:aspect-[16/7] [[data-theme=dark]_&]:ring-white/[0.08]"
    >
      {/* ── Below sm: the switcher card alone, centred. ─────────────────── */}
      <div className="absolute inset-0 flex items-center justify-center px-[6cqw] sm:hidden">
        <div className="w-[88cqw]">
          <WorkspaceSwitcher />
        </div>
      </div>

      {/* ── sm and up: the full layered scene. ──────────────────────────── */}
      <div className="absolute inset-0 hidden sm:block">
        {/* Back plane — the client experience at portal.ledgerline.com. Like
            the site's other portal shots it sits inside the card with a margin
            and runs off the bottom edge, open at the foot. */}
        <div className="mock-edge absolute inset-x-[4%] bottom-0 top-[8%] flex flex-col overflow-hidden rounded-t-[1.2cqw] border border-b-0 border-[var(--mock-line)] bg-[var(--mock-window)]">
          {/* Browser chrome. */}
          <div className="flex shrink-0 items-center gap-[1.2cqw] border-b border-[var(--mock-line)] px-[1.6cqw] py-[1.1cqw] [[data-theme=dark]_&]:border-[var(--mock-well-2)]">
            <span className="flex gap-[0.7cqw]">
              <span className="size-[0.9cqw] rounded-full bg-[var(--mock-traffic-red)]" />
              <span className="size-[0.9cqw] rounded-full bg-[var(--mock-traffic-amber)]" />
              <span className="size-[0.9cqw] rounded-full bg-[var(--mock-traffic-green)]" />
            </span>
            <span className="ml-[1cqw] flex items-center gap-[0.7cqw] rounded-full bg-[var(--mock-well)] px-[1.4cqw] py-[0.6cqw] [[data-theme=dark]_&]:bg-[var(--mock-well-2)]">
              <IconLock className="size-[0.9cqw] text-muted-foreground" />
              <span
                className="leading-none text-muted-foreground"
                style={{
                  fontSize: "0.82cqw",
                  fontFamily: "var(--font-diatype-mono)",
                }}
              >
                portal.ledgerline.com
              </span>
            </span>
          </div>

          {/* Portal body. */}
          <div className="flex min-h-0 flex-1">
            {/* The client's own rail, drawn like the site's other portal mocks
                (BrandedPortalVisual): the --mock-brand slab, the firm's mark on
                a white tile, and a quiet pill for the open row. */}
            <div className="flex w-[19%] shrink-0 flex-col gap-[1cqw] bg-[var(--mock-brand)] p-[1.2cqw] text-white">
              <div className="flex items-center gap-[0.8cqw] px-[0.7cqw] pb-[0.6cqw]">
                <span className="flex size-[1.9cqw] shrink-0 items-center justify-center rounded-[0.5cqw] bg-white text-black">
                  <IconLedgerline className="size-[1.2cqw]" />
                </span>
                <span
                  className="min-w-0 truncate leading-none text-white/95"
                  style={{ fontSize: "1cqw" }}
                >
                  Ledgerline
                </span>
              </div>
              <div className="flex flex-col gap-[0.2cqw]">
                {PORTAL_NAV.map((n, i) => (
                  <div
                    key={n.label}
                    className={`flex items-center gap-[0.8cqw] rounded-[0.5cqw] px-[0.7cqw] py-[0.5cqw] ${
                      i === 1
                        ? "bg-white/15 text-white [[data-theme=dark]_&]:bg-white/[0.09]"
                        : "text-white/70"
                    }`}
                  >
                    <span className="shrink-0">{n.icon}</span>
                    <span
                      className="leading-none"
                      style={{ fontSize: "0.92cqw" }}
                    >
                      {n.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* The client's documents. */}
            <div className="flex min-w-0 flex-1 flex-col gap-[1.6cqw] p-[2.2cqw]">
              <div className="flex flex-col gap-[0.7cqw]">
                <span
                  className="leading-none text-foreground"
                  style={{ fontSize: "1.5cqw" }}
                >
                  Welcome back, Dana
                </span>
                <span
                  className="leading-none text-muted-foreground"
                  style={{ fontSize: "0.95cqw" }}
                >
                  Your year-end documents are ready to review.
                </span>
              </div>
              <div className="grid grid-cols-2 gap-[1.4cqw]">
                {PORTAL_CARDS.map((card) => (
                  <div
                    key={card.label}
                    className="flex flex-col gap-[0.7cqw] rounded-[0.9cqw] border border-[var(--mock-line)] bg-[var(--mock-well-soft)] p-[1.4cqw] [[data-theme=dark]_&]:border-[var(--mock-well-2)] [[data-theme=dark]_&]:bg-[var(--mock-well)]"
                  >
                    <span className="flex size-[2.4cqw] items-center justify-center rounded-[0.6cqw] bg-[var(--mock-well-2)] text-muted-foreground [[data-theme=dark]_&]:bg-[var(--mock-well-3)]">
                      <IconDocuments className="size-[1.4cqw]" />
                    </span>
                    <span
                      className="mt-[0.3cqw] leading-none text-foreground"
                      style={{ fontSize: "1cqw" }}
                    >
                      {card.label}
                    </span>
                    <span
                      className="leading-none text-muted-foreground"
                      style={{ fontSize: "0.85cqw" }}
                    >
                      {card.sub}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Front plane — the partner's workspace switcher, dropped open. */}
        <div className="absolute right-[7%] top-[15%] w-[40%]">
          <WorkspaceSwitcher floating />
        </div>
      </div>
    </div>
  );
}
