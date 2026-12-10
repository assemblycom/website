import { MOCK_MICRO, MOCK_SECONDARY } from "@/components/ui/mock-type";

// ─────────────────────────────────────────────────────────────────────────
// V2 — THE ORGANIZATION MAP. The page's one net-new visual, carrying the
// build-vs-buy argument in a single picture: the platform comes ready (the
// outer frame), and the solutions architect builds what's unique (the arrow
// into the custom app cards). Each block shows only its label and its card
// line — no feature lists, per the brief's ban.
//
// The parent demo brand for portal.[demo brand].com is still undecided
// (Vivienne), so the address shows a neutral placeholder until then.
// ─────────────────────────────────────────────────────────────────────────

const DEMO_HOST = "portal.yourbrand.com";
const SURFACE_CHIPS = ["Clients", "Partners", "Patients"];
const APP_CARDS = [
  "Client onboarding",
  "Partner property review",
  "Patient intake",
];

/** A compass, no face — the architect's mark. */
function Compass({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" />
    </svg>
  );
}

function AppCard({ label }: { label: string }) {
  return (
    <div className="rounded-lg border border-[var(--mock-line)] bg-background px-3 py-2.5">
      <div className={`${MOCK_SECONDARY} text-foreground`}>{label}</div>
    </div>
  );
}

export function BuildBuyMap({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[var(--mock-line)] bg-[var(--surface)] ${className}`}
    >
      {/* Browser chrome: the platform's address and the three audiences one
          client experience serves. */}
      <div className="flex items-center gap-3 border-b border-[var(--mock-line)] px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-foreground/10" />
          <span className="size-2.5 rounded-full bg-foreground/10" />
          <span className="size-2.5 rounded-full bg-foreground/10" />
        </div>
        <div
          className={`flex-1 truncate rounded-md bg-background px-3 py-1.5 text-center ${MOCK_SECONDARY} text-muted-foreground`}
        >
          {DEMO_HOST}
        </div>
      </div>

      <div className="p-5 md:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className={`${MOCK_SECONDARY} font-medium text-foreground`}>
            Your platform
          </span>
          <ul className="flex flex-wrap gap-1.5">
            {SURFACE_CHIPS.map((chip) => (
              <li
                key={chip}
                className={`rounded-full border border-[var(--mock-line)] bg-background px-2.5 py-1 ${MOCK_MICRO} text-muted-foreground`}
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>

        {/* The build. Architect on the left, the custom app cards on the
            right, an arrow labelled "Builds with you" between them. Stacks on
            a phone, where the arrow turns to point down. */}
        <div className="mt-5 grid grid-cols-1 items-center gap-4 md:grid-cols-[auto_1fr] md:gap-6">
          <div className="flex items-center gap-3 rounded-xl border border-[var(--mock-line)] bg-background px-4 py-3 md:flex-col md:items-start md:px-5 md:py-5">
            <span className="flex size-10 items-center justify-center rounded-full border border-[var(--mock-line)] text-foreground">
              <Compass className="size-5" />
            </span>
            <span className={`${MOCK_SECONDARY} font-medium text-foreground`}>
              Your solutions
              <br className="hidden md:inline" /> architect
            </span>
          </div>

          <div className="relative">
            <div
              className={`mb-2 flex items-center gap-2 ${MOCK_MICRO} uppercase tracking-wide text-muted-foreground`}
            >
              <span aria-hidden className="hidden md:inline">
                &larr;
              </span>
              <span aria-hidden className="md:hidden">
                &uarr;
              </span>
              Builds with you
            </div>
            <div className={`mb-2 ${MOCK_SECONDARY} text-foreground`}>
              Custom applications for your business
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {APP_CARDS.map((label) => (
                <AppCard key={label} label={label} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* The base band every block sits on. */}
      <div
        className={`border-t border-[var(--mock-line)] bg-[var(--surface-2)] px-5 py-3 text-center ${MOCK_MICRO} uppercase tracking-wide text-muted-foreground md:px-7`}
      >
        Powered by Assembly
      </div>
    </div>
  );
}
