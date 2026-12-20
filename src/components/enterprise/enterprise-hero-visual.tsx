"use client";

import { useState } from "react";
import { BrandedPortalVisual } from "@/components/ai-app-builder/branded-portal-visual";
import {
  IconCard,
  IconChat,
  IconCheck,
  IconChevronDown,
  IconDots,
  IconFile,
  IconForm,
  IconHome,
  IconList,
  IconPen,
  IconSearch,
  IconTrackerList,
} from "@/components/home/mock-icons";
import { AVATAR_TINTS } from "@/components/home/team-crm-visual";
import { WorkspaceSidebar } from "@/components/home/workspace-sidebar";
import {
  MOCK_BODY,
  MOCK_MICRO,
  MOCK_PRIMARY,
  MOCK_PRIMARY_STACKED,
  MOCK_SECONDARY,
  MOCK_SECONDARY_STACKED,
} from "@/components/ui/mock-type";
import { WINDOW_LIFT } from "@/components/enterprise/parts";
import { ViewToggle } from "@/components/ui/view-toggle";

// ─────────────────────────────────────────────────────────────────────────
// THE HERO SHOT. The two sides of an enterprise client program on one
// platform, one at a time behind the site's on-picture toggle: the team's CRM
// (every client company and where each one stands) and one client's branded
// portal (what that company signs in to). Side by side, each window got half
// the tray and both ran out of content halfway down it.
//
// The team side is drawn after the product's own CRM screen, not a summary
// of it. The three client companies are the page's fixed cast — Meridian
// Advisory, Oakwood Hotels, Northwind Health — and no others; Meridian is the
// one whose portal the client side opens. The firm stays a neutral
// placeholder until the demo brand is decided.
// ─────────────────────────────────────────────────────────────────────────

const LINE = "border-[var(--mock-line)]";
const INK = "text-[color:var(--mock-ink)]";
const INK_SOFT = "text-[color:var(--mock-ink-soft)]";
const FIRM = "Your brand";

const VIEWS = ["Your team", "Your clients"] as const;


type Tone = "info" | "positive" | "warning";

/**
 * The CRM's Clients tab: people at the page's three companies, in the columns
 * the product's own table opens with. The addresses are short on purpose so
 * none truncates at the shot's width.
 */
const CLIENTS: {
  name: string;
  email: string;
  company: string;
  status: "Active" | "Invited";
  created: string;
}[] = [
  {
    name: "Elena Park",
    email: "elena@meridian.co",
    company: "Meridian Advisory",
    status: "Active",
    created: "Dec 2, 2026",
  },
  {
    name: "Marcus Webb",
    email: "marcus@oakwood.com",
    company: "Oakwood Hotels",
    status: "Active",
    created: "Nov 24, 2026",
  },
  {
    name: "Priya Shah",
    email: "priya@northwind.org",
    company: "Northwind Health",
    status: "Invited",
    created: "Nov 19, 2026",
  },
  {
    name: "David Chen",
    email: "david@meridian.co",
    company: "Meridian Advisory",
    status: "Active",
    created: "Nov 12, 2026",
  },
  {
    name: "Sofia Alvarez",
    email: "sofia@oakwood.com",
    company: "Oakwood Hotels",
    status: "Active",
    created: "Oct 30, 2026",
  },
  {
    name: "Tom Becker",
    email: "tom@northwind.org",
    company: "Northwind Health",
    status: "Active",
    created: "Oct 21, 2026",
  },
];

const STATUS_TONE: Record<"Active" | "Invited", Tone> = {
  Active: "positive",
  Invited: "warning",
};

/**
 * Meridian's program in the Progress Tracker app: the app's four stages, the
 * one it is on, and the updates the team has posted, newest first.
 */
const STAGES = ["Onboarding", "In progress", "Review", "Complete"];
const CURRENT_STAGE = 1;
const TIMELINE = [
  {
    stage: "In progress",
    when: "Dec 2, 2026, 10:15 AM",
    note: "Your workspace is live. Team training is booked for Dec 9.",
  },
  {
    stage: "Onboarding",
    when: "Nov 24, 2026, 1:30 PM",
    note: "Welcome! We are getting your project set up.",
  },
];

