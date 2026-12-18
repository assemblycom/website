"use client";

import { useState } from "react";
import { IconArrowUp } from "@/components/home/build-step-visual";
import { SplitHeroPanel } from "@/components/comparison/split-hero-panel";
import { ClientApp } from "@/components/comparison/team-clients-hero-visual";
import {
  BrandedPortalVisual,
  PORTAL_STOCK_CORE,
} from "@/components/ai-app-builder/branded-portal-visual";
import {
  IconApp,
  IconCheck,
  IconCheckCircle,
  IconChevronDown,
  IconDocuments,
  IconFolder,
  IconGlobeSolid,
  IconPlus,
  IconSearch,
} from "@/components/home/mock-icons";
import {
  MOCK_BODY,
  MOCK_PRIMARY,
  MOCK_PRIMARY_STACKED,
  MOCK_SECONDARY,
  MOCK_TITLE,
} from "@/components/ui/mock-type";

/**
 * V1, the hero. The left side is a Claude chat under Claude's own square mark:
 * a prompt, the reply, and the artifact it made. The right side is
 * the client sign-in view reused from the Lovable hero — "Welcome back, Renee" —
 * so one frame shows a Claude prompt becoming a client sign-in.
 */
export function ClaudeHeroVisual() {
  return (
    // The backdrop is near-black in both themes, which on the dark page's
    // #0a0a0a left the panel with no edge. Dark lays a wash of the artwork's
    // own teal over it: a grey wash lifted the black to the chat window's grey
    // and the two read as one flat tone, where a tinted one separates the
    // panel from the page and the neutral window from the panel. Light keeps
    // the image as it is.
    <div className="contents [--hero-lift:transparent] [[data-theme=dark]_&]:[--hero-lift:rgba(94,196,178,0.09)]">
      <SplitHeroPanel
        label="Where the app lives"
        blurFoot
        background="linear-gradient(var(--hero-lift), var(--hero-lift)), center / cover no-repeat url(/images/comparison/claude-hero-bg.webp) #111"
        onDark
        views={[
          { label: "Build in Claude", content: <ClaudeChat /> },
          { label: "Live in Assembly", content: <ClientApp /> },
        ]}
      />
    </div>
  );
}

/**
 * The Claude side, laid out as the Lovable hero's BuildChat is so the two
 * comparison heroes read as one family: the mark at the top, the request, the
 * reply, the artifact it made, and the composer. Drawn on the --mock-* tokens
 * like the page's other product screens, so dark mode takes the mock set's
 * own values instead of tints laid over the light ones.
 */
// In dark the hero window is --mock-window itself, and one well step above it
// barely showed. Inner panels sit two steps up with a brighter edge, and the
// tiles and bubble inside them one more, so each layer reads on its own.
const DARK_LIFT =
  "[[data-theme=dark]_&]:border-white/[0.12] [[data-theme=dark]_&]:bg-[var(--mock-well-2)]";
const DARK_TILE = "[[data-theme=dark]_&]:bg-[var(--mock-well-3)]";

