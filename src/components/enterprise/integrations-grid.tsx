/**
 * Section 5's visual (V6/W7): the systems a client program already runs,
 * connected to Assembly. The brief keeps five service cards (Zapier, Stripe,
 * QuickBooks, Slack, Calendly) and adds two text cards (API, MCP connector).
 *
 * No brand logos ship in this repo, so each service card carries a monogram
 * tile as a stand-in for its mark — the slot a real logo drops into later. The
 * two developer cards read the same way with a short label in place of a name.
 */
const CARDS: { name: string; mark: string; kind: string }[] = [
  { name: "API", mark: "{ }", kind: "Developer" },
  { name: "MCP connector", mark: "MCP", kind: "Protocol" },
  { name: "Zapier", mark: "Z", kind: "Integration" },
  { name: "Stripe", mark: "S", kind: "Integration" },
  { name: "QuickBooks", mark: "QB", kind: "Integration" },
  { name: "Slack", mark: "Sl", kind: "Integration" },
  { name: "Calendly", mark: "C", kind: "Integration" },
];

export function IntegrationsGrid({ className = "" }: { className?: string }) {
  return (
    <ul
      className={`grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 ${className}`}
    >
      {CARDS.map((card) => (
        <li
          key={card.name}
          className="flex items-center gap-3 rounded-xl border border-border bg-muted/30 px-4 py-4"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background font-mono text-xs text-muted-foreground">
            {card.mark}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm text-foreground">
              {card.name}
            </span>
            <span className="block font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
              {card.kind}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
