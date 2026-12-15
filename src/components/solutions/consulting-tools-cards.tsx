import {
  IconCard,
  IconChat,
  IconClipboard,
  IconDocuments,
  IconFolder,
  IconHome,
  IconMic,
} from "@/components/home/mock-icons";
import { MOCK_PRIMARY, MOCK_SECONDARY } from "@/components/ui/mock-type";

// "Stop running clients across five tools", as two cards with the picture up
// top and a short title and line of copy at the foot of each, inside the card.
// The left card is the problem (a pile of sign-ins), the right the answer (one
// sign-in with everything behind it).

const INK = "text-[color:var(--mock-ink)]";
const SOFT = "text-[color:var(--mock-ink-soft)]";

type Tool = { name: string; host: string; icon: React.ReactNode };

const TOOLS: Tool[] = [
  { name: "Google Drive", host: "drive.google.com", icon: <IconFolder className="size-[14px]" /> },
  { name: "Slack", host: "app.slack.com", icon: <IconChat className="size-[14px]" /> },
  { name: "Notion", host: "notion.so", icon: <IconDocuments className="size-[14px]" /> },
  { name: "Loom", host: "loom.com", icon: <IconMic className="size-[14px]" /> },
  { name: "QuickBooks", host: "quickbooks.intuit.com", icon: <IconCard className="size-[14px]" /> },
];

function Prompt({ tool }: { tool: Tool }) {
  return (
    <div
      className={`flex items-center gap-2.5 rounded-[8px] bg-[var(--mock-window)] p-2 pr-2.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)]`}
    >
      <span
        className={`flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-[var(--mock-well-2)] ${INK}`}
      >
        {tool.icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className={`truncate ${INK} ${MOCK_PRIMARY}`}>Sign in to {tool.name}</span>
        <span className={`truncate ${SOFT} ${MOCK_SECONDARY}`}>{tool.host}</span>
      </span>
      <span
        className={`shrink-0 rounded-[4px] border border-[var(--mock-line)] bg-[var(--mock-well-2)] px-2 py-[5px] ${INK} ${MOCK_SECONDARY}`}
      >
        Sign in
      </span>
    </div>
  );
}

/** The problem: five sign-ins, each a step further back in the pile. */
function LoginPile() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[320px] select-none">
      {/* Each one a step fainter, so the stack reads as a queue you would have
          to get through rather than a tidy list. The last two hide on a phone,
          where five would fill the card. */}
      {TOOLS.map((tool, i) => (
        <div
          key={tool.name}
          className={`${i > 0 ? "mt-2" : ""} ${i > 2 ? "max-md:hidden" : ""}`}
          style={{ opacity: 1 - i * 0.14 }}
        >
          <Prompt tool={tool} />
        </div>
      ))}
    </div>
  );
}

const INSIDE = [
  { label: "Files", icon: <IconFolder className="size-[13px]" /> },
  { label: "Messages", icon: <IconChat className="size-[13px]" /> },
  { label: "Onboarding", icon: <IconClipboard className="size-[13px]" /> },
  { label: "Invoices", icon: <IconCard className="size-[13px]" /> },
];

/** The answer: one sign-in, and what is behind it. */
function OneSignIn() {
  return (
    <div
      aria-hidden
      className="mx-auto w-full max-w-[320px] select-none overflow-hidden rounded-[8px] bg-[var(--mock-window)] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center gap-2.5 border-b border-[var(--mock-line)] p-2 pr-2.5">
        <span
          className={`flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-[var(--mock-well-2)] ${INK}`}
        >
          <IconHome className="size-[14px]" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className={`truncate ${INK} ${MOCK_PRIMARY}`}>Sign in to Fieldstone</span>
          <span className={`truncate ${SOFT} ${MOCK_SECONDARY}`}>portal.fieldstoneadvisory.com</span>
        </span>
        <span
          className={`shrink-0 rounded-[4px] bg-[var(--mock-cta)] px-2 py-[5px] text-[color:var(--mock-window)] ${MOCK_SECONDARY}`}
        >
          Sign in
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5 p-2">
        {INSIDE.map((app) => (
          <span
            key={app.label}
            className={`flex items-center gap-2 rounded-[4px] bg-[var(--mock-well)] px-2 py-2 ${INK} ${MOCK_SECONDARY}`}
          >
            <span className={SOFT}>{app.icon}</span>
            {app.label}
          </span>
        ))}
      </div>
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
    <div className="relative flex h-[460px] flex-col overflow-hidden rounded-3xl md:h-[540px]">
      <div className="absolute inset-0" style={{ background }} />
      {/* The picture, in the card's upper part. */}
      <div className="relative flex flex-1 items-center justify-center px-6 pt-8 md:px-10">
        {children}
      </div>
      {/* Title and copy at the foot, over a soft shade so white type holds on
          any part of the ground. */}
      <div className="relative bg-gradient-to-t from-black/45 to-transparent px-6 pb-6 pt-10 md:px-8 md:pb-8">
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
        title="Five logins per client"
        body="Drive, Slack, Notion, Loom, and billing each want a password, so clients give up and email you."
      >
        <LoginPile />
      </ToolCard>
      <ToolCard
        background={afterBackground}
        title="One sign-in for everything"
        body="Files, messages, onboarding, and invoices in one place, under your name."
      >
        <OneSignIn />
      </ToolCard>
    </div>
  );
}
