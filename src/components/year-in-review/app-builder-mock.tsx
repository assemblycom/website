import { IconCheck } from "@/components/home/mock-icons";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { cn } from "@/lib/utils";

// 5:4, the shape of a month's figure in the article column.
const CANVAS_W = 640;
const CANVAS_H = 512;

const MUTED = "text-[color:var(--mock-nav-rest)]";

const PROMPT =
  "Build an onboarding flow with a welcome form and a document checklist";

// What the builder reports as it goes; the last step is still running.
const STEPS = [
  { label: "Added the welcome form", done: true },
  { label: "Added the document checklist", done: true },
  { label: "Connected your contacts and permissions", done: true },
  { label: "Applying your branding", done: false },
];

/**
 * The App builder picture: a request in the builder's chat and the steps it
 * works through, ending with the app already wired into the client portal.
 */
export function AppBuilderMock() {
  return (
    <MockCanvas width={CANVAS_W} height={CANVAS_H}>
      <div className="absolute left-1/2 top-1/2 w-[480px] -translate-x-1/2 -translate-y-1/2 text-[color:var(--mock-ink)]">
        <div className="ml-auto w-fit max-w-[380px] rounded-[18px] bg-[var(--mock-raise)] px-5 py-4 text-[17px] leading-[1.45]">
          {PROMPT}
        </div>

        <div className="mt-6 rounded-[18px] bg-[var(--mock-window)] p-3">
          {STEPS.map((step) => (
            <div
              key={step.label}
              className="flex items-center gap-3.5 px-3 py-3.5 text-[16px] leading-none"
            >
              {step.done ? (
                <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[var(--mock-positive-fg)] text-white dark-ui:text-[#0a0a0a]">
                  <IconCheck className="size-[13px]" />
                </span>
              ) : (
                // Still running, so its ring turns like a loader; it holds
                // still for readers who turn motion off.
                <span className="size-[22px] shrink-0 animate-spin rounded-full border-[1.5px] border-[var(--mock-line)] border-t-[var(--mock-ink)] [animation-duration:900ms] motion-reduce:animate-none" />
              )}
              <span className={cn(!step.done && MUTED)}>{step.label}</span>
            </div>
          ))}
        </div>
      </div>
    </MockCanvas>
  );
}
