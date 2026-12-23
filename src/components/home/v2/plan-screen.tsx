"use client";

import { IconPlus } from "@/components/home/mock-icons";
import { IconCheckCircleOutline } from "@/components/ai-app-builder/builder-hero-visual";
import { TRACKER_PLAN_DOC } from "@/components/client-portal/portal-build-cards";
import { MOCK_BODY, MOCK_PRIMARY, MOCK_TITLE } from "@/components/ui/mock-type";

const LINE = "border-[var(--mock-line)]";
const INK = "text-[color:var(--mock-ink)]";
const SOFT = "text-[color:var(--mock-ink-soft)]";
/** The thread's measure, centred in the window as the product centres it. */
const COLUMN = "mx-auto w-full max-w-[520px]";
/**
 * The window's frame. In dark it takes the lit edge (.mock-edge, dark-only) on
 * the steps' ramp (.mock-edge-strong), the same one the platform section's
 * screens use.
 */
const WINDOW = `mock-edge mock-edge-strong flex size-full flex-col overflow-hidden rounded-t-[14px] border border-b-0 ${LINE} bg-[var(--mock-window)] px-8 pb-5 pt-5 ${INK}`;

/**
 * The Plan step on a wide screen: the builder's own plan view, filling the
 * panel. The thread (your request, the builder's reply, the requirements
 * card) runs down a centred column and the composer sits at its foot with the
 * Requirements bar and Approve on top, as the product draws it.
 *
 * NO SIDEBAR. Where the app lives is the Publish step's subject; this step is
 * only what the plan says and whether you accept it.
 *
 * The request is the Describe step's sentence verbatim, so the steps read as
 * one session rather than separate screenshots.
 */
