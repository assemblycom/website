"use client";

import { useEffect, useRef, useState } from "react";
import { IconArrowUp } from "@/components/home/build-step-visual";
import { SplitHeroPanel } from "@/components/comparison/split-hero-panel";
import { PlayToggle } from "@/components/year-in-review/play-toggle";
import { ViewToggle } from "@/components/ui/view-toggle";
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
  IconBookBlank,
  IconChevronRight,
  IconGlobeSolid,
  IconMic,
  IconPlus,
  IconSearch,
} from "@/components/home/mock-icons";
import {
  MOCK_BODY,
  MOCK_MICRO,
  MOCK_PRIMARY,
  MOCK_PRIMARY_STACKED,
  MOCK_SECONDARY,
  MOCK_SECONDARY_STACKED,
  MOCK_TITLE,
} from "@/components/ui/mock-type";

/**
 * V1, the hero: a Claude chat under Claude's own square mark, with the
 * question, the reply, and Assembly as its recommendation. One view, so the
 * panel shows no switch.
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
        label="What Claude recommends"
        blurFoot
        background="linear-gradient(var(--hero-lift), var(--hero-lift)), center / cover no-repeat url(/images/comparison/claude-hero-bg.webp) #111"
        onDark
        views={[{ label: "Ask Claude", content: <ClaudeChat /> }]}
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
          className={`max-w-[85%] self-end rounded-[10px] bg-[var(--mock-well-3)] px-4 py-2.5 ${MOCK_BODY} ${DARK_TILE}`}
        >
          What software could I use to give my clients each their own version of
          an artifact in a secure, branded portal?
        </p>
        {/* The answer Claude actually gives today: it recommends Assembly. It
            cannot yet build an app in Assembly, so the hero does not show it
            doing that. */}
        <p className={`max-w-[90%] ${MOCK_BODY}`}>
          Assembly is the closest fit I found. Each client signs in to your
          branded portal and sees only their own version.
        </p>
        {/* The recommendation as a card: Assembly's tile, its name, and what
            it is. No outline: the fill alone sets it off the thread. Light
            needs that fill to be a well, since --mock-window is the thread's
            own tone. */}
        <div
          className={`flex items-center gap-3 rounded-[10px] bg-[var(--mock-well-2)] p-2 pr-4`}
        >
          <span
            className={`flex size-11 shrink-0 items-center justify-center rounded-[6px] border border-[var(--mock-line)] bg-[var(--mock-raise)] ${DARK_TILE}`}
          >
            {/* Full ink and a hairline in both themes: the soft ink and the
                bare tile read as greyed out in dark. */}
            <IconAssemblyMark className={`size-5 ${INK}`} />
          </span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className={`truncate ${MOCK_BODY}`}>Assembly</span>
            <span className={`truncate ${MOCK_PRIMARY_STACKED} ${SOFT}`}>
              Branded client portal
            </span>
          </span>
        </div>
      </div>
      {/* Claude's composer: the field on top, then the model and send along
          the foot. A square-cornered send, like the page's composer in "Or
          start in Assembly". No outline, like the artifact card above it.
          Phones show only the top of the card, which cut the composer in
          half, so it is left out below lg. */}
      <div className="mt-4 shrink-0 rounded-[10px] max-lg:hidden bg-[var(--mock-well-2)] p-3">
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
/**
 * The double outline every rail screen and composer wears, so they read as one
 * family. Light tints the band between the two lines grey, where the panel's
 * own --surface read as a gap; dark keeps --surface.
 */
const SCREEN_RING =
  "shadow-[0_0_0_3px_var(--mock-well-3),0_0_0_4px_var(--mock-line)] [[data-theme=dark]_&]:shadow-[0_0_0_3px_var(--surface),0_0_0_4px_var(--mock-line)]";

/** A row inside a list or menu. */
const ROW = `flex items-center gap-2 rounded-[4px] px-2 py-[6px] ${MOCK_PRIMARY}`;

/**
 * V3, build it in Assembly: the builder's composer with its model menu open,
 * so the panel's one idea is that you choose the model that builds the app.
 */