const TONE_CLASS: Record<Tone, string> = {
  info: "bg-[var(--mock-info-bg)] text-[var(--mock-info-fg)]",
  positive: "bg-[var(--mock-positive-bg)] text-[var(--mock-positive-fg)]",
  warning: "bg-[var(--mock-warning-bg)] text-[var(--mock-warning-fg)]",
};

const PORTAL_STOCK = [
  { icon: <IconHome />, label: "Home" },
  { icon: <IconChat />, label: "Messages" },
  { icon: <IconFile />, label: "Files" },
  { icon: <IconCard />, label: "Billing" },
];
/**
 * The pen and list glyphs are drawn edge to edge in their 20px box, where the
 * rest of the nav set leaves a 3px margin (art about 70% of the box). Scaled
 * to match here rather than in the shared icons, which other shots size
 * against their full box.
 */
const NAV_GLYPH_FIT = "scale-[0.7]";

const PORTAL_APPS = [
  { icon: <IconForm />, label: "Forms" },
  { icon: <IconPen className={NAV_GLYPH_FIT} />, label: "Contracts" },
  { icon: <IconTrackerList className={NAV_GLYPH_FIT} />, label: "Progress tracker" },
];

/**
 * The team rail's apps, cut to a short list so the CRM stays the subject:
 * Messages, plus two of the apps the client portal shows.
 */
const WORKSPACE_APPS = [
  { icon: <IconChat />, label: "Messages" },
  PORTAL_APPS[1],
  PORTAL_APPS[2],
];

/** The CRM's table columns, shared by the head row and every client row. */
const CRM_COLS =
  "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_72px_96px]";

