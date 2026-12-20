import { BrandedPortalVisual } from "@/components/ai-app-builder/branded-portal-visual";
import { WINDOW_LIFT } from "@/components/enterprise/parts";
import {
  IconCard,
  IconChat,
  IconChecks,
  IconClipboard,
  IconFile,
  IconHome,
  IconHouse,
} from "@/components/home/mock-icons";
import {
  MOCK_BODY,
  MOCK_PRIMARY,
  MOCK_SECONDARY,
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
  { icon: <IconChecks />, label: "Client onboarding" },
  { icon: <IconHouse />, label: "Partner review" },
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

/** The open custom app: a short intake form, centred in its pane. */
function PatientIntake() {
  return (
    <div className="mx-auto flex w-full max-w-[520px] flex-col gap-3.5 pt-2">
      {FIELDS.map((field) => (
        <div key={field.label}>
          <p className={`${MOCK_SECONDARY} ${INK_SOFT}`}>{field.label}</p>
          <div
            className={`mt-1.5 rounded-md border px-3 py-2 ${MOCK_PRIMARY} ${INK} ${LINE}`}
          >
            {field.value}
          </div>
        </div>
      ))}
      <div>
        <p className={`${MOCK_SECONDARY} ${INK_SOFT}`}>Photo ID</p>
        <div
          className={`mt-1.5 rounded-md border border-dashed px-3 py-2 ${MOCK_PRIMARY} ${INK_SOFT} ${LINE}`}
        >
          Upload
        </div>
      </div>
    </div>
  );
}

export function BuildBuyMap() {
  return (
    // The window runs past the tray's foot, the solutions heroes' crop. The
    // frame leaves room at the sides and top for the window's shadow.
    <div className="relative -mx-4 h-[340px] overflow-hidden md:mx-auto md:h-[420px] md:max-w-[1088px]">
      <div
        className={`absolute inset-x-4 top-4 h-[400px] md:inset-x-6 md:h-[480px] ${WINDOW_LIFT}`}
      >
        <BrandedPortalVisual
          brand="Your brand"
          stock={READY}
          apps={BUILT}
          // One even list, like the hero's portal: the extra break above the
          // built apps read as stray spacing rather than as a second group.
          appsBreak={false}
          navOnPhone={false}
          title={<span className={MOCK_BODY}>Patient intake</span>}
          headerAction={
            <span className={`whitespace-nowrap ${MOCK_SECONDARY} ${INK_SOFT}`}>
              Step 2 of 3
            </span>
          }
        >
          <PatientIntake />
        </BrandedPortalVisual>
      </div>
    </div>
  );
}
