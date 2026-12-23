"use client";

import { useRef, useState } from "react";
import { WaitlistEmailForm } from "./waitlist-email-form";
import { CheckDots } from "./waitlist-dots";

type Mode = "idle" | "open" | "done";

/**
 * "Join the waitlist →" as a text action that opens into a single email field
 * and the site's solid pill. Submitting POSTs the address to /api/waitlist,
 * which posts it to the waitlist Slack channel; the friendly "You're on the list"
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
      // The same height and shape as the button it replaces, so the page
      // doesn't shift: the dotted check and the news.
      <p
        ref={done}
        tabIndex={-1}
        role="status"
        className="waitlist-pop inline-flex h-11 items-center gap-3 rounded-full bg-[color-mix(in_srgb,var(--foreground)_8%,var(--background))] pl-4 pr-5 text-sm outline-none"
      >
        <CheckDots />
        <span>You&rsquo;re on the list, we&rsquo;ll email you</span>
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
      className="w-full max-w-xs cursor-pointer rounded-full border border-transparent bg-foreground px-4 py-[7px] text-sm text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:w-auto [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900"
    >
      Join the waitlist
    </button>
  );
}