export function ModelPlanVisual() {
  const [model, setModel] = useState(DEFAULT_MODEL);
  return (
    // Below desktop the panel sizes to its contents rather than a fixed ratio:
    // the prompt wraps to more lines there, and a ratio box cut off the menu.
    // The bottom padding is the menu's drop below the composer plus the top's.
    // Phones swap the hanging menu for a switcher under the composer.
    <div className="relative flex w-full select-none flex-col items-center justify-center overflow-hidden rounded-3xl bg-[var(--surface)] px-5 pb-6 pt-8 max-sm:px-6 max-sm:pt-10 sm:pb-[104px] lg:aspect-[5/2] lg:py-0">
      {/* On wider screens the lift is half of what the open menu hangs below
          the composer, so the pair sits centred in the fixed-ratio panel. */}
      {/* The builder composer's own gradient ring (globals.css v63-*): still
          at rest, sweeping and brighter on hover, as on /ai-app-builder. */}
      <Composer
        className="v63-gradient-border v63-ring-solid v63-spin-on-hover max-w-[560px] border-transparent lg:-translate-y-10"
        prompt={
          <>
            {/* Phones get the short version, so the box is not mostly prompt. */}
            <span className="sm:hidden">
              A calendar where each client books only their own sessions.
            </span>
            <span className="max-sm:hidden">
              A client-facing calendar where my team schedules sessions and each
              client books only their own.
            </span>
          </>
        }
        model={
          <>
            <span
              aria-hidden
              className={`flex items-center gap-1 whitespace-nowrap rounded-[4px] bg-[var(--mock-well-2)] px-2 py-[6px] ${MOCK_PRIMARY} ${INK}`}
            >
              {model}
            </span>
            <ModelMenu selected={model} onSelect={setModel} />
          </>
        }
      />
      {/* Tighter buttons than the toggle's default, so three fit across the
          narrowest phones. */}
      <div className="mt-6 max-w-full sm:hidden [&_button]:px-2.5">
        <ViewToggle
          label="Model"
          options={MODEL_SHORT}
          view={MODELS.indexOf(model)}
          onSelect={(i) => setModel(MODELS[i])}
        />
      </div>
    </div>
  );
}

const MODELS = ["Haiku 5.5", "Sonnet 5.5", "Opus 5.5"];
/** The phone switcher's labels: three full names do not fit across a phone. */
const MODEL_SHORT = ["Haiku", "Sonnet", "Opus"];
const DEFAULT_MODEL = "Opus 5.5";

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
      className={`mock-edge absolute right-0 top-[calc(100%+8px)] z-10 w-[200px] p-1 max-sm:hidden shadow-[0_1px_2px_rgba(16,24,40,0.06),0_8px_24px_rgba(16,24,40,0.08)] ${CARD}`}
    >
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
      // The small card's box is tighter and squarer, sized to the card
      // rather than to the builder's own composer.
      className={`relative w-full border bg-[var(--mock-window)] ${SCREEN_RING} ${compact ? "rounded-xl p-3 sm:p-3.5" : "rounded-2xl p-4 sm:p-5"} ${INK} ${LINE} ${className}`}
    >
      <div
        aria-hidden
        className={`${MOCK_BODY} ${compact ? "" : "sm:min-h-[60px]"}`}
      >
        {prompt}
      </div>
      <div
        className={`${compact ? "mt-3 justify-end" : "mt-4 justify-between"} flex items-center gap-2.5`}
      >
        {/* A tile the send button's size, so the two ends of the footer
            read as a pair. The small card leaves it out: there the prompt is
            the whole idea. Dark drops the fill: the bare glyph is enough. */}
        {compact ? null : (
          <span
            aria-hidden
            className={`flex size-6 items-center justify-center rounded-[6px] bg-[var(--mock-well-2)] [[data-theme=dark]_&]:bg-transparent ${SOFT}`}
          >
            <IconAddPlus className="size-[11px]" />
          </span>
        )}
        <span className="relative flex items-center gap-2">
          {model}
          <span
            aria-hidden
            // --mock-cta, not --mock-ink: in dark the ink is near-white,
            // which as a fill glared brighter than anything else in the card.
            // The consulting mock's hover on the same fill: a pointer and a
            // slight fade, so the button answers the cursor like a real one.
            className="flex size-6 cursor-pointer items-center justify-center rounded-[6px] bg-[var(--mock-cta)] text-[color:var(--mock-window)] transition-opacity hover:opacity-85"
          >
            {/* The small card's arrow rises on hover, ready to send. */}
            <IconArrowUp
              className={`size-3 ${compact ? "transition-transform duration-300 ease-out group-hover/card:-translate-y-0.5 motion-reduce:transition-none" : ""}`}
            />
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
  { label: "Clients mapped", done: true },
  { label: "Rebuilding", done: false },
];

