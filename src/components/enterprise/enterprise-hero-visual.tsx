"use client";

import { PhoneShell } from "@/components/home/phone-shell";
import { useState } from "react";
import { BrandedPortalVisual } from "@/components/ai-app-builder/branded-portal-visual";
import {
  CARD_TINT,
  FIRM_ACCENT,
  FIRM_LOGO,
  PORTAL_BRAND,
  WINDOW_TRAY_DARK,
} from "@/components/enterprise/parts";
import {
  IconCard,
  IconChat,
  IconCheck,
  IconChevronDown,
  IconFile,
  IconForm,
  IconHome,
  IconPen,
  IconSearch,
  IconTrackerMore,
  IconTrackerSliders,
  IconTrackerList,
} from "@/components/home/mock-icons";
import { AVATAR_TINTS, CompanyMark } from "@/components/home/team-crm-visual";
import { WorkspaceSidebar } from "@/components/home/workspace-sidebar";
import {
  MOCK_MICRO,
  MOCK_PRIMARY,
  MOCK_TITLE,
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
// of it. The three client companies are the homepage CRM's (Symphony, Wave,
// Godo), so they carry its logo artwork; Symphony is the one whose portal the
// client side opens. The firm is a medical
// practice, Cedarline, which is why it runs a Patient intake app.
// ─────────────────────────────────────────────────────────────────────────

const LINE = "border-[var(--mock-line)]";
const INK = "text-[color:var(--mock-ink)]";
const INK_SOFT = "text-[color:var(--mock-ink-soft)]";
const FIRM = "Cedarline";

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
    email: "elena@symphony.co",
    company: "Symphony",
    status: "Active",
    created: "Dec 2, 2026",
  },
  {
    name: "Marcus Webb",
    email: "marcus@wave.co",
    company: "Wave",
    status: "Active",
    created: "Nov 24, 2026",
  },
  {
    name: "Priya Shah",
    email: "priya@godo.com",
    company: "Godo",
    status: "Invited",
    created: "Nov 19, 2026",
  },
  {
    name: "David Chen",
    email: "david@symphony.co",
    company: "Symphony",
    status: "Active",
    created: "Nov 12, 2026",
  },
  {
    name: "Sofia Alvarez",
    email: "sofia@wave.co",
    company: "Wave",
    status: "Active",
    created: "Oct 30, 2026",
  },
  {
    name: "Tom Becker",
    email: "tom@godo.com",
    company: "Godo",
    status: "Active",
    created: "Oct 21, 2026",
  },
];

const STATUS_TONE: Record<"Active" | "Invited", Tone> = {
  Active: "positive",
  Invited: "warning",
};

/**
 * Symphony's program in the Progress Tracker app: the app's four stages, the
 * one it is on, and the updates the team has posted, newest first.
 */
const STAGES = ["Onboarding", "In progress", "Review", "Complete"];
const CURRENT_STAGE = 1;
const TIMELINE = [
  {
    stage: "In progress",
    when: "Dec 2",
    note: "Your workspace is live. Team training is booked for Dec 9.",
  },
  {
    stage: "Onboarding",
    when: "Nov 24",
    note: "Welcome! We are getting your project set up.",
  },
];

