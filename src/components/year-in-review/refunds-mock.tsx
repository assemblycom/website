import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { cn } from "@/lib/utils";

// 4:5, the shape of a month's launch card, drawn small so its type reads at
// the card's own size.
const CANVAS_W = 320;
const CANVAS_H = 400;

const MUTED = "text-[color:var(--mock-nav-rest)]";

/**
 * The Refunds picture: a paid invoice in the Payments app with the refund
 * one click away.
 */
export function RefundsMock() {
  return (
    <MockCanvas width={CANVAS_W} height={CANVAS_H}>
      <div className="absolute left-1/2 top-1/2 w-[248px] -translate-x-1/2 -translate-y-1/2 rounded-[14px] bg-[var(--mock-raise)] p-4 text-[color:var(--mock-ink)]">
        <div className="flex items-center justify-between text-[12px] leading-none">
          <span className={MUTED}>Invoice 1042</span>
          <span className="rounded-[5px] bg-[var(--mock-positive-bg)] px-1.5 py-1 text-[color:var(--mock-positive-fg)]">
            Paid
          </span>
        </div>
        <p className="mt-4 text-[26px] leading-none">$2,400.00</p>
        <p className={cn("mt-2 text-[13px] leading-none", MUTED)}>
          Aspen Ridge, Dec 2
        </p>
        <div className="mt-5 flex items-center justify-center rounded-[9px] bg-[var(--mock-ink)] py-2.5 text-[14px] leading-none text-[color:var(--mock-window)]">
          Refund payment
        </div>
      </div>
    </MockCanvas>
  );
}
