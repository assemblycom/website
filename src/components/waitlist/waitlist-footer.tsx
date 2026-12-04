"use client";

import { type MouseEvent, type ReactNode, useRef, useState } from "react";
import { Accordion } from "@/components/home/faq";
import { SOCIAL_LINKS } from "@/lib/constants";
import { Sheet } from "./waitlist-sheet";
import { WAITLIST_FAQ } from "./waitlist-copy";

/** The dim block the footer links and the sentence's badges share: solid
 *  mixes of the page colours, so the grid lines stop behind it. */
export const WAITLIST_TILE =
  "rounded-[4px] bg-[color-mix(in_srgb,var(--foreground)_8%,var(--background))] px-3 py-1.5 text-foreground";
/** From xl the sentence and the links each take four of the grid's twelve
 *  columns: a third of the content box (1600px wide at most, 40px padding). */
const FOUR_COLUMNS = "xl:w-[calc((min(100vw,1600px)-80px)/3)]";
const TILE = `${WAITLIST_TILE} cursor-pointer transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_14%,var(--background))]`;

/**
 * The footer: the sentence (`lead`), the demo phone below xl (`phone`) and the
 * links, each on a dim block in the site's mono eyebrow. From xl the sentence
 * and the links share the bottom row, under the centred phone the page places
 * itself. The FAQ opens a side sheet.
 */
export function WaitlistFooter({
  lead,
  phone,
}: {
  lead?: ReactNode;
  phone?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  // Both link layouts have an FAQ button; focus returns to the one used.
  const openFaq = (e: MouseEvent<HTMLButtonElement>) => {
    trigger.current = e.currentTarget;
    setOpen(true);
  };

  return (
    <footer className="relative z-10">
      {/* Below xl: the phone, the sentence, then the links. From xl the phone
          moves up under the action (see WaitlistPage) and this becomes one
          row, the sentence at the bottom left and the links at the right. */}
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-10 px-6 pb-[max(22px,env(safe-area-inset-bottom))] pt-5 md:gap-12 md:px-10 md:pb-6 xl:flex-row xl:justify-between xl:items-end xl:gap-16">
        {lead && <div className={`min-w-0 ${FOUR_COLUMNS}`}>{lead}</div>}
        {phone && (
          <div className="order-first mx-auto w-full max-w-[320px] xl:hidden">
            {phone}
          </div>
        )}
        {/* Each link sits on its own dim block. On phones they wrap as one
            group; from md the FAQ stands apart at the right, and from xl
            they share the bottom row with the sentence, kept to the right of the centred phone. */}
        <div className={`type-eyebrow order-last xl:ml-auto ${FOUR_COLUMNS}`}>
          <div className="flex flex-wrap items-center gap-1.5 md:flex-nowrap md:justify-between md:gap-6">
            <nav
              aria-label="Social"
              className="flex flex-wrap items-center gap-1.5"
            >
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={TILE}
                >
                  {s.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={open}
              onClick={openFaq}
              className={TILE}
            >
              FAQ
            </button>
          </div>
        </div>
      </div>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="FAQ"
        restoreFocusTo={trigger}
      >
        <Accordion
          items={WAITLIST_FAQ}
          twoColumn={false}
          variant="divided"
          dottedRules
          flushTop={false}
        />
      </Sheet>
    </footer>
  );
}
