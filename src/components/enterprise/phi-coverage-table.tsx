import { Mark } from "@/components/comparison/mark";

/**
 * Section 7's visual (V8/W12): the comparison table recast with one product
 * column, "Covered for PHI". Each row is a check for yes and a dash for no,
 * word for word from the brief — the line Legal signs off on. The two-product
 * comparison components (FeatureMatrix / CompareChecklist) are hardwired to a
 * second column, so this is the single-column cut, reusing the matrix Mark for
 * the yes cells.
 */
const ROWS: { label: string; covered: boolean }[] = [
  {
    label: "The client experience, the CRM, sign-in, and MFA",
    covered: true,
  },
  {
    label:
      "Built-in apps that don't use AI, like Messages, Files, Contracts, Forms, and Payments",
    covered: true,
  },
  {
    label: "Audit log, client access, and custom visibility",
    covered: true,
  },
  {
    label: "Custom apps built in your sandbox and moved to production",
    covered: true,
  },
  {
    label: "Building or editing with the AI app builder in production",
    covered: false,
  },
  {
    label: "The AI Assistant, AI summaries, and AI tools you connect",
    covered: false,
  },
  {
    label: "Third-party embeds and integrations, such as Zapier or Make",
    covered: false,
  },
];

/** A dash for the no rows, in the faint disc the matrix gives its off cells. */
function Dash() {
  return (
    <span
      role="img"
      aria-label="Not covered"
      className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground/10 text-muted-foreground"
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.75"
        strokeLinecap="round"
        aria-hidden
      >
        <path d="M6 12h12" />
      </svg>
    </span>
  );
}

export function PhiCoverageTable({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-border bg-[var(--surface)] ${className}`}
    >
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5 md:px-6">
        <span className="text-sm text-muted-foreground">
          Your client experience
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
          Covered for PHI
        </span>
      </div>
      <ul>
        {ROWS.map((row, i) => (
          <li
            key={row.label}
            className={`flex items-center justify-between gap-4 px-5 py-4 md:px-6 ${
              i > 0 ? "border-t border-border" : ""
            }`}
          >
            <span className="text-sm text-pretty text-foreground">
              {row.label}
            </span>
            <span className="flex shrink-0 items-center gap-2">
              <span className="hidden text-xs text-muted-foreground sm:inline">
                {row.covered ? "Yes" : "No"}
              </span>
              {row.covered ? <Mark value /> : <Dash />}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