export function PlanScreen() {
  const doc = TRACKER_PLAN_DOC;
  return (
    <div className={WINDOW}>
      {/* The thread. The plan card has no foot: it runs down behind the
          composer and its text fades out just above the tray, as the product
          scrolls it. */}
      <div className={`${COLUMN} flex min-h-0 flex-1 flex-col gap-3.5`}>
        <p
          className={`ml-auto w-fit max-w-[75%] shrink-0 rounded-[4px] bg-[var(--mock-well-2)] px-3.5 py-2.5 [[data-theme=dark]_&]:bg-[var(--mock-raise)] ${MOCK_BODY}`}
        >
          Add a project tracker each client sees for their own projects.
        </p>
        <p className={`max-w-[90%] shrink-0 ${MOCK_BODY}`}>
          Got it. Here is the plan to review.
        </p>
        {/* No foot: the card's frame runs down UNDER the tray, crisp to the
            end, and only its TEXT fades. The mask used to sit on the card
            itself, so its side borders dissolved before reaching the tray. */}
        <div
          className={`relative min-h-0 flex-1 overflow-hidden rounded-t-[6px] border border-b-0 ${LINE}`}
        >
          <div className="h-full px-4 pt-3.5 [mask-image:linear-gradient(to_bottom,#000_calc(100%-56px),transparent)]">
            <p className={MOCK_TITLE}>Overview</p>
            <p className={`mt-1 ${SOFT} ${MOCK_BODY}`}>{doc.overview}</p>
            <p className={`mt-4 ${MOCK_TITLE}`}>Core flows</p>
            <ul className={`mt-1 space-y-2 ${SOFT} ${MOCK_BODY}`}>
              {doc.flows.map((flow) => (
                <li key={flow} className="flex gap-2.5">
                  <span aria-hidden>•</span>
                  <span>{flow}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* The composer as the product draws it: a gray tray with rounded top
          corners holding the Requirements row, and the white text box as its
          own bordered box tucked into the tray's foot. 6px on the tray and box, 4px on the buttons. */}
      <div
        // -mt-2 and above: the tray sits over the plan card's open foot, so
        // the card reads as going on beneath it.
        className={`${COLUMN} relative z-10 -mt-2 shrink-0 rounded-[6px] bg-[var(--mock-well-2)] [[data-theme=dark]_&]:bg-[var(--mock-raise)]`}
      >
        <div className="flex items-center justify-between py-1.5 pl-4 pr-1.5">
          <span className={`flex items-center gap-2 ${MOCK_BODY}`}>
            <IconCheckCircleOutline className="size-3.5" />
            Requirements
          </span>
          <span
            // Dark lifts it off the #262626 tray rather than sinking it to
            // the window's near-black; #303030 / #383838 are the builder's own
            // raised cell and composer hover.
            className={`flex cursor-pointer items-center rounded-[4px] border ${LINE} bg-[var(--mock-window)] px-2.5 py-1 transition-colors hover:bg-[var(--mock-well)] [[data-theme=dark]_&]:bg-[#303030] [[data-theme=dark]_&]:hover:bg-[#383838] ${MOCK_BODY}`}
          >
            Approve
          </span>
        </div>
        <div
          className={`rounded-[6px] border ${LINE} bg-[var(--mock-window)] pb-2 pl-4 pr-2 pt-3`}
        >
          <p className={`${SOFT} ${MOCK_BODY}`}>Type to revise plan</p>
          <div className="mt-4 flex items-center justify-between">
            <IconPlus className={`-ml-0.5 size-[14px] ${SOFT}`} />
            <span className="flex items-center gap-3">
              <span className={`${SOFT} ${MOCK_PRIMARY}`}>Auto</span>
              {/* The arrow is the type's own glyph (PP Mori), not an icon. */}
              <span className="flex size-6 items-center justify-center rounded-[4px] bg-[var(--mock-ink)] text-[11px] leading-none text-[color:var(--mock-window)] [[data-theme=dark]_&]:bg-[var(--mock-well-3)] [[data-theme=dark]_&]:text-[color:var(--mock-ink)]">
                ↑
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * The Iterate step on a wide screen: the same builder window as the Plan
 * step, now carrying the change request and the builder's answer, with the
 * empty composer at its foot. Phones drop the composer and the window hugs
 * the exchange.
 */
/** A phone-only chat bubble: white with a hairline, on the panel's grey. */
const BUBBLE =
  "max-sm:rounded-[12px] max-sm:border max-sm:border-[var(--mock-line)] max-sm:bg-[var(--mock-window)] max-sm:shadow-[0_1px_2px_rgba(16,24,40,0.04)]";

export function IterateScreen() {
  return (
    <div
      // ON A PHONE, NO WINDOW: just the two messages on the panel's grey,
      // each its own white bubble with a hairline so neither melts into it.
      className={`${WINDOW} max-sm:h-auto max-sm:rounded-none max-sm:border-0 max-sm:bg-transparent max-sm:p-0`}
    >
      {/* The thread from the top of the window, opening on the previous turn
          (the publish), so the window has no empty band above it. */}
      <div
        className={`${COLUMN} flex min-h-0 flex-1 flex-col justify-start gap-3.5 overflow-hidden pb-4 pt-3 max-sm:gap-2.5 max-sm:p-0`}
      >
        {/* Off on phones: the short window there has room for the
            request and its answer, not the turn before them. */}
        <p className={`max-w-[90%] shrink-0 max-sm:hidden ${MOCK_BODY}`}>
          Published. Your project tracker is live in the client experience.
        </p>
        <p
          className={`ml-auto w-fit max-w-[75%] shrink-0 rounded-[4px] bg-[var(--mock-well-2)] px-3.5 py-2.5 [[data-theme=dark]_&]:bg-[var(--mock-raise)] ${BUBBLE} ${MOCK_BODY}`}
        >
          {/* The short request on a phone, where the long one ran to three
              lines and pushed the status line under the composer. */}
          <span className="sm:hidden">
            Add due dates and sort by the soonest.
          </span>
          <span className="max-sm:hidden">
            Add a due date to every project, and sort the list so the ones due
            soonest are at the top.
          </span>
        </p>
        {/* The answer and its status as ONE bubble on a phone; from sm the
            wrapper dissolves (contents) and they sit in the thread as before. */}
        <div
          className={`flex w-fit max-w-[85%] shrink-0 flex-col gap-2 px-3.5 py-2.5 sm:contents ${BUBBLE}`}
        >
          <p className={`max-w-[90%] shrink-0 max-sm:max-w-none ${MOCK_BODY}`}>
            Got it. Adding due dates and sorting by the soonest.
          </p>
          {/* Off on phones: there the exchange is the two messages alone. */}
          <p
            className={`flex shrink-0 items-center gap-2 max-sm:hidden ${SOFT} ${MOCK_BODY}`}
          >
            <span
              aria-hidden
              className="size-[13px] shrink-0 rounded-full border-2 border-[var(--mock-line)] border-t-[color:var(--mock-ink-soft)] motion-safe:animate-spin"
            />
            Applying your change now.
          </p>
        </div>
      </div>
      <div
        className={`${COLUMN} shrink-0 rounded-[6px] border ${LINE} bg-[var(--mock-well)] px-3 pb-2 pt-2.5 max-sm:hidden`}
      >
        {/* The caret sits at the field's start, before the placeholder, as
            in a focused empty input. Hard on/off blink, the site's own. */}
        <p className={`flex items-center ${SOFT} ${MOCK_BODY}`}>
          <span
            aria-hidden
            className="-ml-px mr-px inline-block h-[1.1em] w-px bg-[var(--mock-ink)] motion-safe:[animation:caret_1.06s_step-end_infinite]"
          />
          Ask for a change
        </p>
        <div className="mt-3 flex items-center justify-between">
          <IconPlus className={`size-[14px] ${SOFT}`} />
          <span className="flex items-center gap-2.5">
            <span className={`${SOFT} ${MOCK_PRIMARY}`}>Auto</span>
            <span className="flex size-6 items-center justify-center rounded-[4px] bg-[var(--mock-ink)] text-[11px] leading-none text-[color:var(--mock-window)] [[data-theme=dark]_&]:bg-[var(--mock-well-3)] [[data-theme=dark]_&]:text-[color:var(--mock-ink)]">
              ↑
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
