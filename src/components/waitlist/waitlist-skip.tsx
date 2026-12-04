"use client";

import { useRef, useState } from "react";
import { WAITLIST_SKIP_SOURCE } from "@/lib/waitlist-fields";
import { WaitlistEmailForm } from "./waitlist-email-form";
import { Sheet } from "./waitlist-sheet";

/**
 * "Customers skip the line": asks for the email they use with Assembly and
 * records it on the waitlist as a skip request, so the team can reach out.
 * The site can tell that a visitor is signed in but not who they are, so the
 * address is typed rather than read from their session.
 */
export function WaitlistSkip({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setDone(false);
          setOpen(true);
        }}
        className={`cursor-pointer text-sm text-foreground transition-opacity hover:opacity-70 ${className}`}
      >
        {/* Shortened on phones, where the full label crowds the logo. */}
        <span className="sm:hidden">Skip the line</span>
        <span className="hidden sm:inline">Customers skip the line</span>
      </button>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="Skip the line"
        restoreFocusTo={trigger}
      >
        {done ? (
          <p role="status" className="type-body text-muted-foreground">
            A team member will reach out to you shortly.
          </p>
        ) : (
          <div className="flex flex-col gap-5">
            <p className="type-body text-muted-foreground">
              Assembly customers get in first. Leave the email you use with
              Assembly.
            </p>
            <WaitlistEmailForm
              id="waitlist-skip-email"
              submitLabel="Request access"
              source={WAITLIST_SKIP_SOURCE}
              autoFocus
              stacked
              onDone={() => setDone(true)}
            />
          </div>
        )}
      </Sheet>
    </>
  );
}
