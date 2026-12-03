"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { FIELD_CLS } from "@/components/ui/select-menu";
import { INVALID_EMAIL_ERROR } from "@/lib/constants";
import { WAITLIST_HONEYPOT_FIELD } from "@/lib/waitlist-fields";

// Same pattern the demo form validates with.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Mode = "idle" | "open" | "done";

const SEND_ERROR = "We couldn't add you just now. Try again in a moment.";

/**
 * "Join the waitlist →" as a text action that opens into a single email field
 * and the site's solid pill. Submitting POSTs the address to /api/waitlist,
 * which writes it to the Notion waitlist; the friendly "You're on the list"
 * state shows only once that succeeds.
 */
export function WaitlistJoin() {
  const [mode, setMode] = useState<Mode>("idle");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const done = useRef<HTMLParagraphElement>(null);
  // The request in flight, if any. Closing the form (or leaving the page)
  // aborts it, so a late answer to an earlier address can never confirm the one
  // typed after it.
  const inflight = useRef<AbortController | null>(null);

  useEffect(() => () => inflight.current?.abort(), []);

  const open = () => {
    setMode("open");
    // The field mounts on this render; focus it as soon as it exists.
    requestAnimationFrame(() => input.current?.focus());
  };

  const close = () => {
    inflight.current?.abort();
    inflight.current = null;
    setPending(false);
    setMode("idle");
    setError("");
    requestAnimationFrame(() => trigger.current?.focus());
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const value = (input.current?.value ?? "").trim();
    if (!EMAIL_PATTERN.test(value)) {
      setError(INVALID_EMAIL_ERROR);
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
          [WAITLIST_HONEYPOT_FIELD]: typeof trap === "string" ? trap : "",
        }),
      });
      // Superseded while it was out (the form was closed): drop the answer.
      if (controller.signal.aborted) return;
      if (res.ok) {
        setMode("done");
        requestAnimationFrame(() => done.current?.focus());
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

  if (mode === "done") {
    return (
      <p
        ref={done}
        tabIndex={-1}
        role="status"
        className="type-h3 outline-none md:text-[1.5rem]"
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
      <form
        noValidate
        onSubmit={onSubmit}
        onKeyDown={(e) => e.key === "Escape" && close()}
        className="flex max-w-[30rem] flex-wrap items-center gap-3"
      >
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>
        <input
          ref={input}
          id="waitlist-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@company.com"
          required
          aria-invalid={error === INVALID_EMAIL_ERROR ? true : undefined}
          aria-describedby={error ? "waitlist-email-error" : undefined}
          onChange={() => error && setError("")}
          className={`${FIELD_CLS} min-w-0 flex-1 basis-56 aria-[invalid=true]:border-[var(--mock-negative-fg)]`}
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
          className="w-full whitespace-nowrap rounded-full border border-transparent bg-foreground px-5 py-2.5 text-sm text-background transition-[opacity,scale] hover:opacity-90 active:scale-[0.96] disabled:opacity-60 sm:w-auto"
        >
          Join the waitlist
        </button>
        {error && (
          <p
            id="waitlist-email-error"
            role="alert"
            className="type-caption basis-full text-[var(--mock-negative-fg)]"
          >
            {error}
          </p>
        )}
      </form>
    );
  }

  return (
    <button
      ref={trigger}
      type="button"
      aria-expanded={false}
      onClick={open}
      className="group inline-flex cursor-pointer items-baseline gap-2.5 text-[clamp(1.25rem,1rem+0.7vw,1.625rem)] leading-tight tracking-[-0.01em] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
    >
      <span className="bg-[linear-gradient(transparent_62%,var(--mock-accent-bg-4)_62%,var(--mock-accent-bg-4)_92%,transparent_92%)] px-0.5 transition-[background-image] group-hover:bg-[linear-gradient(transparent_40%,var(--mock-accent-bg-4)_40%,var(--mock-accent-bg-4)_92%,transparent_92%)]">
        Join the waitlist
      </span>
      <span
        aria-hidden
        className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transition-none"
      >
        &rarr;
      </span>
    </button>
  );
}