// The light artwork in both themes: the dark version's teal band read as a
// different card from the rest of the rail.
const IMPORT_BG =
  "center / cover no-repeat url(/images/comparison/import-app-bg-light-v2.webp) #111";

/** Card 1: a Claude Code project dropped into Assembly's import, mid-rebuild. */
export function ImportAppVisual() {
  return (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{ background: IMPORT_BG }}
    >
      {/* Hugs the list, so the window has no empty run beside the steps. The
          double outline is the workshop card's composer's, so the two rail
          screens read as one family. */}
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-2.5 ${SCREEN_RING} ${WINDOW}`}
      >
        <ul className="flex flex-col gap-2.5">
          {IMPORT_STEPS.map((step) => (
            <li key={step.label} className="flex items-center gap-2">
              {step.done ? (
                <IconCheckCircle className={`size-3.5 shrink-0 ${INK}`} />
              ) : (
                <span className="flex size-3.5 shrink-0 items-center justify-center">
                  <span className="size-[11px] rounded-full border-[1.5px] border-[var(--mock-well-3)] border-t-[var(--mock-ink)] motion-safe:animate-spin" />
                </span>
              )}
              <span className={`${MOCK_TITLE} ${step.done ? INK : SOFT}`}>
                {step.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// The periwinkle between the import card's lilac and the workshop card's teal,
// so the three cards read as one set rather than two pictures and a blank.
const ARTIFACT_BG =
  "center / cover no-repeat url(/images/comparison/assembly-fit-bg.webp) #111";

/** Card 2: a Claude artifact link, pasted in to be rebuilt. */
export function RebuildArtifactVisual() {
  return (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{ background: ARTIFACT_BG }}
    >
      {/* Only the link field: the pasted address is the whole idea. It wears
          the same window, ring and ink as the other two cards' screens. */}
      <div className={BRING_INSET}>
        <div
          // Hovering the card lifts the field and puts the Claude window's
          // caret after the address, as if the link had just been pasted.
          className={`flex items-center gap-2 rounded-xl border bg-[var(--mock-window)] px-3.5 py-3 transition-transform duration-300 ease-out group-hover/card:-translate-y-0.5 motion-reduce:transition-none ${SCREEN_RING} ${MOCK_PRIMARY} ${INK} ${LINE}`}
        >
          <IconGlobeSolid className={`size-4 shrink-0 ${SOFT}`} />
          <span className="flex min-w-0 items-center">
            <span className="truncate">claude.ai/public/artifacts/7f3c2a</span>
            <span className="ml-px inline-block h-[1em] w-[1.5px] shrink-0 -translate-y-px bg-[var(--mock-ink)] opacity-0 group-hover/card:opacity-100 group-hover/card:motion-safe:animate-caret" />
          </span>
        </div>
      </div>
    </div>
  );
}

/** Card 3: a prompt shaped in Claude, pasted whole into Assembly's composer. */
export function WorkshopIdeaVisual() {
  return (
    <div
      aria-hidden
      // A plain black fill after the two gradient cards: the #111 their
      // artwork sits on, so the composer is all that shows. Dark takes the
      // site's surface grey, since #111 vanished into the #0a0a0a page.
      className="absolute inset-0 bg-[#111] [[data-theme=dark]_&]:bg-[var(--surface)]"
    >
      {/* Hover answers the way the artifact card beside it does: the box
          lifts and a caret blinks after the pasted prompt. */}
      <div
        className={`${BRING_INSET} transition-transform duration-300 ease-out group-hover/card:-translate-y-[calc(50%+2px)] motion-reduce:transition-none`}
      >
        <Composer
          compact
          prompt={
            <>
              Build a client onboarding tracker where each client sees only
              their own steps.
              <span className="ml-px inline-block h-[1em] w-[1.5px] translate-y-[2px] bg-[var(--mock-ink)] opacity-0 group-hover/card:opacity-100 group-hover/card:motion-safe:animate-caret" />
            </>
          }
          model={
            <span className={`px-1 ${MOCK_SECONDARY} ${SOFT}`}>Opus 5.5</span>
          }
        />
      </div>
    </div>
  );
}

// ── Where each fits: one screen per tool ─────────────────────────────────

// Claude's own sidebar rows, quiet, so the home screen beside them carries
// the shot.
const CLAUDE_NAV = ["New chat", "Chats", "Projects", "Artifacts"];

/**
 * Claude: a workspace for you and your team. Claude's home screen in a window
 * of the same make as the Assembly portal beside it: a sidebar, the greeting
 * and the prompt box, run off the panel's foot.
 */
// The lit edge's default ellipse is sized for the hero and runs out halfway
// along these wider windows, leaving the far sides the window's own grey and
// lost in the card. Stretched, the light still falls from the top-left but
// never reaches nothing.
const FIT_EDGE = "[--mock-edge-w:1400px] [--mock-edge-h:1000px]";

// The portal sidebar is shared with other pages; on this card it sits beside a
// narrow article pane, so it runs tighter than its 160px default.
const FIT_RAIL =
  "[&_.mock-edge>div:first-child]:w-[144px] [&_.mock-edge>div:first-child]:px-2";

export function ClaudeFitVisual() {
  return (
    <div
      aria-hidden
      className={`mock-edge flex h-full select-none overflow-hidden rounded-t-xl border border-b-0 bg-[var(--mock-window)] ${LINE} ${INK} ${FIT_EDGE}`}
    >
      <div
        className={`flex w-[160px] shrink-0 flex-col gap-[2px] border-r bg-[var(--mock-well-soft)] px-2.5 py-3 max-lg:hidden ${LINE}`}
      >
        <span className="flex items-center gap-2 px-2 pb-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/comparison/claude-starburst.svg"
            alt=""
            className="size-[16px] shrink-0"
          />
        </span>
        {CLAUDE_NAV.map((label) => (
          <span
            key={label}
            className={`rounded-[6px] px-2 py-1.5 ${MOCK_SECONDARY} ${label === "New chat" ? `bg-[var(--mock-well-2)] ${INK}` : SOFT}`}
          >
            {label}
          </span>
        ))}
      </div>
      {/* Centred in the window, as Claude's home screen is. With Assembly in
          front its right side runs under that window, like a real screen. */}
      {/* Phones get tighter padding, a smaller greeting and shorter copy, and
          every label holds to one line, so the screen fits instead of wrapping
          or running off its edge. */}
      <div className="flex min-w-0 flex-1 justify-center px-8 pt-[18%] max-sm:px-3">
        <div className="flex w-full max-w-[440px] flex-col items-center">
          {/* Claude sets its greeting in a serif; the site loads none, so
              this takes the system's. Phones lay it out as Claude's mobile
              app does: the starburst on top, the question centred under it. */}
          <p
            className={`flex items-center gap-2.5 whitespace-nowrap font-serif text-[22px] leading-none max-sm:flex-col max-sm:gap-2 max-sm:whitespace-normal max-sm:text-balance max-sm:text-center max-sm:text-[16px] max-sm:leading-[1.25] ${INK}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/comparison/claude-starburst.svg"
              alt=""
              className="size-[22px] shrink-0 max-sm:size-[20px]"
            />
            <span className="max-sm:hidden">Good afternoon</span>
            <span className="sm:hidden">
              How can I help you this afternoon?
            </span>
          </p>
          <div
            className={`mt-5 w-full rounded-[12px] border bg-[var(--mock-raise)] px-3 pb-2 pt-2.5 shadow-[0_4px_16px_rgba(16,24,40,0.06)] [[data-theme=dark]_&]:shadow-none ${LINE}`}
          >
            <p
              className={`flex items-center whitespace-nowrap ${MOCK_PRIMARY_STACKED} ${SOFT}`}
            >
              {/* Raised a pixel: the font sits its capitals above the middle
                  of its line box, so a box-centred caret hung low. */}
              <span className="mr-px inline-block h-[1em] w-[1.5px] -translate-y-px bg-[var(--mock-ink)] motion-safe:animate-caret" />
              <span className="max-sm:hidden">How can I help you today?</span>
              <span className="sm:hidden">Chat with Claude</span>
            </p>
            {/* Dark takes the placeholder's soft ink: at full ink the two
                glyphs were the brightest marks in the box. */}
            <div
              className={`mt-4 flex items-center justify-between ${INK} [[data-theme=dark]_&]:text-[color:var(--mock-ink-soft)]`}
            >
              <IconPlus className="size-[13px]" />
              <IconMic className="size-[13px]" />
            </div>
          </div>
          {/* Under the box, as Claude lays it out: where the chat lives on
              the left, the model on the right. Claude's mobile app has no
              such row, so phones leave it out. */}
          <div
            className={`mt-2.5 flex w-full items-center justify-between gap-3 whitespace-nowrap px-3 max-sm:hidden ${MOCK_SECONDARY}`}
          >
            <span className={`flex items-center gap-1 ${INK}`}>
              Project or folder
              <IconChevronDown className={`size-[8px] ${SOFT}`} />
            </span>
            <span className="flex items-center gap-1.5">
              <span className={INK}>Opus 5.5</span>
              <span className={SOFT}>Medium</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// One client of the firm, reading the firm's helpdesk in its portal.
const PORTAL_APPS = [
  { icon: <IconBookBlank />, label: "Helpdesk" },
  { icon: <IconDocuments />, label: "Onboarding" },
  { icon: <IconFolder />, label: "Project tracker" },
];
const PORTAL_BRAND = "Brandmages";

const KICKOFF_STEPS = [
  "Complete your account details in the portal.",
  "Share any existing documents we should review.",
  "Invite teammates who should have access.",
];

// The builder composer's own Plus glyph, from the design system, so this
// prompt box carries the same mark as the real one.
function IconAddPlus({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor">
      <path d="M10.688 2.188a.935.935 0 0 0-.938-.938.935.935 0 0 0-.937.938v6.874H1.936A.935.935 0 0 0 1 10c0 .52.418.938.938.938h6.875v6.874c0 .52.417.938.937.938s.938-.418.938-.937v-6.875h6.874c.52 0 .938-.418.938-.938a.935.935 0 0 0-.937-.937h-6.875z" />
    </svg>
  );
}

function IconBookmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinejoin="round"
    >
      <path d="M4.5 2.75h7v10.5L8 10.75l-3.5 2.5z" />
    </svg>
  );
}

