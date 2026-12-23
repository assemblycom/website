"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { FIELD_CLS } from "@/components/ui/select-menu";
import { WAITLIST_HONEYPOT_FIELD } from "@/lib/waitlist-fields";

// Same pattern the demo form validates with.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_EMAIL_ERROR = "Enter your email";
const INVALID_EMAIL_ERROR = "Enter a valid email";
const SEND_ERROR = "Something went wrong, try again";

const SUBMIT =
  "w-full whitespace-nowrap rounded-full border border-transparent bg-foreground h-11 px-5 py-0 text-sm text-background transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900";

/** The field shares the button's height and pill shape, like the page's other
    controls, rather than the site's squarer form field. */
const FIELD = "h-11 !rounded-full !bg-foreground/[0.04] !px-5 !py-0";
const STACKED_FIELD = "basis-full";
// The button goes last, so an error shows right under the field it is about.
const STACKED_SUBMIT = "order-last sm:w-full";
// Inline, the button wraps under the field on phones; it goes last there too,
// so the error sits under the field rather than under the button.
const INLINE_SUBMIT = "max-sm:order-last";

/**
 * One email field and the site's solid pill, posting to /api/waitlist. Used by
 * "Join the waitlist" and by the skip-the-line request (`source`). `onDone`
 * runs only once the server has accepted the address.
 */
export function WaitlistEmailForm({
  id,
  submitLabel,
  source,
  onDone,
  onEscape,
  autoFocus = false,
  stacked = false,
  className = "",
}: {
  id: string;
  submitLabel: string;
  source?: string;
  onDone: () => void;
  onEscape?: () => void;
  autoFocus?: boolean;
  /** Field over a full-width button, both one height and both pills, for a
   *  narrow panel. */
  stacked?: boolean;
  className?: string;
}) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  // The request in flight, if any. Unmounting (closing the form or leaving
  // the page) aborts it, so a late answer can never confirm a later address.
  const inflight = useRef<AbortController | null>(null);

  useEffect(() => {
    // The field mounts on open; focus it as soon as it exists.
    if (autoFocus) requestAnimationFrame(() => input.current?.focus());
    return () => inflight.current?.abort();
  }, [autoFocus]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const value = (input.current?.value ?? "").trim();
    if (!EMAIL_PATTERN.test(value)) {
      setError(value ? INVALID_EMAIL_ERROR : EMPTY_EMAIL_ERROR);
      input.current?.focus();
      return;
    }
    // The honeypot: hidden from people and assistive tech, filled by bots.
    const trap = new FormData(e.currentTarget).get(WAITLIST_HONEYPOT_FIELD);
    setError("");
    setPending(true);
    const controller = new AbortController();
    inflight.current = controller;
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        signal: controller.signal,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email: value,
          source,
          [WAITLIST_HONEYPOT_FIELD]: typeof trap === "string" ? trap : "",
        }),
      });
      if (controller.signal.aborted) return;
      if (res.ok) {
        onDone();
        return;
      }
      // A 400 means the server did not accept the address; anything else is on
      // our side and worth retrying.
      setError(res.status === 400 ? INVALID_EMAIL_ERROR : SEND_ERROR);
    } catch {
      if (controller.signal.aborted) return;
      setError(SEND_ERROR);
    } finally {
      if (inflight.current === controller) {
        inflight.current = null;
        setPending(false);
      }
    }
    input.current?.focus();
  };

  const errorId = `${id}-error`;
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onKeyDown={(e) => e.key === "Escape" && onEscape?.()}
      className={`flex w-full flex-wrap items-center gap-3 ${className}`}
    >
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <input
        ref={input}
        id={id}
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="Your email"
        required
        aria-invalid={
          error === INVALID_EMAIL_ERROR || error === EMPTY_EMAIL_ERROR
            ? true
            : undefined
        }
        aria-describedby={error ? errorId : undefined}
        onChange={() => error && setError("")}
        className={`${FIELD_CLS} min-w-0 flex-1 basis-56 aria-[invalid=true]:border-[var(--mock-negative-fg)] ${FIELD} ${stacked ? STACKED_FIELD : ""}`}
      />
      {/* Honeypot: out of sight, out of the tab order and out of the
          accessibility tree (inert + aria-hidden). */}
      <div
        aria-hidden
        inert
        className="absolute -left-[9999px] size-px overflow-hidden"
      >
        <label>
          Company
          <input
            type="text"
            name={WAITLIST_HONEYPOT_FIELD}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className={`${SUBMIT} ${stacked ? STACKED_SUBMIT : INLINE_SUBMIT}`}
      >
        {submitLabel}
      </button>
      {error && (
        <p
          id={errorId}
          role="alert"
          className="-mt-1 basis-full px-5 text-left text-sm text-[var(--mock-negative-fg)]"
        >
          {error}
        </p>
      )}
    </form>
  );
}