/** The Symphony rollout's facts, as the client sees them: their contact is the firm's, not Assembly's. */
const DETAILS: { label: string; value: string; photo?: string }[] = [
  {
    label: "Your point of contact",
    value: "Marcus Hale",
    photo: "/images/enterprise/avatar-marcus.jpg",
  },
  { label: "Team training", value: "Dec 9" },
  { label: "Go-live", value: "Dec 16" },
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
  {
    icon: <IconTrackerList className={NAV_GLYPH_FIT} />,
    label: "Progress tracker",
  },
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

// The builder hero's table rows answer the cursor this way; same window set.
const ROW_HOVER = "transition-colors hover:bg-[var(--mock-well)]";

function StatusPill({ tone, children }: { tone: Tone; children: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-[4px] px-2 py-1 ${MOCK_MICRO} ${TONE_CLASS[tone]}`}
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
        brandMark={FIRM_LOGO}
        apps={WORKSPACE_APPS}
        showcase
        appsOnly
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <div
          className={`flex items-center justify-between gap-3 border-b px-3 md:px-5 py-3 ${LINE}`}
        >
          <span className={`${MOCK_PRIMARY} ${INK}`}>CRM</span>
          <span className="flex items-center gap-2">
            <span
              className={`flex size-[24px] items-center justify-center rounded-[5px] border ${INK} ${LINE}`}
            >
              <IconTrackerMore className="size-[12px]" />
            </span>
            <span
              className={`flex h-[24px] items-center gap-1.5 rounded-[5px] bg-[var(--mock-ink)] px-2.5 text-[color:var(--mock-window)] ${MOCK_SECONDARY}`}
            >
              Create
              <IconChevronDown className="size-[9px]" />
            </span>
          </span>
        </div>

        <div className={`flex gap-5 border-b px-3 md:px-5 pt-3 ${LINE}`}>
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
          className={`flex items-center justify-between gap-3 border-b px-3 md:px-5 py-2.5 ${LINE}`}
        >
          <span
            className={`flex h-[26px] w-full max-md:max-w-none md:max-w-[220px] items-center gap-2 rounded-[5px] border px-2.5 ${MOCK_SECONDARY} ${INK_SOFT} ${LINE}`}
          >
            <IconSearch className="size-[11px]" />
            Find in view...
          </span>
          <span
            // Icon only on a phone, a square that matches the search field's
            // height, so the search gets the room.
            className={`flex h-[26px] shrink-0 items-center gap-1.5 rounded-[5px] border max-md:w-[26px] max-md:justify-center md:px-2.5 ${MOCK_SECONDARY} ${INK} ${LINE}`}
          >
            <IconTrackerSliders className="size-[11px]" />
            <span className="max-md:hidden">View</span>
          </span>
        </div>

        <div
          className={`${CRM_COLS} border-b px-3 md:px-5 py-2.5 ${MOCK_SECONDARY} ${INK_SOFT} ${LINE}`}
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
              className={`${CRM_COLS} border-b px-3 md:px-5 py-2.5 ${ROW_HOVER} ${LINE}`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`flex size-[24px] shrink-0 items-center justify-center rounded-full ${MOCK_MICRO} ${
                    AVATAR_TINTS[(i + 1) % AVATAR_TINTS.length]
                  }`}
                >
                  <span className="translate-y-px">{initials(c.name)}</span>
                </span>
                <span className="min-w-0">
                  <span
                    className={`block truncate ${MOCK_PRIMARY_STACKED} ${INK}`}
                  >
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
                <CompanyMark company={c.company} />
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

/** The client's side: Symphony in the firm's portal, on its Progress Tracker. */
function ClientView() {
  return (
    <BrandedPortalVisual
      brand={FIRM}
      brandMark={FIRM_LOGO}
      brandColor={PORTAL_BRAND}
      compact
      stock={PORTAL_STOCK}
      apps={PORTAL_APPS}
      appsBreak={false}
      navOnPhone={false}
      title={<span className={MOCK_PRIMARY}>Progress Tracker</span>}
      headerAction={
        // --mock-cta, the consulting CRM's button fill: ink in light, a soft
        // grey in dark rather than a pure white slab.
        <span
          className={`flex h-[24px] items-center whitespace-nowrap rounded-[4px] bg-[var(--mock-cta)] px-2.5 text-[color:var(--mock-window)] ${MOCK_SECONDARY}`}
        >
          {/* Shorter on a phone, where the full label pushed the app's
              title to "Progres…". */}
          <span className="md:hidden">Request</span>
          <span className="hidden md:inline">Request an update</span>
        </span>
      }
    >
      <div className="mx-auto grid w-full max-w-[720px] gap-4 pt-1 md:grid-cols-[minmax(0,1fr)_196px]">
        <div className="md:col-span-2">
          <span className={`block ${MOCK_TITLE} ${INK}`}>Symphony rollout</span>
          <span className={`mt-1.5 block ${MOCK_SECONDARY} ${INK_SOFT}`}>
            Started Nov 24, 4 stages
          </span>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <div className={`rounded-lg border p-3 md:p-4 ${CARD_TINT} ${LINE}`}>
            <div className="flex items-center justify-between gap-3">
              <span className={`${MOCK_PRIMARY} ${INK}`}>
                {STAGES[CURRENT_STAGE]}
              </span>
              <span className={`${MOCK_SECONDARY} ${INK_SOFT}`}>
                Step {CURRENT_STAGE + 1} of {STAGES.length}
              </span>
            </div>
            {/* The page's one accent, the firm's own orange, on the bar only:
                colour as a small signal on neutral surfaces, never a fill. */}
            <div className="mt-4 grid grid-cols-4 gap-1.5">
              {STAGES.map((stage, i) => (
                <div key={stage}>
                  <div
                    className={`h-[3px] rounded-full ${
                      i <= CURRENT_STAGE
                        ? FIRM_ACCENT
                        : "bg-[var(--mock-well-3)]"
                    }`}
                  />
                  <span
                    className={`mt-2 block truncate max-sm:hidden ${MOCK_MICRO} ${
                      i === CURRENT_STAGE ? INK : INK_SOFT
                    }`}
                  >
                    {stage}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className={`rounded-lg border ${CARD_TINT} ${LINE}`}>
            <span className={`block px-3 pt-3 md:px-4 md:pt-4 ${MOCK_PRIMARY} ${INK}`}>
              Updates
            </span>
            <ul className="mt-1 px-3 pb-1.5 md:px-4">
              {TIMELINE.map((entry, i) => (
                <li
                  key={entry.when}
                  className={`flex gap-3 py-2.5 ${i > 0 ? `border-t ${LINE}` : ""}`}
                >
                  <span
                    className={`mt-[1.5px] flex size-[11px] shrink-0 items-center justify-center rounded-full ${
                      i === 0
                        ? "border border-[var(--mock-ink-soft)]"
                        : "bg-[var(--mock-well-3)] text-[color:var(--mock-ink)]"
                    }`}
                  >
                    {i === 0 ? (
                      <span className="size-[3px] rounded-full bg-[var(--mock-ink-soft)]" />
                    ) : (
                      <IconCheck className="size-[6.5px]" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block ${MOCK_PRIMARY} ${INK}`}>
                      {entry.stage}
                    </span>
                    <span
                      className={`mt-1.5 block ${MOCK_SECONDARY_STACKED} ${INK_SOFT}`}
                    >
                      {entry.note}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 whitespace-nowrap pt-px ${MOCK_MICRO} ${INK_SOFT}`}
                  >
                    {entry.when}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className={`self-start rounded-lg border p-4 max-md:hidden ${CARD_TINT} ${LINE}`}
        >
          <span className={`block ${MOCK_PRIMARY} ${INK}`}>Details</span>
          <dl className="mt-3.5 flex flex-col gap-3.5">
            {DETAILS.map(({ label, value, photo }) => (
              <div key={label}>
                <dt className={`${MOCK_MICRO} ${INK_SOFT}`}>{label}</dt>
                <dd
                  className={`mt-1.5 flex items-center gap-1.5 ${MOCK_SECONDARY} ${INK}`}
                >
                  {photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photo}
                      alt=""
                      className="size-[16px] rounded-full object-cover"
                    />
                  )}
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </BrandedPortalVisual>
  );
}

export function EnterpriseHeroVisual() {
  const [view, setView] = useState(0);

  return (
    // Inter for everything inside the product shots, as the solutions pages' mocks use.
    <div className="font-ui">
      <div
        className={`overflow-hidden rounded-3xl bg-[var(--surface)] px-4 pb-0 pt-6 md:px-12 md:pt-8 ${WINDOW_TRAY_DARK}`}
      >
        {/* From md, on the tray: pulled out of its padding to sit 16px off
            its corner. */}
        <div className="hidden justify-end md:-mr-8 md:-mt-4 md:mb-2 md:flex">
          <ViewToggle
            options={VIEWS}
            view={view}
            onSelect={setView}
            label="Which side of the platform to show"
          />
        </div>

        {/* ON A PHONE, A PHONE, as the client portal page's hero does: the
            same device frame, cropped by the tray at its foot, rather than a
            desktop window squeezed to 300px. Both screens stay mounted in
            one cell, so switching never reflows the tray. */}
        <div className="relative mx-auto h-[290px] overflow-hidden md:hidden">
          <div className="mx-auto w-full max-w-[260px]">
            <PhoneShell
              melt={false}
              sideButtons={false}
              squareFoot
              screenBg="bg-[var(--mock-window)]"
            >
              {/* The phone is the frame, so the window's own border and
                  rounded top go: two frames nested read as a window in a
                  window. */}
              <div className="relative grid min-h-0 min-w-0 flex-1 grid-cols-[minmax(0,1fr)] [&_.mock-edge]:rounded-none [&_.mock-edge]:border-0">
                {[<TeamView key="team" />, <ClientView key="client" />].map(
                  (shot, i) => (
                    <div
                      key={i}
                      aria-hidden={i !== view}
                      className={`min-h-0 min-w-0 [grid-area:1/1] transition-opacity motion-reduce:transition-none ${
                        i === view
                          ? "z-10 opacity-100 duration-300 ease-out"
                          : "pointer-events-none z-0 opacity-0 delay-300 duration-0"
                      }`}
                    >
                      {shot}
                    </div>
                  ),
                )}
              </div>
            </PhoneShell>
          </div>
        </div>

        {/* Both views stay mounted, so switching never reflows the tray. The
          window runs past the tray's foot, as the solutions heroes do. */}
        <div className="relative mx-auto hidden h-[400px] max-w-[1088px] overflow-hidden md:block">
          {[<TeamView key="team" />, <ClientView key="client" />].map(
            (shot, i) => (
              <div
                key={i}
                // The incoming window fades in OVER the outgoing one, which
                // stays solid until it is covered and then drops out. Fading
                // both at once let each show through the other mid-way, and
                // the frames never moved, so only the content should change.
                className={`absolute inset-x-4 top-4 h-[360px] md:inset-x-6 transition-opacity motion-reduce:transition-none md:h-[460px] ${WINDOW_LIFT} ${
                  i === view
                    ? "z-10 opacity-100 duration-300 ease-out"
                    : "pointer-events-none z-0 opacity-0 delay-300 duration-0"
                }`}
              >
                {shot}
              </div>
            ),
          )}
        </div>
      </div>
      {/* On a phone the toggle sits under the tray, centred on the page's
          own ground. Both copies drive the same state. */}
      <div className="mt-4 flex justify-center md:hidden">
        <ViewToggle
          options={VIEWS}
          view={view}
          onSelect={setView}
          label="Which side of the platform to show"
        />
      </div>
    </div>
  );
}
