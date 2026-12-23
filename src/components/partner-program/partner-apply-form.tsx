"use client";

import { useState } from "react";
import {
  FIELD_CLS,
  RequiredMark,
  SelectMenu,
} from "@/components/ui/select-menu";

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

// Something, an @, something, a dot, something: catches a typo like "dd"
// without rejecting real addresses.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    // A filled-in email still has to look like one before the form goes.
    if (!EMAIL_PATTERN.test(String(data.get("email") ?? "").trim())) {
      missing.email = true;
    }
    setErrors(missing);
    if (Object.keys(missing).length > 0) return;
    // TODO(web-lead): post to the chosen form tool → Slack
    // #alerts-partnership-inquiries. No endpoint yet, so nothing is sent.
    setSubmitted(true);
  }

  // A flagged field clears as soon as it's filled, not on the next submit.
  function clear(field: Field) {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: false } : prev));
  }

  if (submitted) {
    return (
      <p className="type-lead text-pretty text-muted-foreground" role="status">
        Thanks. We&rsquo;ll reply within a week.
      </p>
    );
  }

  return (
    // The shared field style is 50px tall on a phone (its 16px text stops iOS
    // zooming) and the select 46px, so this form evens them out at a slimmer
    // 44px there without changing the field style other forms use. Borders
    // take the page's own outline color, the one on the boxes around them.
    <form
      onSubmit={handleSubmit}
      onChange={(event) => {
        const field = (event.target as Element).getAttribute("name") as Field;
        if (field) clear(field);
      }}
      noValidate
      className="flex flex-col gap-4 sm:gap-5 [&_[aria-haspopup]]:border-border [&_input]:border-border max-sm:[&_[aria-haspopup]]:h-11 max-sm:[&_[aria-haspopup]]:py-0 max-sm:[&_input]:h-11 max-sm:[&_input]:py-0"
    >
      <Text name="name" label="Name" error={errors.name} />
      <Text name="email" type="email" label="Work email" error={errors.email} />
      <Text name="website" label="Website" optional />
      <Select
        name="role"
        label="Which describes you?"
        error={errors.role}
        onPick={() => clear("role")}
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
        className="mt-1 w-full rounded-full border border-transparent bg-foreground px-5 py-2.5 text-center text-sm text-background transition-opacity hover:opacity-90 [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900"
      >
        Apply
      </button>
    </form>
  );
}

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
      ) : (
        <RequiredMark />
      )}
    </label>
  );
}

// A missed field is flagged by its border, so the label's asterisk is the only
// text about it: no line under the field to push the form around.
// Written out whole (and important, over the form's own border color) so
// Tailwind finds them in the source.
const MISSED_INPUT = "border-[var(--mock-negative-fg)]!";
const MISSED_SELECT = "[&_[aria-haspopup]]:border-[var(--mock-negative-fg)]!";

// Number fields keep the shared field look: no browser stepper arrows.
const NO_STEPPER =
  "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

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
        inputMode={type === "number" ? "numeric" : undefined}
        required={!optional}
        aria-invalid={error || undefined}
        className={`${FIELD_CLS} ${type === "number" ? NO_STEPPER : ""} ${error ? MISSED_INPUT : ""}`}
      />
    </div>
  );
}

// The site's own dropdown rather than a native <select>, whose menu opens as an
// OS overlay in the system font. A miss turns its border red like the text
// fields', rather than taking SelectMenu's message line.
function Select({
  name,
  label,
  options,
  error = false,
  onPick,
}: {
  name: Field;
  label: string;
  options: string[];
  error?: boolean;
  onPick: () => void;
}) {
  const [value, setValue] = useState("");
  return (
    <div className={`flex flex-col gap-1.5 ${error ? MISSED_SELECT : ""}`}>
      <SelectMenu
        id={name}
        name={name}
        label={label}
        required
        value={value}
        onChange={(next) => {
          setValue(next);
          onPick();
        }}
        placeholder="Select one"
        options={options.map((option) => ({ value: option, label: option }))}
      />
    </div>
  );
}