function ClaudeChat() {
  return (
    <div aria-hidden className={`flex h-full select-none flex-col p-5 ${INK}`}>
      <div className="flex items-center gap-2.5">
        {/* The mark as Claude's own app icon draws it: a square tile, at the
            radius BuildChat gives Assembly's mark. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/comparison/claude-mark.png"
          alt=""
          className="size-9 shrink-0 rounded-[10px]"
        />
        <span className="flex flex-col">
          <span className={MOCK_BODY}>Claude</span>
          <span className={`${MOCK_SECONDARY} ${SOFT}`}>Onboarding tracker</span>
        </span>
      </div>
      <div className="mt-5 flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
        <p
          className={`max-w-[85%] self-end rounded-[10px] bg-[var(--mock-well-2)] px-4 py-2.5 ${MOCK_BODY} ${DARK_TILE}`}
        >
          An onboarding tracker where each client sees their own steps.
        </p>
        <p className={`max-w-[90%] ${MOCK_BODY}`}>
          Here is a first version. Each client signs in and sees only their
          own steps.
        </p>
        {/* The artifact as Claude shows one in the thread: an icon tile, the
            name, and what kind of thing it is. */}
        <div className={`flex items-center gap-3 p-2 pr-4 ${CARD} ${DARK_LIFT}`}>
          <span
            className={`flex size-9 shrink-0 items-center justify-center rounded-[6px] bg-[var(--mock-well-2)] ${DARK_TILE}`}
          >
            <IconApp className="size-4" />
          </span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className={`truncate ${MOCK_BODY}`}>Onboarding tracker</span>
            <span className={`truncate ${MOCK_PRIMARY_STACKED} ${SOFT}`}>
              Artifact
            </span>
          </span>
        </div>
      </div>
      {/* Claude's composer: the field on top, then attach, the model and send
          along the foot. Square-cornered controls, like the page's composer
          in "Or start in Assembly". */}
      <div className={`mt-4 shrink-0 p-3 ${CARD} ${DARK_LIFT}`}>
        <span className={`flex items-center ${MOCK_BODY} ${SOFT}`}>
          <span className="mr-[3px] inline-block h-[14px] w-[1.5px] bg-[var(--mock-ink)] motion-safe:animate-caret" />
          Reply to Claude
        </span>
        <div className="mt-3 flex items-center gap-2">
          <span className={`flex size-6 items-center justify-center rounded-[6px] border ${LINE} [[data-theme=dark]_&]:border-white/15`}>
            <IconPlus className="size-[12px]" />
          </span>
          <span className={`ml-auto ${MOCK_SECONDARY} ${SOFT}`}>Opus 5.5</span>
          <span className="flex size-6 items-center justify-center rounded-[6px] bg-[var(--mock-ink)] text-[color:var(--mock-window)]">
            <IconArrowUp className="size-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

// ── The product screens below are drawn the way the solutions pages draw
// theirs (branded-portal-visual, agency-hero-visual): the --mock-* window,
// ink and well tokens, so dark mode takes the mock set's own values, and one
// radius per kind of element. Windows 12px, cards and menus 10px, icon tiles
// 6px, and buttons, fields and rows 4px.

const INK = "text-[color:var(--mock-ink)]";
const SOFT = "text-[color:var(--mock-ink-soft)]";
const LINE = "border-[var(--mock-line)]";

/** A screen standing on its own in a card: the lit-edge window, closed all round. */
const WINDOW = `mock-edge overflow-hidden rounded-xl border bg-[var(--mock-window)] ${INK} ${LINE}`;

/** A small card inside a screen: a menu, a tile, a row group. */
const CARD = `rounded-[10px] border bg-[var(--mock-window)] ${LINE}`;

/** A row inside a list or menu. */
const ROW = `flex items-center gap-2 rounded-[4px] px-2 py-[6px] ${MOCK_PRIMARY}`;

/**
 * V3, build it in Assembly: the builder's composer with its model menu open,
 * so the panel's one idea is that you choose the model that builds the app.
 */
export function ModelPlanVisual() {
  const [model, setModel] = useState(DEFAULT_MODEL);
  return (
    <div className="relative flex aspect-[4/3] w-full select-none items-center justify-center overflow-hidden rounded-3xl bg-[var(--surface)] px-5 sm:aspect-[5/2]">
      <Composer
        className="max-w-[560px] -translate-y-10"
        prompt="A client-facing calendar where my team schedules sessions and each client books only their own."
        model={
          <>
            <span
              aria-hidden
              className={`flex items-center gap-1 rounded-[4px] bg-[var(--mock-well-2)] px-2 py-[6px] ${MOCK_SECONDARY} ${INK}`}
            >
              {model}
              <IconChevronDown className={`size-[9px] ${SOFT}`} />
            </span>
            <ModelMenu selected={model} onSelect={setModel} />
          </>
        }
      />
    </div>
  );
}

const MODELS = ["Claude Sonnet 5.5", "Claude Opus 5.5"];
const DEFAULT_MODEL = "Claude Opus 5.5";

/**
 * The model list, hanging open under its label the way the app's picker does.
 * It stays open because it is the picture; picking a row only moves the check.
 */
function ModelMenu({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (model: string) => void;
}) {
  return (
    <div
      role="menu"
      aria-label="Model"
      className={`mock-edge absolute right-0 top-[calc(100%+8px)] z-10 w-[200px] p-1 shadow-[0_1px_2px_rgba(16,24,40,0.06),0_8px_24px_rgba(16,24,40,0.08)] ${CARD}`}
    >
      <p aria-hidden className={`px-2 pb-1 pt-1.5 ${MOCK_SECONDARY} ${SOFT}`}>
        Model
      </p>
      {MODELS.map((model) => (
        <button
          key={model}
          type="button"
          role="menuitemradio"
          aria-checked={model === selected}
          onClick={() => onSelect(model)}
          className={`${ROW} w-full cursor-pointer text-left ${INK} focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--mock-line)] ${model === selected ? "bg-[var(--mock-well-2)]" : "hover:bg-[var(--mock-well)]"}`}
        >
          {model}
          {model === selected && <IconCheck className="ml-auto size-[12px]" />}
        </button>
      ))}
    </div>
  );
}

/**
 * The builder's composer, drawn as the client-portal carousel's PromptMock
 * draws it (double outline, split footer) so every prompt box on the site reads
 * as one control. `model` fills the slot before the send button.
 */
function Composer({
  prompt,
  model,
  className = "",
  compact = false,
}: {
  prompt: React.ReactNode;
  model: React.ReactNode;
  className?: string;
  /** Drops the empty run under the prompt, for a small card. */
  compact?: boolean;
}) {
  return (
    <div
      className={`relative w-full rounded-2xl border bg-[var(--mock-window)] p-4 shadow-[0_0_0_3px_var(--surface),0_0_0_4px_var(--mock-line)] sm:p-5 ${INK} ${LINE} ${className}`}
    >
      <div
        aria-hidden
        className={`${MOCK_BODY} ${compact ? "" : "sm:min-h-[60px]"}`}
      >
        {prompt}
      </div>
      <div className="mt-4 flex items-center justify-between gap-2.5">
        <span
          aria-hidden
          className={`flex size-6 items-center justify-center rounded-[6px] ${SOFT}`}
        >
          <IconPlus className="size-[14px]" />
        </span>
        <span className="relative flex items-center gap-2">
          {model}
          <span
            aria-hidden
            className="flex size-6 items-center justify-center rounded-[6px] bg-[var(--mock-ink)] text-[color:var(--mock-window)]"
          >
            <IconArrowUp className="size-3" />
          </span>
        </span>
      </div>
    </div>
  );
}

// ── Bring it from Claude: one small screen per rail card ──────────────────

/** Where a rail card's screen sits: inset from the sides, centred top to bottom. */
const BRING_INSET =
  "absolute inset-x-6 top-1/2 -translate-y-1/2 sm:inset-x-8";

/** A rail card's screen: ends with its content, like the composer in card 3. */
const BRING_PANEL = `${BRING_INSET} ${WINDOW} p-4 sm:p-5`;

function WindowTitle({ children }: { children: React.ReactNode }) {
  return <p className={`${MOCK_TITLE} ${INK}`}>{children}</p>;
}

const IMPORT_STEPS: { label: string; done: boolean }[] = [
  { label: "Files read", done: true },
  { label: "Clients and companies mapped", done: true },
  { label: "Rebuilding on Assembly", done: false },
];

/** Card 1: a Claude Code project dropped into Assembly's import, mid-rebuild. */
export function ImportAppVisual() {
  return (
    // On a phone the card is shorter than this screen, so there it is pinned
    // near the top and runs off the card's foot instead of being clipped at
    // both ends.
    <div
      aria-hidden
      className={`${BRING_PANEL} max-sm:-bottom-px max-sm:top-8 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:border-b-0`}
    >
      <WindowTitle>Import an app</WindowTitle>
      {/* The sign-in prompts' row: an icon tile on a well, name over source. */}
      <div className="mt-4 flex items-center gap-2.5 rounded-[10px] bg-[var(--mock-well)] p-2 pr-3">
        <span
          className={`flex size-8 shrink-0 items-center justify-center rounded-[6px] bg-[var(--mock-well-2)] ${INK}`}
        >
          <IconFolder className="size-[14px]" />
        </span>
        <span className="flex min-w-0 flex-col gap-1.5">
          <span className={`truncate ${MOCK_PRIMARY} ${INK}`}>
            client-booking
          </span>
          <span className={`truncate ${MOCK_SECONDARY} ${SOFT}`}>
            From Claude Code, 48 files
          </span>
        </span>
      </div>
      <ul className="mt-4 flex flex-col gap-3 px-1">
        {IMPORT_STEPS.map((step) => (
          <li key={step.label} className="flex items-center gap-2.5">
            {step.done ? (
              <IconCheckCircle className={`size-[14px] shrink-0 ${INK}`} />
            ) : (
              <span className="flex size-[14px] shrink-0 items-center justify-center">
                <span className="size-[11px] rounded-full border-[1.5px] border-[var(--mock-well-3)] border-t-[var(--mock-ink)] motion-safe:animate-spin" />
              </span>
            )}
            <span className={`${MOCK_PRIMARY} ${step.done ? INK : SOFT}`}>
              {step.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Card 2: a Claude artifact link, pasted in to be rebuilt. */
export function RebuildArtifactVisual() {
  return (
    <div aria-hidden className={BRING_PANEL}>
      <WindowTitle>Add a Claude artifact</WindowTitle>
      {/* The agency hero's toolbar field (4px, a hairline) with the globe the
          comparison hero's address bar carries. */}
      <div
        className={`mt-4 flex h-[30px] items-center gap-1.5 rounded-[4px] border bg-[var(--mock-window)] px-2.5 ${MOCK_PRIMARY} ${SOFT} ${LINE}`}
      >
        <IconGlobeSolid className="size-4 shrink-0" />
        <span className="truncate">claude.ai/public/artifacts/7f3c2a</span>
      </div>
    </div>
  );
}

/** Card 3: a prompt shaped in Claude, pasted whole into Assembly's composer. */
export function WorkshopIdeaVisual() {
  return (
    <div aria-hidden className={BRING_INSET}>
      <Composer
        compact
        prompt="Build a client onboarding tracker where each client sees only their own steps."
        model={
          <span className={`px-1 ${MOCK_SECONDARY} ${SOFT}`}>
            {DEFAULT_MODEL}
          </span>
        }
      />
    </div>
  );
}

// ── Where each fits: one screen per tool ─────────────────────────────────

/** A page thumbnail with its name under it: an artifact, or an app. */
function Thumb({ name }: { name: string }) {
  return (
    <div className={`min-w-0 flex-1 overflow-hidden ${CARD}`}>
      <div className="flex h-12 flex-col gap-1.5 bg-[var(--mock-well)] px-3 pt-3">
        <span className="h-1 w-2/3 rounded-full bg-[var(--mock-well-3)]" />
        <span className="h-1 w-1/2 rounded-full bg-[var(--mock-well-3)]" />
      </div>
      <p className={`truncate px-3 py-2.5 ${MOCK_SECONDARY} ${INK}`}>{name}</p>
    </div>
  );
}

/** The centred column both screens open on: a greeting, then a shelf. */
function Home({
  greeting,
  children,
  shelf,
  items,
}: {
  greeting: string;
  children?: React.ReactNode;
  shelf: string;
  items: string[];
}) {
  return (
    <div className="mx-auto flex w-full max-w-[320px] flex-col items-center pt-6">
      <p className={`${MOCK_TITLE} ${INK}`}>{greeting}</p>
      {children}
      <div className="mt-6 w-full">
        <p className={`${MOCK_SECONDARY} ${SOFT}`}>{shelf}</p>
        <div className="mt-2.5 flex gap-2.5">
          {items.map((item) => (
            <Thumb key={item} name={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

const CLAUDE_NAV = [
  { icon: <IconPlus />, label: "New" },
  { icon: <IconSearch />, label: "Search" },
  { icon: <IconFolder />, label: "Projects" },
  { icon: <IconApp />, label: "Artifacts" },
];

/**
 * Claude: a workspace for you and your team. The layout of Claude's own home
 * screen on the same frame as the portal beside it, named in text only. Its
 * sidebar is a light well where the portal's is the firm's brand slab, which
 * is the difference the pair is about.
 */
export function ClaudeFitVisual() {
  return (
    <div
      aria-hidden
      className={`mock-edge flex h-full select-none overflow-hidden rounded-t-xl border border-b-0 bg-[var(--mock-window)] ${INK} ${LINE}`}
    >
      <div className="flex w-[160px] shrink-0 flex-col gap-[2px] bg-[var(--mock-well)] px-2.5 py-3 max-md:hidden">
        {CLAUDE_NAV.map(({ icon, label }, i) => (
          <span
            key={label}
            className={`${ROW} ${i === 0 ? `bg-[var(--mock-well-2)] ${INK}` : "text-[color:var(--mock-nav-rest)]"}`}
          >
            <span className="flex shrink-0 items-center [&>svg]:size-[12px]">
              {icon}
            </span>
            {label}
          </span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col px-5 py-4">
        <Home
          greeting="Good afternoon"
          shelf="Recent artifacts"
          items={["Team tracker", "Project brief"]}
        >
          <div
            className={`mt-4 w-full rounded-[10px] border bg-[var(--mock-window)] px-3 pb-2.5 pt-3 ${LINE}`}
          >
            <p className={`${MOCK_PRIMARY} ${SOFT}`}>
              How can I help you today?
            </p>
            <div className="mt-5 flex items-center justify-between">
              <IconPlus className={`size-[12px] ${SOFT}`} />
              <span className={`${MOCK_SECONDARY} ${SOFT}`}>Opus 5.5</span>
            </div>
          </div>
        </Home>
      </div>
    </div>
  );
}

/**
 * Assembly: the firm's branded client portal, the same component the
 * solutions pages run, with a named client signed in to their own apps.
 */
export function AssemblyFitVisual() {
  return (
    <BrandedPortalVisual
      stock={PORTAL_STOCK_CORE}
      apps={[
        { icon: <IconDocuments />, label: "Onboarding" },
        { icon: <IconFolder />, label: "Project tracker" },
      ]}
      activeLabel="Home"
      appHeader={false}
      navOnPhone={false}
    >
      <Home
        greeting="Welcome back, Renee"
        shelf="Your apps"
        items={["Onboarding", "Project tracker"]}
      >
        <p className={`mt-2 ${MOCK_SECONDARY} ${SOFT}`}>Harbor &amp; Co.</p>
      </Home>
    </BrandedPortalVisual>
  );
}