function IconBulb({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
    >
      <path d="M5.5 9.75a3.75 3.75 0 1 1 5 0c-.5.45-.75 1-.75 1.5h-3.5c0-.5-.25-1.05-.75-1.5zM6.5 13.25h3" />
    </svg>
  );
}

/** The helpdesk app's bar: its own menu button and a resource search. */
function HelpdeskSearch() {
  return (
    <span
      className={`flex w-[200px] min-w-0 items-center gap-1.5 rounded-[6px] border px-2 py-1.5 ${LINE} ${SOFT} [[data-theme=dark]_&]:bg-[var(--mock-well)]`}
    >
      <IconSearch className="size-[11px] shrink-0" />
      <span className={`min-w-0 flex-1 truncate ${MOCK_SECONDARY}`}>
        Search resources
      </span>
      <span
        className={`rounded-[3px] bg-[var(--mock-well-2)] px-1 py-0.5 ${MOCK_MICRO}`}
      >
        ⌘K
      </span>
    </span>
  );
}

// The article's own scale, two steps under the shot's other screens so it
// reads as a page of small print: body at 10.5px with room between lines, and
// headings one step up in size rather than in weight, since medium reads as
// bold at this size.
const ARTICLE_BODY = "text-[10.5px] leading-[1.5]";
const ARTICLE_HEAD = `mt-2 ${MOCK_PRIMARY_STACKED}`;

