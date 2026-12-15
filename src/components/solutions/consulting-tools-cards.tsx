import { GoogleIcon } from "@/components/ui/google-icon";
import {
  MOCK_MICRO,
  MOCK_PRIMARY,
  MOCK_SECONDARY,
} from "@/components/ui/mock-type";

// "Stop running clients across five tools", as two cards with the picture up
// top and a short title and line of copy at the foot of each, inside the card.
// The left card is the problem (a pile of sign-ins), the right the answer (one
// sign-in with everything behind it).

const INK = "text-[color:var(--mock-ink)]";

// Dark only. Flat greys over a dark picture read as unfinished, so the cards
// take the polished dark-UI treatment: a deep card with a thin light border,
// a hairline of light along its top edge and a real shadow under it; what sits
// inside is a faint translucent fill with its own hairline.
const LIFT_CARD =
  "[[data-theme=dark]_&]:bg-[#1a1a1c] [[data-theme=dark]_&]:ring-1 [[data-theme=dark]_&]:ring-white/[0.09] [[data-theme=dark]_&]:shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_18px_44px_-14px_rgba(0,0,0,0.75)]";
const LIFT_INNER = "[[data-theme=dark]_&]:bg-white/[0.045]";
const LIFT_LINE = "[[data-theme=dark]_&]:border-white/[0.08]";
const SOFT = "text-[color:var(--mock-ink-soft)]";

type Tool = { name: string; host: string; icon: React.ReactNode };

// The tools' own marks, so the pile reads as the real sign-ins a client
// juggles. Slack and QuickBooks use the files already in /images/logos; the
// Drive is drawn here.
function DriveLogo() {
  return (
    <svg viewBox="0 0 87.3 78" className="size-[16px]" aria-hidden>
      <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da" />
      <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0-1.2 4.5h27.5z" fill="#00ac47" />
      <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335" />
      <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d" />
      <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc" />
      <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00" />
    </svg>
  );
}

function FileLogo({ src }: { src: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className="size-[16px] object-contain" />;
}

const TOOLS: Tool[] = [
  { name: "Google Drive", host: "drive.google.com", icon: <DriveLogo /> },
  { name: "Slack", host: "app.slack.com", icon: <FileLogo src="/images/logos/slack.png" /> },
  { name: "QuickBooks", host: "quickbooks.intuit.com", icon: <FileLogo src="/images/logos/quickbooks.png" /> },
];

function Prompt({ tool }: { tool: Tool }) {
  return (
    <div
      className={`flex items-center gap-2.5 rounded-[8px] bg-[var(--mock-window)] p-2 pr-2.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)] ${LIFT_CARD}`}
    >
      <span
        className={`flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-[var(--mock-well-2)] ${INK} ${LIFT_INNER}`}
      >
        {tool.icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className={`truncate ${INK} ${MOCK_PRIMARY}`}>Sign in to {tool.name}</span>
        <span className={`truncate ${SOFT} ${MOCK_SECONDARY}`}>{tool.host}</span>
      </span>
      <span
        className={`shrink-0 rounded-[4px] border border-[var(--mock-line)] bg-[var(--mock-well-2)] px-2 py-[5px] ${INK} ${MOCK_SECONDARY} ${LIFT_INNER} ${LIFT_LINE}`}
      >
        Sign in
      </span>
    </div>
  );
}

/** The problem: a stack of separate sign-ins. */
function LoginPile() {
  return (
    <div aria-hidden className="relative mx-auto flex w-full max-w-[320px] select-none flex-col gap-2 font-ui">
      {TOOLS.map((tool) => (
        <Prompt key={tool.name} tool={tool} />
      ))}
    </div>
  );
}

const LINE = "border-[var(--mock-line)]";

/** The answer: one sign-in screen, under the practice's own name. */
function OneSignIn() {
  return (
    <div
      aria-hidden
      className={`mx-auto flex w-full max-w-[300px] select-none flex-col font-ui gap-3.5 rounded-[8px] bg-[var(--mock-window)] px-6 py-7 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)] ${LIFT_CARD}`}
    >
      <span className={`pb-1 text-center text-[17px] leading-[1.25] ${INK}`}>
        Sign in to Fieldstone
      </span>

      <span
        className={`flex h-[32px] items-center justify-center gap-2 rounded-[4px] border ${LINE} ${INK} ${MOCK_PRIMARY} ${LIFT_INNER} ${LIFT_LINE}`}
      >
        <GoogleIcon className="size-[12px]" />
        Continue with Google
      </span>

      <span className={`flex items-center gap-2 ${SOFT} ${MOCK_MICRO}`}>
        <span className="h-px flex-1 bg-[var(--mock-line)] [[data-theme=dark]_&]:bg-white/[0.08]" />
        or
        <span className="h-px flex-1 bg-[var(--mock-line)] [[data-theme=dark]_&]:bg-white/[0.08]" />
      </span>

      <span className="flex flex-col gap-1.5">
        <span className={`${INK} ${MOCK_SECONDARY}`}>Email</span>
        <span
          className={`flex h-[32px] items-center rounded-[4px] border px-2.5 ${LINE} ${INK} ${MOCK_PRIMARY} ${LIFT_INNER} ${LIFT_LINE}`}
        >
          dana@kestrellogistics.com
          <span className="ml-px inline-block h-[11px] w-px animate-caret bg-[var(--mock-ink)] motion-reduce:animate-none" />
        </span>
      </span>

      <span
        className={`flex h-[32px] items-center justify-center rounded-[4px] bg-[var(--mock-cta)] text-[color:var(--mock-window)] ${MOCK_PRIMARY} [[data-theme=dark]_&]:bg-[#f4f4f5] [[data-theme=dark]_&]:text-[#111113]`}
      >
        Email me a sign-in link
      </span>
    </div>
  );
}

function ToolCard({
  background,
  title,
  body,
  children,
}: {
  background: string;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-[460px] flex-col overflow-hidden rounded-3xl md:min-h-[540px] [[data-theme=dark]_&]:after:pointer-events-none [[data-theme=dark]_&]:after:absolute [[data-theme=dark]_&]:after:inset-0 [[data-theme=dark]_&]:after:rounded-3xl [[data-theme=dark]_&]:after:ring-1 [[data-theme=dark]_&]:after:ring-inset [[data-theme=dark]_&]:after:ring-white/12 [[data-theme=dark]_&]:after:content-['']">
      <div className="absolute inset-0" style={{ background }} />
      {/* The picture, in the card's upper part. */}
      <div className="relative flex flex-1 items-center justify-center px-6 pt-8 md:px-10">
        {children}
      </div>
      {/* Title and copy at the foot, over a soft shade so white type holds on
          any part of the ground. */}
      <div className="relative bg-gradient-to-t from-black/45 to-transparent px-6 pb-8 pt-10 md:px-8 md:pb-10">
        <h3 className="type-h4 text-white">{title}</h3>
        <p className="type-body mt-2 max-w-[40ch] text-white/75">{body}</p>
      </div>
    </div>
  );
}

export function ConsultingToolsCards({
  beforeBackground,
  afterBackground,
}: {
  beforeBackground: string;
  afterBackground: string;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-6">
      <ToolCard
        background={beforeBackground}
        title="Without Assembly: five logins"
        body="Clients need a separate password for Drive, Slack, Notion, Loom, and billing. Most give up and email you instead."
      >
        <LoginPile />
      </ToolCard>
      <ToolCard
        background={afterBackground}
        title="With Assembly: one sign-in"
        body="Files, messages, onboarding, and invoices in one place, under your name."
      >
        <OneSignIn />
      </ToolCard>
    </div>
  );
}
