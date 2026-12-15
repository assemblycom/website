import {
  BrandedPortalVisual,
  type PortalApp,
} from "@/components/ai-app-builder/branded-portal-visual";
import {
  IconCard,
  IconChat,
  IconClipboard,
  IconFieldstoneMark,
  IconFile,
  IconHome,
} from "@/components/home/mock-icons";
import {
  MOCK_BODY,
  MOCK_PRIMARY,
  MOCK_SECONDARY,
  MOCK_SECONDARY_STACKED,
  MOCK_TITLE,
} from "@/components/ui/mock-type";

// ─────────────────────────────────────────────────────────────────────────
// V1 — THE CONSULTING HERO SHOT. Fieldstone's branded client experience,
// seen by a new client, Kestrel Logistics, part-way through onboarding. The
// same product chrome the marketing-agency and accounting hero shots run
// (BrandedPortalVisual), with this practice's colour and its Onboarding app
// open.
//
// Onboarding, because it is the first thing a consultancy's client does in
// the portal and the moment "effortless" is easiest to see. Laid out like a
// hosted form: a tinted page, a header card with the brand bar, one question
// per card. Step 2 of 5, half answered, so it reads as someone mid-task.
//
// Static — no motion.
// ─────────────────────────────────────────────────────────────────────────

const LINE = "border-[var(--mock-line)]";
const INK = "text-[color:var(--mock-ink)]";
const SOFT = "text-[color:var(--mock-ink-soft)]";

/** The client's nav, with the practice's Onboarding app open. */
const CLIENT_NAV: PortalApp[] = [
  { icon: <IconHome />, label: "Home" },
  { icon: <IconClipboard />, label: "Onboarding" },
  { icon: <IconChat />, label: "Messages" },
  { icon: <IconFile />, label: "Files" },
  { icon: <IconCard />, label: "Invoices" },
];

/** The practice's colour, for the form's accents (the hero sidebar wears it too). */
// A CSS var, not the hex: the stone is near the dark panels' own value, so
// in dark the form's accents (brand bar, progress, picked radio, focus) take
// a lighter warm stone that still reads as Fieldstone's colour.
const STONE = "var(--fs-stone)";
const STEP = 2;
const STEP_COUNT = 5;

/**
 * One question, in its own white card on the tinted page, the way a hosted
 * form lays them out. `required` adds the asterisk.
 */
function Question({
  title,
  required = false,
  children,
}: {
  title: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-3 rounded-[8px] border bg-[var(--mock-window)] px-4 py-3.5 max-md:px-3 max-md:py-3 ${LINE}`}
    >
      <span className={`${INK} ${MOCK_PRIMARY}`}>
        {title}
        {required && <span className="ml-0.5 text-[#c0392b]">*</span>}
      </span>
      {children}
    </div>
  );
}

/** A short answer: an underline, not a box. Focused draws it in the brand colour. */
function ShortAnswer({ value, focused = false }: { value: string; focused?: boolean }) {
  return (
    <span
      className={`flex w-[70%] items-end pb-1.5 ${INK} ${MOCK_PRIMARY} ${
        focused ? "border-b-2" : `border-b ${LINE}`
      }`}
      style={focused ? { borderColor: STONE } : undefined}
    >
      {value}
      {focused && (
        <span className="ml-px inline-block h-[11px] w-px bg-[var(--mock-ink)]" />
      )}
    </span>
  );
}

/** A radio list. The picked option fills with the brand colour. */
function Choices({ options, picked }: { options: string[]; picked: number }) {
  return (
    <span className="flex flex-col gap-2.5">
      {options.map((option, i) => (
        <span key={option} className={`flex items-center gap-2.5 ${INK} ${MOCK_PRIMARY}`}>
          <span
            className={`flex size-[14px] shrink-0 items-center justify-center rounded-full border-[1.5px] ${
              i === picked ? "" : "border-[var(--mock-ink-soft)]"
            }`}
            style={i === picked ? { borderColor: STONE } : undefined}
          >
            {i === picked && (
              <span
                className="size-[6px] rounded-full"
                style={{ backgroundColor: STONE }}
              />
            )}
          </span>
          {option}
        </span>
      ))}
    </span>
  );
}

function OnboardingScreen() {
  return (
    // Full bleed: cancels the pane's own padding so the tint fills it.
    <div className="-mx-5 -my-4 h-[calc(100%+2rem)] overflow-hidden [--fs-stone:#3D3530] [[data-theme=dark]_&]:[--fs-stone:#b5a191] bg-[#F1EEEA] px-5 pt-5 max-md:m-0 max-md:h-full max-md:!bg-transparent max-md:p-0 [[data-theme=dark]_&]:bg-[var(--mock-well)]">
      <div className="mx-auto flex max-w-[460px] flex-col gap-2.5">
        {/* The form's header card, with the brand bar across its top. */}
        <div
          className={`overflow-hidden rounded-[8px] border bg-[var(--mock-window)] ${LINE}`}
        >
          <span className="block h-[6px]" style={{ backgroundColor: STONE }} />
          <div className="flex flex-col gap-2 px-4 pb-3.5 pt-3 max-md:px-3">
            <span className={`${INK} ${MOCK_TITLE}`}>
              Welcome to Fieldstone
            </span>
            <span className={`${SOFT} ${MOCK_SECONDARY_STACKED}`}>
              Tell us a bit about your business so we can plan your first
              project.
            </span>
            <div className={`mt-1 flex items-center gap-2.5 border-t pt-2.5 ${LINE}`}>
              <span className="h-[4px] flex-1 overflow-hidden rounded-full bg-[var(--mock-well-2)]">
                <span
                  className="block h-full rounded-full"
                  style={{
                    width: `${(STEP / STEP_COUNT) * 100}%`,
                    backgroundColor: STONE,
                  }}
                />
              </span>
              <span className={`shrink-0 ${SOFT} ${MOCK_SECONDARY}`}>
                Step {STEP} of {STEP_COUNT}
              </span>
            </div>
          </div>
        </div>

        <Question title="Your name" required>
          <ShortAnswer value="Dana Whitfield" />
        </Question>

        <Question title="What should we focus on first?" required>
          <Choices
            options={[
              "Cutting costs",
              "Speeding up delivery",
              "Planning for growth",
            ]}
            picked={0}
          />
        </Question>

        <Question title="Email for updates" required>
          <ShortAnswer value="dana@kestrellogistics.com" focused />
        </Question>
      </div>
    </div>
  );
}

export function ConsultingHeroVisual() {
  return (
    <BrandedPortalVisual
      brand="Fieldstone"
      brandMark={<IconFieldstoneMark className="w-[11px]" />}
      // A warm stone, for a practice called Fieldstone, and clear of the teal
      // the Build card's portal already wears further down the page.
      brandColor="#3D3530"
      stock={CLIENT_NAV}
      apps={[]}
      activeLabel="Onboarding"
      title={<span className={MOCK_BODY}>Onboarding</span>}
      navOnPhone={false}
      appsBreak={false}
    >
      <OnboardingScreen />
    </BrandedPortalVisual>
  );
}
