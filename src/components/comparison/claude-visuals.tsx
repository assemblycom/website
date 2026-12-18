"use client";

import { useState } from "react";
import { IconArrowUp } from "@/components/home/build-step-visual";
import { SplitHeroPanel } from "@/components/comparison/split-hero-panel";
import {
  BrandedPortalVisual,
  PORTAL_STOCK_CORE,
} from "@/components/ai-app-builder/branded-portal-visual";
import {
  IconAssemblyMark,
  IconCheck,
  IconCheckCircle,
  IconChevronDown,
  IconDocuments,
  IconFolder,
  IconGlobeSolid,
  IconPlus,
} from "@/components/home/mock-icons";
import {
  MOCK_BODY,
  MOCK_PRIMARY,
  MOCK_PRIMARY_STACKED,
  MOCK_SECONDARY,
  MOCK_TITLE,
} from "@/components/ui/mock-type";

/**
 * V1, the hero: a Claude chat under Claude's own square mark, with the prompt,
 * the reply, and the app it made. One view, so the panel shows no switch.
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
        views={[{ label: "Build in Claude", content: <ClaudeChat /> }]}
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
// barely showed. Inner panels sit two steps up, and the tiles and bubble
// inside them one more, so each layer reads on its own.
const DARK_TILE = "[[data-theme=dark]_&]:bg-[var(--mock-well-3)]";

function ClaudeChat() {
  return (
    // Phones crop the card at 300px; without the composer it fell short of
    // that, so it is held to the crop height to run off the bottom edge.
    <div
      aria-hidden
      className={`flex h-full select-none flex-col p-5 max-lg:min-h-[300px] ${INK}`}
    >
      <div className="flex items-center gap-2.5">
        {/* The mark as Claude's own app icon draws it: a square tile, at the
            radius BuildChat gives Assembly's mark. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/comparison/claude-mark.png"
          alt=""
          className="size-9 shrink-0 rounded-[10px]"
        />
        <span className={MOCK_BODY}>Claude</span>
      </div>
      <div className="mt-5 flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
        <p
          className={`max-w-[85%] self-end rounded-[10px] bg-[var(--mock-well-2)] px-4 py-2.5 ${MOCK_BODY} ${DARK_TILE}`}
        >
          Build an onboarding tracker in{" "}
          <span className="text-[color:var(--mock-info-fg)]">@Assembly</span>{" "}
          where each client sees their own steps.
        </p>
        <p className={`max-w-[90%] ${MOCK_BODY}`}>
          Here is a first version. Each client signs in and sees only their own
          steps.
        </p>
        {/* What Claude made, as it shows one in the thread: an icon tile, the
            name, and where it lives. */}
        {/* No outline: the fill alone sets it off the thread. Light needs that
            fill to be a well, since --mock-window is the thread's own tone. */}
        <div
          className={`flex items-center gap-3 rounded-[10px] bg-[var(--mock-well)] p-2 pr-4 [[data-theme=dark]_&]:bg-[var(--mock-well-2)]`}
        >
          <span
            className={`flex size-11 shrink-0 items-center justify-center rounded-[6px] bg-[var(--mock-well-2)] ${DARK_TILE}`}
          >
            <IconAssemblyMark className={`size-5 ${SOFT}`} />
          </span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className={`truncate ${MOCK_BODY}`}>Onboarding tracker</span>
            <span className={`truncate ${MOCK_PRIMARY_STACKED} ${SOFT}`}>
              Assembly
            </span>
          </span>
        </div>
      </div>
      {/* Claude's composer: the field on top, then the model and send along
          the foot. A square-cornered send, like the page's composer in "Or
          start in Assembly". No outline, like the artifact card above it.
          Phones show only the top of the card, which cut the composer in
          half, so it is left out below lg. */}
      <div className="mt-4 shrink-0 rounded-[10px] max-lg:hidden bg-[var(--mock-well)] p-3 [[data-theme=dark]_&]:bg-[var(--mock-well-2)]">
        <span className={`flex items-center ${MOCK_BODY} ${SOFT}`}>
          <span className="mr-px inline-block h-[1.1em] w-[1.5px] bg-[var(--mock-ink)] motion-safe:animate-caret" />
          Reply to Claude
        </span>
        <div className="mt-3 flex items-center gap-2">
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
      {/* The lift is half of what the open menu hangs below the composer, so
          the pair sits centred on a phone. */}
      {/* The builder composer's own gradient ring (globals.css v63-*): still
          at rest, sweeping and brighter on hover, as on /ai-app-builder. */}
      <Composer
        className="v63-gradient-border v63-ring-solid v63-spin-on-hover max-w-[560px] -translate-y-[34px] border-transparent sm:-translate-y-10"
        prompt="A client-facing calendar where my team schedules sessions and each client books only their own."
        model={
          <>
            <span
              aria-hidden
              className={`flex items-center gap-1 rounded-[4px] bg-[var(--mock-well-2)] px-2 py-[6px] ${MOCK_PRIMARY} ${INK}`}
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
        {/* A tile the send button's size, so the two ends of the footer
            read as a pair. */}
        <span
          aria-hidden
          className={`flex size-6 items-center justify-center rounded-[6px] bg-[var(--mock-well-2)] ${SOFT}`}
        >
          <IconPlus className="size-3" />
        </span>
        <span className="relative flex items-center gap-2">
          {model}
          <span
            aria-hidden
            // --mock-cta, not --mock-ink: in dark the ink is near-white,
            // which as a fill glared brighter than anything else in the card.
            className="flex size-6 items-center justify-center rounded-[6px] bg-[var(--mock-cta)] text-[color:var(--mock-window)]"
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
const BRING_INSET = "absolute inset-x-6 top-1/2 -translate-y-1/2 sm:inset-x-8";

const IMPORT_STEPS: { label: string; done: boolean }[] = [
  { label: "Files read", done: true },
  { label: "Clients and companies mapped", done: true },
  { label: "Rebuilding on Assembly", done: false },
];

// The same teal band as the hero's backdrop, so the import card reads as the
// step that picks up where Claude leaves off.
const IMPORT_BG =
  "center / cover no-repeat url(/images/comparison/import-app-bg.webp) #111";
/** Light mode's own artwork for the import card, laid over the dark one. */
const IMPORT_BG_LIGHT =
  "center / cover no-repeat url(/images/comparison/import-app-bg-light.webp) #111";

/** Card 1: a Claude Code project dropped into Assembly's import, mid-rebuild. */
export function ImportAppVisual() {
  return (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{ background: IMPORT_BG }}
    >
      <div
        className="absolute inset-0 [[data-theme=dark]_&]:hidden"
        style={{ background: IMPORT_BG_LIGHT }}
      />
      {/* Hugs the list, so the window has no empty run beside the steps. */}
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap px-4 py-3.5 ${WINDOW}`}
      >
        <ul className="flex flex-col gap-3">
          {IMPORT_STEPS.map((step) => (
            <li key={step.label} className="flex items-center gap-2">
              {step.done ? (
                <IconCheckCircle className={`size-3 shrink-0 ${INK}`} />
              ) : (
                <span className="flex size-3 shrink-0 items-center justify-center">
                  <span className="size-[9px] rounded-full border-[1.5px] border-[var(--mock-well-3)] border-t-[var(--mock-ink)] motion-safe:animate-spin" />
                </span>
              )}
              <span className={`${MOCK_PRIMARY} ${step.done ? INK : SOFT}`}>
                {step.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Card 2: a Claude artifact link, pasted in to be rebuilt. */
export function RebuildArtifactVisual() {
  return (
    // Only the link field, on its own: the pasted address is the whole idea.
    <div aria-hidden className={BRING_INSET}>
      {/* The agency hero's toolbar field (4px, a hairline) with the globe the
          comparison hero's address bar carries. */}
      <div
        className={`flex h-11 items-center gap-2 rounded-[6px] border bg-[var(--mock-window)] px-3.5 ${MOCK_PRIMARY} ${SOFT} ${LINE}`}
      >
        <IconGlobeSolid className="size-4 shrink-0" />
        <span className="truncate">claude.ai/public/artifacts/7f3c2a</span>
      </div>
    </div>
  );
}

const WORKSHOP_BG =
  "center / cover no-repeat url(/images/comparison/workshop-idea-bg.webp) #111";

/** Card 3: a prompt shaped in Claude, pasted whole into Assembly's composer. */
export function WorkshopIdeaVisual() {
  return (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{ background: WORKSHOP_BG }}
    >
      <div className={BRING_INSET}>
        <Composer
          compact
          prompt="Build a client onboarding tracker where each client sees only their own steps."
          model={
            <span className={`px-1 ${MOCK_SECONDARY} ${SOFT}`}>Opus 5.5</span>
          }
        />
      </div>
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

/**
 * Claude: a workspace for you and your team. Only the greeting and the prompt
 * box from Claude's own home screen, set straight on the card with no window
 * around them.
 */
export function ClaudeFitVisual() {
  return (
    <div
      aria-hidden
      // Padded at the foot so the pair sits above the middle of the space
      // under the copy, closer to the text it illustrates.
      className={`flex h-full select-none items-center justify-center pb-24 ${INK}`}
    >
      {/* Laid out at four fifths of the width and scaled up a quarter, so
          the pair fills the card on a phone and grows with it up to 400px. */}
      <div className="flex w-4/5 max-w-[320px] scale-125 flex-col items-center">
        <p className={`flex items-center gap-2 ${MOCK_TITLE} ${INK}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/comparison/claude-starburst.svg"
            alt=""
            className="size-5 shrink-0"
          />
          Good afternoon
        </p>
        <div
          className={`mt-4 w-full rounded-[10px] border bg-[var(--mock-well)] px-3 pb-2.5 pt-3 ${LINE}`}
        >
          <p className={`${MOCK_SECONDARY} ${SOFT}`}>
            How can I help you today?
          </p>
          <div className="mt-5 flex items-center justify-between">
            <IconPlus className={`size-[12px] ${SOFT}`} />
            <span className={`${MOCK_SECONDARY} ${SOFT}`}>Opus 5.5</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// One client of the firm, on their own company's apps.
const PORTAL_CLIENT = {
  name: "Renee",
  company: "Harbor & Co.",
  apps: [
    { icon: <IconDocuments />, label: "Onboarding" },
    { icon: <IconFolder />, label: "Project tracker" },
  ],
};
const PORTAL_BRAND = "Brandmages";

/**
 * Behind the whole Assembly card in "Where each fits", copy included. The
 * artwork's brightest band sits behind the copy, so a fade of the page's own
 * near-black over the top keeps the grey body text readable on it.
 */
export const ASSEMBLY_FIT_BG =
  "linear-gradient(to bottom, rgba(10, 10, 10, 0.85) 0%, rgba(10, 10, 10, 0.7) 28%, rgba(10, 10, 10, 0) 55%), center / cover no-repeat url(/images/comparison/assembly-fit-bg.webp) #111";

/**
 * Assembly: the firm's branded client portal as one client sees it, run off
 * the card's right and bottom edges so it reads as a real screen rather than
 * a thumbnail of one.
 */
export function AssemblyFitVisual() {
  return (
    <div aria-hidden className="relative h-full">
      {/* Wider than the picture's column so the window's right side passes
          the card's edge, where the card's frame cuts it. */}
      <div className="absolute inset-y-0 left-0 -right-[45%]">
        <BrandedPortalVisual
          brand={PORTAL_BRAND}
          stock={PORTAL_STOCK_CORE}
          apps={PORTAL_CLIENT.apps}
          activeLabel="Home"
          appHeader={false}
          navOnPhone={false}
        >
          <Home
            greeting={`Welcome back, ${PORTAL_CLIENT.name}`}
            shelf="Your apps"
            items={PORTAL_CLIENT.apps.map((app) => app.label)}
          >
            <p className={`mt-2 ${MOCK_SECONDARY} ${SOFT}`}>
              {PORTAL_CLIENT.company}
            </p>
          </Home>
        </BrandedPortalVisual>
      </div>
    </div>
  );
}
