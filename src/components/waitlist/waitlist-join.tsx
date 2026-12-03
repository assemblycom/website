"use client";

import { useRef, useState, type FormEvent } from "react";
import { FIELD_CLS } from "@/components/ui/select-menu";
import { INVALID_EMAIL_ERROR } from "@/lib/constants";
import { WAITLIST_FORM_IS_DEMO } from "./waitlist-copy";

// Same pattern the demo form validates with.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Mode = "idle" | "open" | "done";

/**
 * "Join the waitlist →" as a text action that opens into a single email field
 * and the site's solid pill.
 *
 * NOT WIRED. While WAITLIST_FORM_IS_DEMO is true nothing leaves the page: the
 * address is validated, the friendly state is shown, and the value is dropped.
 */
export function WaitlistJoin() {
  const [mode, setMode] = useState<Mode>("idle");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const done = useRef<HTMLParagraphElement>(null);

  const open = () => {
    setMode("open");
    // The field mounts on this render; focus it as soon as it exists.
    requestAnimationFrame(() => input.current?.focus());
  };

  const close = () => {
    setMode("idle");
    setError("");
    requestAnimationFrame(() => trigger.current?.focus());
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = (input.current?.value ?? "").trim();
    if (!EMAIL_PATTERN.test(value)) {
      setError(INVALID_EMAIL_ERROR);
      input.current?.focus();
      return;
    }
    // TODO(waitlist): send `value` to the real waitlist here, and only then show
    // the success state. Until WAITLIST_FORM_IS_DEMO is false this is UI only:
    // the address is not sent anywhere and not stored.
    if (!WAITLIST_FORM_IS_DEMO) return;
    setMode("done");
    requestAnimationFrame(() => done.current?.focus());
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
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "waitlist-email-error" : undefined}
          onChange={() => error && setError("")}
          className={`${FIELD_CLS} min-w-0 flex-1 basis-56 aria-[invalid=true]:border-[var(--mock-negative-fg)]`}
        />
        <button
          type="submit"
          className="w-full whitespace-nowrap rounded-full border border-transparent bg-foreground px-5 py-2.5 text-sm text-background transition-[opacity,scale] hover:opacity-90 active:scale-[0.96] sm:w-auto"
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