/** One helpdesk article, as a client opens it from the portal. */
// Dark drops the info tint for a neutral well, so the article's panels read as
// greys beside the warm sidebar, and lifts Save off it with the raise fill.
const ARTICLE_PANEL =
  "rounded-[4px] bg-[var(--mock-info-bg)] [[data-theme=dark]_&]:bg-[var(--mock-well)]";

function HelpdeskArticle() {
  return (
    <div className={`flex flex-col ${INK}`}>
      <div className={`${ARTICLE_PANEL} px-4 py-3.5`}>
        <div className="flex items-center justify-between gap-3">
          <p className="text-[16px] leading-[1.25]">Your first week with us</p>
          <span
            className={`flex shrink-0 items-center gap-1 rounded-[5px] border bg-[var(--mock-raise)] px-1.5 py-1 ${MOCK_MICRO} ${LINE} [[data-theme=dark]_&]:border-transparent`}
          >
            <IconBookmark className="size-[10px]" />
            {/* Icon only on phones, so the title keeps the width. */}
            <span className="max-sm:hidden">Save</span>
          </span>
        </div>
        <p className={`mt-1.5 ${MOCK_SECONDARY_STACKED} ${SOFT}`}>
          A step-by-step walkthrough of what happens during your first week.
        </p>
      </div>

      <div className="mt-3.5 flex flex-col gap-1.5 px-1">
        <p className={ARTICLE_BODY}>
          Welcome aboard! This guide walks you through your first week, so you
          always know what comes next.
        </p>
        <p className={ARTICLE_HEAD}>Before your kickoff call</p>
        <ol
          className={`flex list-decimal flex-col gap-0.5 pl-4 ${ARTICLE_BODY}`}
        >
          {KICKOFF_STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className={ARTICLE_HEAD}>During the kickoff call</p>
        <p className={ARTICLE_BODY}>
          We&apos;ll confirm goals, timelines and who your main point of contact
          is.
        </p>
        {/* Desktop only: the stacked panel is shorter and cut just its top
            edge off at the foot, a grey sliver with nothing in it. */}
        <div
          className={`${ARTICLE_PANEL} mt-1.5 flex items-start gap-2 px-3 py-2 max-lg:hidden`}
        >
          <IconBulb className="mt-[2px] size-[12px] shrink-0 text-[color:var(--mock-info-fg)] [[data-theme=dark]_&]:text-[color:var(--mock-ink-soft)]" />
          <p className={ARTICLE_BODY}>
            Tip: bring your top three priorities so we can focus on what matters
            most.
          </p>
        </div>
        <p className={ARTICLE_HEAD}>After the call</p>
        <p className={ARTICLE_BODY}>
          You&apos;ll get a summary and next steps here within one business day.
        </p>
        <div
          className={`mt-2 flex items-center justify-between rounded-[6px] border px-3 py-2 ${LINE}`}
        >
          <span className="flex flex-col gap-1">
            <span className={`${MOCK_MICRO} ${SOFT}`}>Next</span>
            <span className={ARTICLE_BODY}>Onboarding checklist</span>
          </span>
          <IconChevronRight className={`size-[12px] ${SOFT}`} />
        </div>
      </div>
    </div>
  );
}

/**
 * Assembly: the firm's branded client portal as one client sees it, open on
 * the helpdesk app, run off the panel's foot so it reads as a real screen.
 */
export function AssemblyFitVisual() {
  return (
    // Dark mode gives the sidebar the consulting portal's warm stone, since
    // #121212 on this card read as a hole rather than a brand.
    <div
      aria-hidden
      className={`h-full [--portal-rail:var(--mock-brand)] [[data-theme=dark]_&]:[--portal-rail:#3D3530] ${FIT_EDGE} ${FIT_RAIL}`}
    >
      <BrandedPortalVisual
        brand={PORTAL_BRAND}
        brandColor="var(--portal-rail)"
        stock={PORTAL_STOCK_CORE}
        apps={PORTAL_APPS}
        activeLabel="Helpdesk"
        navOnPhone={false}
        appsBreak={false}
        // No title: the bar carries only the search. Phones still get the
        // portal's own menu button here.
        title={null}
        headerAction={<HelpdeskSearch />}
      >
        <HelpdeskArticle />
      </BrandedPortalVisual>
    </div>
  );
}

// ── V6, the MCP section: Claude reading Assembly. The motion is the ElevenLabs
// "Listening" card's (rows of text drifting behind one pill); the look is this
// page's own. The rows are the workspace's billing as Claude would read it, and
// the pill plays the exchange: the question, the lookup, the answer.

/** One client's latest invoice, as a line Claude reads. `open` lifts the line. */
type BillingLine = { text: string; open?: boolean };

const BILLING_ROWS: BillingLine[][] = [
  [
    { text: "Symphony, $4,200 open", open: true },
    { text: "Wave, paid Dec 2" },
    { text: "Godo, $1,850 due Dec 30", open: true },
    { text: "Northwind, paid Nov 28" },
  ],
  [
    { text: "Bloomhouse, paid Dec 9" },
    { text: "Fieldstone, $960 open", open: true },
    { text: "Harbor & Co, paid Dec 1" },
    { text: "Lumen, paid Nov 30" },
  ],
  [
    { text: "Lumen, invoice #1038" },
    { text: "Northwind, sent Dec 12" },
    { text: "Cedar Labs, retainer paid" },
    { text: "Bloomhouse, paid Nov 21" },
  ],
  [
    { text: "Cedar Labs, paid Dec 4" },
    { text: "Wave, retainer paid" },
    { text: "Symphony, invoice #1042" },
    { text: "Godo, sent Dec 16" },
  ],
  [
    { text: "Harbor & Co, invoice #1051" },
    { text: "Fieldstone, sent Dec 10" },
    { text: "Wave, paid Nov 19" },
    { text: "Symphony, paid Nov 14" },
  ],
];

/** Each row drifts at its own pace, alternate rows the other way. */
const ROW_MOTION = [
  "[animation-duration:64s] [animation-direction:reverse]",
  "[animation-duration:46s]",
  "[animation-duration:58s] [animation-direction:reverse]",
  "[animation-duration:52s]",
  "[animation-duration:70s] [animation-direction:reverse]",
];

const MCP_STEPS = [
  { text: "Which clients have open invoices?", glyph: "claude" },
  { text: "Checking Assembly", glyph: "spinner" },
  { text: "3 clients have open invoices", glyph: "assembly" },
] as const;

const MCP_STEP_MS = 2600;

function DashedSpinner({
  className,
  spinning,
}: {
  className?: string;
  spinning: boolean;
}) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={className}>
      <g
        className={`origin-center motion-safe:animate-[spin_3s_linear_infinite] ${
          spinning ? "" : "[animation-play-state:paused]"
        }`}
      >
        <circle
          cx="10"
          cy="10"
          r="8"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="3 2.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function McpVisual() {
  // Reduced motion starts stopped on the answer; the toggle plays it.
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const pillText = useRef<HTMLSpanElement>(null);
  const stepText = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
      return;
    const id = window.setTimeout(() => {
      setStep(MCP_STEPS.length - 1);
      setPaused(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setStep((s) => (s + 1) % MCP_STEPS.length),
      MCP_STEP_MS,
    );
    return () => window.clearInterval(id);
  }, [paused]);

  // The pill eases to each step's width instead of snapping to it, which is
  // what read as a glitch when the words changed.
  // Watching the words' own size, not only the step, keeps them whole when
  // the type steps up a size at md while the animation is stopped.
  useEffect(() => {
    const target = stepText.current[step];
    const box = pillText.current;
    if (!box || !target) return;
    const fit = () => {
      box.style.width = `${target.offsetWidth}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(target);
    return () => observer.disconnect();
  }, [step]);

  const motion = paused ? "[animation-play-state:paused]" : "";

  return (
    <div className="relative h-full select-none overflow-hidden rounded-3xl bg-[var(--surface)] [[data-theme=dark]_&]:bg-[var(--card)]">
      {/* The rows fade out above and below, so the card keeps its edge. */}
      <div
        aria-hidden
        className="absolute inset-0 flex flex-col justify-center gap-5 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
      >
        {BILLING_ROWS.map((row, r) => (
          <div
            key={r}
            className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
          >
            <div
              className={`flex w-max animate-marquee motion-reduce:animate-none ${ROW_MOTION[r]} ${motion}`}
            >
              {/* Two copies, so the -50% loop lands on the same frame. */}
              {[0, 1].map((copy) =>
                row.map((line) => (
                  <span
                    key={`${copy}-${line.text}`}
                    className={`whitespace-nowrap pr-14 text-2xl md:text-3xl ${
                      line.open ? `opacity-45 ${INK}` : `opacity-30 ${SOFT}`
                    }`}
                  >
                    {line.text}
                  </span>
                )),
              )}
            </div>
          </div>
        ))}
      </div>

      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="flex items-center gap-3 rounded-full bg-[var(--mock-ink)] py-3 pl-3 pr-6 text-[color:var(--mock-window)]">
          <span className="grid size-7 shrink-0 place-items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/comparison/claude-mark.png"
              alt=""
              className={`size-7 rounded-full transition-[opacity,transform] duration-500 [grid-area:1/1] ${
                MCP_STEPS[step].glyph === "claude"
                  ? "scale-100 opacity-100"
                  : "scale-75 opacity-0"
              }`}
            />
            <DashedSpinner
              className={`size-7 transition-[opacity,transform] duration-500 [grid-area:1/1] ${
                MCP_STEPS[step].glyph === "spinner"
                  ? "scale-100 opacity-100"
                  : "scale-75 opacity-0"
              }`}
              spinning={!paused}
            />
            <span
              className={`grid size-7 place-items-center rounded-full bg-[var(--mock-window)] text-[color:var(--mock-ink)] transition-[opacity,transform] duration-500 [grid-area:1/1] ${
                MCP_STEPS[step].glyph === "assembly"
                  ? "scale-100 opacity-100"
                  : "scale-75 opacity-0"
              }`}
            >
              <IconAssemblyMark className="size-3.5" />
            </span>
          </span>
          {/* Every step sits in the same box; the words before the current
              one lift out and the ones after wait below, so a swap reads as
              one line replacing another rather than two overlapping. The old words
              leave quickly and the new ones follow, so they never share the pill.
              Centred, not left-aligned: the pill grows from its middle, so
              centred words hold still while it resizes around them. */}
          <span
            ref={pillText}
            className="relative block h-[1.5em] overflow-hidden text-sm transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-lg"
          >
            {MCP_STEPS.map((s, i) => (
              <span
                key={s.text}
                ref={(el) => {
                  stepText.current[i] = el;
                }}
                className={`absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap transition-[opacity,transform,filter] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  i === step
                    ? "translate-y-0 opacity-100 blur-0 delay-200 duration-500"
                    : i < step
                      ? "-translate-y-3 opacity-0 blur-[2px] duration-200"
                      : "translate-y-3 opacity-0 blur-[2px] duration-200"
                }`}
              >
                {s.text}
              </span>
            ))}
          </span>
        </div>
      </div>

      {/* The launch article's play toggle, so every animation on the site
          stops the same way. */}
      <PlayToggle
        playing={!paused}
        onPlay={() => setPaused(false)}
        onStop={() => setPaused(true)}
      />
    </div>
  );
}
