"use client";

import { useRef, useState } from "react";
import { Accordion } from "@/components/home/faq";
import { SOCIAL_LINKS } from "@/lib/constants";
import { Sheet } from "./waitlist-sheet";
import { WAITLIST_FAQ } from "./waitlist-copy";

const LINK =
  "cursor-pointer underline decoration-foreground/30 decoration-1 underline-offset-4 transition-colors hover:decoration-foreground";

/** The one-line footer: © Assembly, the FAQ (which opens a side sheet) and the socials. */
export function WaitlistFooter() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <footer className="relative z-10">
      <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 pb-[max(22px,env(safe-area-inset-bottom))] pt-5 type-caption md:px-10">
        <div className="flex items-center gap-6">
          <span>&copy; Assembly</span>
          <button
            ref={trigger}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className={LINK}
          >
            FAQ
          </button>
        </div>
        <ul aria-label="Social" className="flex flex-wrap gap-x-5 gap-y-1.5">
          {SOCIAL_LINKS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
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
          flushTop={false}
        />
      </Sheet>
    </footer>
  );
}
