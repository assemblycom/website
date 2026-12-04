"use client";

import { useRef, useState } from "react";
import { WaitlistEmailForm } from "./waitlist-email-form";

type Mode = "idle" | "open" | "done";

/**
 * "Join the waitlist →" as a text action that opens into a single email field
 * and the site's solid pill. Submitting POSTs the address to /api/waitlist,
 * which writes it to the Notion waitlist; the friendly "You're on the list"
 * state shows only once that succeeds.
 */
export function WaitlistJoin() {
  const [mode, setMode] = useState<Mode>("idle");
  const trigger = useRef<HTMLButtonElement>(null);
  const done = useRef<HTMLParagraphElement>(null);

  const open = () => setMode("open");

  const close = () => {
    setMode("idle");
    requestAnimationFrame(() => trigger.current?.focus());
  };

  const finish = () => {
    setMode("done");
    requestAnimationFrame(() => done.current?.focus());
  };

  if (mode === "done") {
    return (
      <p
        ref={done}
        tabIndex={-1}
        role="status"
        className="type-h4 outline-none"
      >
        You&rsquo;re on the list
        <span className="type-body mt-1 block text-muted-foreground">
          We&rsquo;ll email you when it&rsquo;s your turn.
        </span>
      </p>
    );
  }

  if (mode === "open") {
    return (
      <WaitlistEmailForm
        id="waitlist-email"
        submitLabel="Join the waitlist"
        autoFocus
        onDone={finish}
        onEscape={close}
        className="max-w-[30rem] justify-center"
      />
    );
  }

  return (
    <button
      ref={trigger}
      type="button"
      aria-expanded={false}
      onClick={open}
      className="w-full max-w-xs cursor-pointer rounded-full border border-transparent bg-foreground px-4 py-[7px] text-sm text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:w-auto"
    >
      Join the waitlist
    </button>
  );
}
