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
const SOFT = "text-[color:var(--mock-ink-soft)]";

type Tool = { name: string; host: string; icon: React.ReactNode };

// The tools' own marks, so the pile reads as the real sign-ins a client
// juggles. Slack and QuickBooks use the files already in /images/logos; the
// other three are drawn here.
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

function NotionLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-[16px]" fill="currentColor" aria-hidden>
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" />
    </svg>
  );
}

function LoomLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-[16px]" fill="#625DF5" aria-hidden>
      <path d="M24 10.665h-7.018l6.078-3.509-1.335-2.312-6.078 3.509 3.508-6.077L16.843.94l-3.508 6.077V0h-2.67v7.018L7.156.94 4.844 2.275l3.509 6.077-6.078-3.508L.94 7.156l6.078 3.509H0v2.67h7.017L.94 16.844l1.335 2.313 6.077-3.508-3.509 6.077 2.312 1.335 3.509-6.078V24h2.67v-7.017l3.508 6.077 2.312-1.335-3.509-6.078 6.078 3.509 1.335-2.313-6.077-3.508h7.017v-2.67H24zm-12 4.966a3.645 3.645 0 1 1 0-7.29 3.645 3.645 0 0 1 0 7.29z" />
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
  { name: "Notion", host: "notion.so", icon: <NotionLogo /> },
  { name: "Loom", host: "loom.com", icon: <LoomLogo /> },
  { name: "QuickBooks", host: "quickbooks.intuit.com", icon: <FileLogo src="/images/logos/quickbooks.png" /> },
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
    <div aria-hidden className="relative mx-auto w-full max-w-[320px] select-none font-ui">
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

const LINE = "border-[var(--mock-line)]";

/** The answer: one sign-in screen, under the practice's own name. */
function OneSignIn() {
  return (
    <div
      aria-hidden
      className="mx-auto flex w-full max-w-[300px] select-none flex-col font-ui gap-3.5 rounded-[8px] bg-[var(--mock-window)] px-6 py-7 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)]"
    >
      <span className="flex flex-col items-center gap-1.5 pb-1">
        <span className={`text-center text-[17px] leading-[1.25] ${INK}`}>
          Sign in to Fieldstone
        </span>
        <span className={`${SOFT} ${MOCK_SECONDARY}`}>portal.fieldstoneadvisory.com</span>
      </span>

      <span
        className={`flex h-[32px] items-center justify-center gap-2 rounded-[4px] border ${LINE} ${INK} ${MOCK_PRIMARY}`}
      >
        <GoogleIcon className="size-[12px]" />
        Continue with Google
      </span>

      <span className={`flex items-center gap-2 ${SOFT} ${MOCK_MICRO}`}>
        <span className="h-px flex-1 bg-[var(--mock-line)]" />
        or
        <span className="h-px flex-1 bg-[var(--mock-line)]" />
      </span>

      <span className="flex flex-col gap-1.5">
        <span className={`${INK} ${MOCK_SECONDARY}`}>Email</span>
        <span
          className={`flex h-[32px] items-center rounded-[4px] border px-2.5 ${LINE} ${INK} ${MOCK_PRIMARY}`}
        >
          dana@kestrellogistics.com
          <span className="ml-px inline-block h-[11px] w-px animate-caret bg-[var(--mock-ink)] motion-reduce:animate-none" />
        </span>
      </span>

      <span
        className={`flex h-[32px] items-center justify-center rounded-[4px] bg-[var(--mock-cta)] text-[color:var(--mock-window)] ${MOCK_PRIMARY}`}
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
    <div className="relative flex min-h-[460px] flex-col overflow-hidden rounded-3xl md:min-h-[540px]">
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
