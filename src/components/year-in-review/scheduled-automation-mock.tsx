import { IconClock, IconEnvelope } from "@/components/home/mock-icons";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { cn } from "@/lib/utils";

// 4:5, the shape of a month's launch card, drawn small so its type reads at
// the card's own size.
const CANVAS_W = 320;
const CANVAS_H = 400;

const MUTED = "text-[color:var(--mock-nav-rest)]";

const STEPS = [
  { icon: IconClock, text: "Every Monday, 9:00 AM" },
  { icon: IconEnvelope, text: "Send clients a task reminder" },
];

/**
 * The Scheduled automations picture: an automation that starts on a schedule
 * instead of an event, and the step it runs each time.
 */
export function ScheduledAutomationMock() {
  return (
    <MockCanvas width={CANVAS_W} height={CANVAS_H}>
      <div className="absolute left-1/2 top-1/2 w-[268px] -translate-x-1/2 -translate-y-1/2 rounded-[14px] bg-[var(--mock-raise)] p-1.5 text-[color:var(--mock-ink)]">
        {STEPS.map(({ icon: Icon, text }, i) => (
          <div key={text}>
            {i > 0 ? (
              <div className="ml-[19px] h-3 w-px bg-[var(--mock-line)]" />
            ) : null}
            <div
              className={cn(
                "flex items-center gap-3 rounded-[9px] px-3 py-3 text-[15px] leading-none",
                i === 0 && "bg-[var(--mock-well)]",
              )}
            >
              <Icon className={cn("size-[15px] shrink-0", MUTED)} />
              {text}
            </div>
          </div>
        ))}
      </div>
    </MockCanvas>
  );
}
