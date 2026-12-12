"use client";

import { useState } from "react";

/**
 * Section 7 of /partner-program: the inline application form (N2 in the brief).
 *
 * STRUCTURE ONLY. The form tool is undecided (Web lead decides before build),
 * and the brief wants submissions posted to Slack #alerts-partnership-inquiries.
 * Until that endpoint exists this submits nowhere: it validates required fields
 * client-side and swaps in the confirmation line. Wire the POST when the tool
 * is chosen.
 *
 * Every field is required except Website, per the brief.
 */

type Field = "name" | "email" | "website" | "role" | "build" | "count";

const REQUIRED: Field[] = ["name", "email", "role", "build", "count"];

export function PartnerApplyForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const missing: Partial<Record<Field, boolean>> = {};
    for (const field of REQUIRED) {
      if (!String(data.get(field) ?? "").trim()) missing[field] = true;
    }
    setErrors(missing);
    if (Object.keys(missing).length > 0) return;
    // TODO(web-lead): post to the chosen form tool → Slack
    // #alerts-partnership-inquiries. No endpoint yet, so nothing is sent.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="type-lead text-pretty text-muted-foreground" role="status">
        Thanks. We&rsquo;ll reply within a week.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <Text name="name" label="Name" error={errors.name} />
      <Text name="email" type="email" label="Work email" error={errors.email} />
      <Text name="website" label="Website" optional />
      <Select
        name="role"
        label="I am"
        error={errors.role}
        options={[
          "I build for clients",
          "I'm an Assembly customer who builds for clients",
        ]}
      />
      <Text
        name="build"
        label="What do you build for clients?"
        error={errors.build}
      />
      <Text
        name="count"
        type="number"
        label="Businesses you've helped on Assembly so far"
        error={errors.count}
      />
      <button
        type="submit"
        className="mt-1 w-full rounded-full border border-transparent bg-foreground px-5 py-2.5 text-center text-sm text-background transition-opacity hover:opacity-90"
      >
        Apply
      </button>
    </form>
  );
}

const FIELD_CLASS =
  "w-full rounded-lg border border-border bg-transparent px-3.5 py-2.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none [[data-theme=dark]_&]:border-white/15";

function Label({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="text-sm text-foreground">
      {children}
      {optional ? (
        <span className="text-muted-foreground"> (optional)</span>
      ) : null}
    </label>
  );
}

function Required() {
  return <span className="text-sm text-muted-foreground">Required</span>;
}

function Text({
  name,
  label,
  type = "text",
  optional = false,
  error = false,
}: {
  name: Field;
  label: string;
  type?: string;
  optional?: boolean;
  error?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name} optional={optional}>
        {label}
      </Label>
      <input
        id={name}
        name={name}
        type={type}
        aria-invalid={error || undefined}
        className={FIELD_CLASS}
      />
      {error ? <Required /> : null}
    </div>
  );
}

function Select({
  name,
  label,
  options,
  error = false,
}: {
  name: Field;
  label: string;
  options: string[];
  error?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      <div className="relative">
        <select
          id={name}
          name={name}
          defaultValue=""
          required
          aria-invalid={error || undefined}
          className={`${FIELD_CLASS} cursor-pointer appearance-none pr-10 invalid:text-muted-foreground`}
        >
          <option value="" disabled>
            Select one
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        >
          <path
            d="M4 6l4 4 4-4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {error ? <Required /> : null}
    </div>
  );
}
