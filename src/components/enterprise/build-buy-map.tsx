import { BrandedPortalVisual } from "@/components/ai-app-builder/branded-portal-visual";
import {
  CARD_TINT,
  FIRM_ACCENT,
  FIRM_LOGO,
  PORTAL_BRAND,
  WINDOW_LIFT,
} from "@/components/enterprise/parts";
import {
  IconCard,
  IconChat,
  IconTrackerList,
  IconClipboard,
  IconFile,
  IconHome,
  IconUsers,
} from "@/components/home/mock-icons";
import {
  MOCK_MICRO,
  MOCK_PRIMARY,
  MOCK_SECONDARY,
  MOCK_TITLE,
} from "@/components/ui/mock-type";

// ─────────────────────────────────────────────────────────────────────────
// BUILD VS. BUY, drawn the way /client-portal draws its argument: a real
// portal screen on the grey tray, running off the tray's foot, rather than a
// boxed diagram with labels about the boxes.
//
// The section's two halves are both in the one screen. The portal's stock
// rows are what "comes ready"; the three apps under them are what the
// solutions architect built for this business, with one of them open. The legend cards under the tray
// name the same three things in words.
// ─────────────────────────────────────────────────────────────────────────

const LINE = "border-[var(--mock-line)]";
const INK = "text-[color:var(--mock-ink)]";
const INK_SOFT = "text-[color:var(--mock-ink-soft)]";

/** What every portal has on day one. */
const READY = [
  { icon: <IconHome />, label: "Home" },
  { icon: <IconChat />, label: "Messages" },
  { icon: <IconFile />, label: "Files" },
  { icon: <IconCard />, label: "Billing" },
];

/** What the architect built for this business. The last one is open. */
const BUILT = [
  { icon: <IconTrackerList />, label: "Client onboarding" },
  { icon: <IconUsers />, label: "Partner review" },
  { icon: <IconClipboard />, label: "Patient intake" },
];

const FIELDS = [
  { label: "Insurance provider", value: "Blue Shield PPO" },
  { label: "Member ID", value: "XWB 4471 0923" },
];

/** A compass, no face — the architect's mark. */
export function Compass({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" />
    </svg>
  );
}

/** The intake's three steps; the second is open. */
const STEPS = ["Personal", "Insurance", "Review"];
const CURRENT_STEP = 1;

/** The open custom app: step two of a short intake, laid out like the hero's tracker. */
function PatientIntake() {
  return (
    <div className="mx-auto flex w-full max-w-[520px] flex-col gap-4 pt-1">
      {/* On a phone the step count joins the title's line and the bar drops
          its labels, as the hero's tracker does, so the form starts sooner. */}
      <div className="flex items-baseline justify-between gap-3 md:block">
        <span className={`block ${MOCK_TITLE} ${INK}`}>Insurance details</span>
        <span
          className={`block shrink-0 md:mt-1.5 ${MOCK_SECONDARY} ${INK_SOFT}`}
        >
          Step {CURRENT_STEP + 1} of {STEPS.length}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 max-md:-mt-1.5">
        {STEPS.map((step, i) => (
          <div key={step}>
            <div
              className={`h-[3px] rounded-full ${
                i <= CURRENT_STEP ? FIRM_ACCENT : "bg-[var(--mock-well-3)]"
              }`}
            />
            <span
              className={`mt-2 block truncate max-md:hidden ${MOCK_MICRO} ${
                i === CURRENT_STEP ? INK : INK_SOFT
              }`}
            >
              {step}
            </span>
          </div>
        ))}
      </div>

      <div
        className={`flex flex-col gap-3.5 rounded-lg border p-4 md:mt-2 ${CARD_TINT} ${LINE}`}
      >
        {FIELDS.map((field) => (
          <div key={field.label}>
            <p className={`${MOCK_MICRO} ${INK_SOFT}`}>{field.label}</p>
            <div
              className={`mt-1.5 rounded-md border bg-[var(--mock-window)] px-3 py-2 ${MOCK_SECONDARY} ${INK} ${LINE}`}
            >
              {field.value}
            </div>
          </div>
        ))}
        <div>
          <p className={`${MOCK_MICRO} ${INK_SOFT}`}>Photo ID</p>
          <div
            className={`mt-1.5 rounded-md border border-dashed px-3 py-2 ${MOCK_SECONDARY} ${INK_SOFT} ${LINE}`}
          >
            Upload a file
          </div>
        </div>
      </div>
    </div>
  );
}

export function BuildBuyMap() {
  return (
    // The window runs past the tray's foot, the solutions heroes' crop. The
    // frame leaves room at the sides and top for the window's shadow.
    <div className="relative -mx-4 h-[200px] overflow-hidden font-ui md:mx-auto md:h-[420px] md:max-w-[1088px]">
      <div
        // Inset further on a phone, so the window sits in the tray rather than
        // filling it. No outer border: the white window reads on the grey tray.
        className={`absolute inset-x-9 top-4 h-[320px] md:inset-x-6 md:h-[480px] [&_.mock-edge]:border-0 ${WINDOW_LIFT}`}
      >
        <BrandedPortalVisual
          brand="Cedarline"
          brandMark={FIRM_LOGO}
          brandColor={PORTAL_BRAND}
          compact
          stock={READY}
          apps={BUILT}
          // One even list, like the hero's portal: the extra break above the
          // built apps read as stray spacing rather than as a second group.
          appsBreak={false}
          navOnPhone={false}
          title={<span className={MOCK_PRIMARY}>Patient intake</span>}
          headerAction={
            <span
              className={`flex h-[24px] items-center whitespace-nowrap rounded-[4px] bg-[var(--mock-cta)] px-2.5 text-[color:var(--mock-window)] ${MOCK_SECONDARY}`}
            >
              Continue
            </span>
          }
        >
          <PatientIntake />
        </BrandedPortalVisual>
      </div>
      {/* A soft blur where the window runs off the tray, so the crop eases out instead of cutting. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[var(--surface)]/60 backdrop-blur-[3px] [mask-image:linear-gradient(to_bottom,transparent,black)] md:h-24"
      />
    </div>
  );
}
