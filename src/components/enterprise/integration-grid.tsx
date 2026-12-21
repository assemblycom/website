import type { StackTool } from "@/components/client-portal/stack-picker";

/** A tool, optionally with a drawn icon where it has no logo file. */
export type IntegrationTool = StackTool & {
  icon?: React.ReactNode;
  /** A shorter name for a phone's half-width column, where the full one truncates. */
  shortName?: string;
};

const GLYPH = {
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "size-4",
  "aria-hidden": true,
};

/** Code brackets, for the REST API. */
export function ApiIcon() {
  return (
    <svg {...GLYPH}>
      <path d="M6.5 6 2.5 10l4 4M13.5 6l4 4-4 4M11.5 4.5l-3 11" />
    </svg>
  );
}

/** A plug, for the MCP connector. */
export function McpIcon() {
  return (
    <svg {...GLYPH}>
      <path d="M7.5 2.5v3.5M12.5 2.5v3.5M5 6h10v3a5 5 0 0 1-10 0V6zM10 14v3.5" />
    </svg>
  );
}

/**
 * The integrations as an open two-column list: a mark and a name per tool, no
 * panel and no descriptions, so the section is as tall as its heading rather
 * than as tall as a picker. The tile matches the stack picker's, so a logo
 * reads the same here as on the other pages.
 */
const TILE =
  "flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-white [[data-theme=dark]_&]:bg-[#ededed]";

export function IntegrationGrid({ tools }: { tools: IntegrationTool[] }) {
  return (
    // Left on the heading's edge at every width. Phones: two columns, kept
    // narrow so they don't drift apart. Tablets, where the list runs under the
    // copy at full width: four across, one tidy band. From lg it sits in its
    // half column beside the heading, two across again.
    <ul className="grid max-w-[480px] grid-cols-2 gap-x-6 gap-y-4 md:max-w-none md:grid-cols-4 md:gap-x-4 md:gap-y-5 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-4">
      {tools.map(({ initials, name, shortName, logo, icon }) => (
        <li key={name} className="flex min-w-0 items-center gap-3">
          {icon ? (
            <span className={`${TILE} text-[#101114]`}>{icon}</span>
          ) : logo ? (
            <span className={`${TILE} p-1.5`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/logos/${logo}`}
                alt=""
                className="h-full w-full object-contain"
              />
            </span>
          ) : (
            <span className={`${TILE} text-[10px] leading-none text-[#101114]`}>
              {initials}
            </span>
          )}
          <span className="truncate text-[15px] text-foreground">
            {shortName ? (
              <>
                <span className="sm:hidden">{shortName}</span>
                <span className="max-sm:hidden">{name}</span>
              </>
            ) : (
              name
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