function StatusPill({ tone, children }: { tone: Tone; children: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2 py-1 ${MOCK_MICRO} ${TONE_CLASS[tone]}`}
    >
      {children}
    </span>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
}

/**
 * Each company's own mark on its own colour, so the three read apart at a
 * glance. The colours are brand colours rather than theme tokens, the way the
 * homepage CRM's company tiles are, so they hold in both themes.
 */
const COMPANY_LOGOS: Record<string, { tile: string; mark: React.ReactNode }> = {
  "Meridian Advisory": {
    tile: "bg-[#4F5BD5]",
    mark: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="8" cy="8" r="5.6" />
        <ellipse cx="8" cy="8" rx="2.3" ry="5.6" />
      </svg>
    ),
  },
  "Oakwood Hotels": {
    tile: "bg-[#3F7D4E]",
    mark: (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <circle cx="8" cy="6.4" r="4.6" />
        <rect x="7.1" y="9" width="1.8" height="5.4" rx="0.9" />
      </svg>
    ),
  },
  "Northwind Health": {
    tile: "bg-[#E5674F]",
    mark: (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path d="M6.4 2.2h3.2v4.2h4.2v3.2H9.6v4.2H6.4V9.6H2.2V6.4h4.2z" />
      </svg>
    ),
  },
};

function CompanyLogo({ name }: { name: string }) {
  const logo = COMPANY_LOGOS[name];
  return (
    <span
      className={`flex size-[16px] shrink-0 items-center justify-center rounded-[4px] text-white [&>svg]:size-[10px] ${logo.tile}`}
    >
      {logo.mark}
    </span>
  );
}

/** The team's side: the product's CRM screen, on its Clients tab. */
function TeamView() {
  return (
    <div
      aria-hidden
      className={`mock-edge flex h-full select-none overflow-hidden rounded-t-xl border border-b-0 bg-[var(--mock-window)] ${INK} ${LINE}`}
    >
      <WorkspaceSidebar
        active="CRM"
        brand={FIRM}
        apps={WORKSPACE_APPS}
        showcase
        appsOnly
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <div
          className={`flex items-center justify-between gap-3 border-b px-5 py-3 ${LINE}`}
        >
          <span className={`${MOCK_PRIMARY} ${INK}`}>CRM</span>
          <span className="flex items-center gap-2">
            <span
              className={`flex size-[24px] items-center justify-center rounded-[5px] border ${INK_SOFT} ${LINE}`}
            >
              <IconDots className="size-[12px]" />
            </span>
            <span
              className={`flex h-[24px] items-center gap-1.5 rounded-[5px] bg-[var(--mock-ink)] px-2.5 text-[color:var(--mock-window)] ${MOCK_SECONDARY}`}
            >
              Create
              <IconChevronDown className="size-[9px]" />
            </span>
          </span>
        </div>

        <div className={`flex gap-5 border-b px-5 pt-3 ${LINE}`}>
          {["Companies", "Clients"].map((tab, i) => (
            <span
              key={tab}
              className={`-mb-px border-b pb-2.5 ${MOCK_PRIMARY} ${
                i === 1
                  ? "border-[var(--mock-ink)] text-[color:var(--mock-ink)]"
                  : "border-transparent text-[color:var(--mock-nav-rest)]"
              }`}
            >
              {tab}
            </span>
          ))}
        </div>

        <div
          className={`flex items-center justify-between gap-3 border-b px-5 py-2.5 ${LINE}`}
        >
          <span
            className={`flex h-[26px] w-full max-w-[220px] items-center gap-2 rounded-[5px] border px-2.5 ${MOCK_SECONDARY} ${INK_SOFT} ${LINE}`}
          >
            <IconSearch className="size-[11px]" />
            Find in view...
          </span>
          <span
            className={`flex h-[26px] shrink-0 items-center gap-1.5 rounded-[5px] border px-2.5 ${MOCK_SECONDARY} ${INK} ${LINE}`}
          >
            <IconList className="size-[11px]" />
            View
          </span>
        </div>

        <div
          className={`${CRM_COLS} border-b px-5 py-2.5 ${MOCK_SECONDARY} ${INK_SOFT} ${LINE}`}
        >
          <span>Name</span>
          <span className="max-sm:hidden">Company</span>
          <span>Status</span>
          <span className="max-xl:hidden">Creation date</span>
        </div>

        <ul>
          {CLIENTS.map((c, i) => (
            <li
              key={c.email}
              className={`${CRM_COLS} border-b px-5 py-2.5 ${LINE}`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`flex size-[24px] shrink-0 items-center justify-center rounded-full ${MOCK_MICRO} ${
                    AVATAR_TINTS[(i + 1) % AVATAR_TINTS.length]
                  }`}
                >
                  {initials(c.name)}
                </span>
                <span className="min-w-0">
                  <span className={`block truncate ${MOCK_PRIMARY_STACKED} ${INK}`}>
                    {c.name}
                  </span>
                  <span
                    className={`block truncate ${MOCK_SECONDARY_STACKED} ${INK_SOFT}`}
                  >
                    {c.email}
                  </span>
                </span>
              </span>
              <span className="flex min-w-0 items-center gap-2 max-sm:hidden">
                <CompanyLogo name={c.company} />
                <span className={`truncate ${MOCK_SECONDARY} ${INK}`}>
                  {c.company}
                </span>
              </span>
              <span>
                <StatusPill tone={STATUS_TONE[c.status]}>{c.status}</StatusPill>
              </span>
              <span className={`max-xl:hidden ${MOCK_SECONDARY} ${INK}`}>
                {c.created}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The client's side: Meridian in the firm's portal, on its Progress Tracker. */
function ClientView() {
  return (
    <BrandedPortalVisual
      brand={FIRM}
      stock={PORTAL_STOCK}
      apps={PORTAL_APPS}
      appsBreak={false}
      navOnPhone={false}
      title={<span className={MOCK_PRIMARY}>Progress Tracker</span>}
      headerAction={
        <span
          className={`flex h-[24px] items-center whitespace-nowrap rounded-[5px] bg-[var(--mock-ink)] px-2.5 text-[color:var(--mock-window)] ${MOCK_SECONDARY}`}
        >
          Request an update
        </span>
      }
    >
      <div className="mx-auto flex w-full max-w-[560px] flex-col gap-3 pt-2">
        <div>
          <span className={`block ${MOCK_SECONDARY} ${INK_SOFT}`}>
            Progress for
          </span>
          <span className={`mt-1.5 block ${MOCK_BODY} ${INK}`}>
            Meridian Advisory
          </span>
        </div>

        <div className={`rounded-lg border px-4 py-3.5 ${LINE}`}>
          <div className="flex items-center justify-between gap-3">
            <span className={`${MOCK_PRIMARY} ${INK}`}>
              {STAGES[CURRENT_STAGE]}
            </span>
            <span className={`${MOCK_SECONDARY} ${INK_SOFT}`}>
              step {CURRENT_STAGE + 1} of {STAGES.length}
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-4 gap-1">
            {STAGES.map((stage, i) => (
              <div key={stage}>
                <div
                  className={`h-1 rounded-full ${
                    i <= CURRENT_STAGE
                      ? "bg-[var(--mock-ink)]"
                      : "bg-[var(--mock-well-2)]"
                  }`}
                />
                <span
                  className={`mt-2 block truncate max-sm:hidden ${MOCK_MICRO} ${INK_SOFT}`}
                >
                  {stage}
                </span>
              </div>
            ))}
          </div>
          <div
            className={`mt-3.5 rounded-md bg-[var(--mock-well)] px-3 py-2.5 ${MOCK_SECONDARY_STACKED} ${INK}`}
          >
            {TIMELINE[0].note}
          </div>
        </div>

        <div className={`rounded-lg border px-4 py-3.5 ${LINE}`}>
          <span className={`block ${MOCK_PRIMARY} ${INK}`}>Timeline</span>
          <ul className="mt-3.5 space-y-3.5">
            {TIMELINE.map((entry, i) => (
              <li key={entry.when} className="flex gap-2.5">
                <span
                  className={`mt-px flex size-[12px] shrink-0 items-center justify-center rounded-full border ${
                    i === 0
                      ? "border-[var(--mock-ink)]"
                      : "border-[var(--mock-ink)] bg-[var(--mock-ink)] text-[color:var(--mock-window)]"
                  }`}
                >
                  {i === 0 ? (
                    <span className="size-[4px] rounded-full bg-[var(--mock-ink)]" />
                  ) : (
                    <IconCheck className="size-[7px]" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className={`${MOCK_PRIMARY} ${INK}`}>
                      {entry.stage}
                    </span>
                    <span className={`${MOCK_MICRO} ${INK_SOFT}`}>
                      {entry.when}
                    </span>
                  </span>
                  <span
                    className={`mt-1.5 block ${MOCK_SECONDARY_STACKED} ${INK_SOFT}`}
                  >
                    {entry.note}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </BrandedPortalVisual>
  );
}

export function EnterpriseHeroVisual() {
  const [view, setView] = useState(0);

  return (
    <div>
      <div className="mx-auto mb-1 flex max-w-[1040px] justify-end md:mb-2">
        <ViewToggle
          onPaper
          options={VIEWS}
          view={view}
          onSelect={setView}
          label="Which side of the platform to show"
        />
      </div>

      {/* Both views stay mounted and cross-fade, so switching never reflows
          the tray. The window runs past the tray's foot, as the solutions
          heroes do. */}
      <div className="relative -mx-4 h-[300px] overflow-hidden md:mx-auto md:h-[400px] md:max-w-[1088px]">
        {[<TeamView key="team" />, <ClientView key="client" />].map(
          (shot, i) => (
            <div
              key={i}
              className={`absolute inset-x-4 top-4 h-[360px] md:inset-x-6 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:h-[460px] ${WINDOW_LIFT} ${
                i === view
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-2 opacity-0"
              }`}
            >
              {shot}
            </div>
          ),
        )}
      </div>
    </div>
  );
}
