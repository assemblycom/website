import {
  MOCK_MICRO,
  MOCK_PRIMARY,
  MOCK_SECONDARY,
  MOCK_SECONDARY_STACKED,
} from "@/components/ui/mock-type";

// ─────────────────────────────────────────────────────────────────────────
// V1 — THE HERO SHOT. The two sides of an enterprise client program on one
// platform: the CRM Companies list on the left (the team's view of every
// client company and where each one stands), and one client's branded portal
// on the right (what that company signs in to). Static.
//
// The three client companies are the page's fixed cast — Meridian Advisory
// (financial services), Oakwood Hotels (travel and hospitality), Northwind
// Health (healthcare) — and no others. The portal address shows a neutral
// placeholder until the demo brand is decided.
// ─────────────────────────────────────────────────────────────────────────

const LINE = "border-[var(--mock-line)]";
const DEMO_HOST = "portal.yourbrand.com";

const COMPANIES: {
  name: string;
  industry: string;
  status: string;
  tone: "info" | "positive" | "warning";
}[] = [
  {
    name: "Meridian Advisory",
    industry: "Financial services",
    status: "Onboarding · 4 of 6",
    tone: "warning",
  },
  {
    name: "Oakwood Hotels",
    industry: "Travel and hospitality",
    status: "Active partner",
    tone: "positive",
  },
  {
    name: "Northwind Health",
    industry: "Healthcare",
    status: "Intake open",
    tone: "info",
  },
];

const TONE_CLASS: Record<string, string> = {
  info: "bg-[var(--mock-info-bg)] text-[var(--mock-info-fg)]",
  positive: "bg-[var(--mock-positive-bg)] text-[var(--mock-positive-fg)]",
  warning: "bg-[var(--mock-warning-bg)] text-[var(--mock-warning-fg)]",
};

const PORTAL_NAV = [
  "Home",
  "Messages",
  "Files",
  "Forms",
  "Contracts",
  "Program tracker",
];

function StatusPill({ tone, children }: { tone: string; children: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 ${MOCK_MICRO} ${TONE_CLASS[tone]}`}
    >
      {children}
    </span>
  );
}

export function EnterpriseHeroVisual() {
  return (
    <div className="grid grid-cols-1 gap-4 md:h-full md:grid-cols-[0.9fr_1.1fr]">
      {/* LEFT — the CRM Companies list. */}
      <div className={`overflow-hidden rounded-xl border bg-background ${LINE}`}>
        <div className={`flex items-center justify-between border-b px-4 py-3 ${LINE}`}>
          <span className={`${MOCK_PRIMARY} font-medium text-foreground`}>
            CRM · Companies
          </span>
          <span className={`${MOCK_MICRO} text-muted-foreground`}>3</span>
        </div>
        <ul>
          {COMPANIES.map((c, i) => (
            <li
              key={c.name}
              className={`flex items-center justify-between gap-3 px-4 py-3.5 ${
                i > 0 ? `border-t ${LINE}` : ""
              }`}
            >
              <span className="min-w-0">
                <span className={`block truncate ${MOCK_PRIMARY} text-foreground`}>
                  {c.name}
                </span>
                <span
                  className={`mt-1 block truncate ${MOCK_SECONDARY} text-muted-foreground`}
                >
                  {c.industry}
                </span>
              </span>
              <StatusPill tone={c.tone}>{c.status}</StatusPill>
            </li>
          ))}
        </ul>
      </div>

      {/* RIGHT — one client's branded portal. */}
      <div className={`flex flex-col overflow-hidden rounded-xl border bg-background ${LINE}`}>
        <div className={`flex items-center gap-3 border-b px-4 py-3 ${LINE}`}>
          <div className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-foreground/10" />
            <span className="size-2.5 rounded-full bg-foreground/10" />
            <span className="size-2.5 rounded-full bg-foreground/10" />
          </div>
          <div
            className={`flex-1 truncate rounded-md bg-muted/60 px-3 py-1.5 text-center ${MOCK_SECONDARY} text-muted-foreground`}
          >
            {DEMO_HOST}
          </div>
        </div>
        <div className="grid flex-1 grid-cols-[auto_1fr]">
          <nav className={`border-r px-3 py-4 ${LINE}`}>
            <ul className="space-y-2.5">
              {PORTAL_NAV.map((item, i) => (
                <li
                  key={item}
                  className={`${MOCK_SECONDARY} ${
                    i === 0 ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </nav>
          <div className="p-4">
            <div className={`${MOCK_PRIMARY} font-medium text-foreground`}>
              Meridian Advisory
            </div>
            <div className="mt-3 space-y-2.5">
              <div className={`rounded-lg border px-3 py-2.5 ${LINE}`}>
                <div className={`${MOCK_SECONDARY} text-foreground`}>
                  Onboarding
                </div>
                <div className={`mt-2 h-1.5 overflow-hidden rounded-full bg-muted`}>
                  <div className="h-full w-2/3 rounded-full bg-foreground/70" />
                </div>
                <div className={`mt-1.5 ${MOCK_MICRO} text-muted-foreground`}>
                  4 of 6 steps complete
                </div>
              </div>
              <div
                className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 ${LINE}`}
              >
                <span className={`${MOCK_SECONDARY_STACKED} text-foreground`}>
                  Annual review
                </span>
                <span className={`${MOCK_MICRO} text-muted-foreground`}>
                  Due Dec 4
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
