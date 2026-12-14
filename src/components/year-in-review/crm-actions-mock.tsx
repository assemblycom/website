import {
  IconClipboard,
  IconCreditCard,
  IconPenFilled,
} from "@/components/home/mock-icons";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { cn } from "@/lib/utils";

// 4:5, the shape of a month's launch card, drawn small so its type reads at
// the card's own size.
const CANVAS_W = 320;
const CANVAS_H = 400;

const MUTED = "text-[color:var(--mock-nav-rest)]";

const ACTIONS = [
  { icon: IconClipboard, label: "Send form" },
  { icon: IconPenFilled, label: "Send contract" },
  { icon: IconCreditCard, label: "Send invoice" },
];

/**
 * The Actions from the CRM picture: just the action menu from a client's
 * page, so a form, contract or invoice goes out without leaving it.
 */
export function CrmActionsMock() {
  return (
    <MockCanvas width={CANVAS_W} height={CANVAS_H}>
      <div className="absolute left-1/2 top-1/2 w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-[14px] bg-[var(--mock-raise)] p-1.5 text-[color:var(--mock-ink)]">
        {ACTIONS.map(({ icon: Icon, label }, i) => (
          <div
            key={label}
            className={cn(
              "flex items-center gap-3 rounded-[9px] px-3 py-3 text-[15px] leading-none",
              i === 1 && "bg-[var(--mock-well)]",
            )}
          >
            <Icon className={cn("size-[15px]", MUTED)} />
            {label}
          </div>
        ))}
      </div>
    </MockCanvas>
  );
}
