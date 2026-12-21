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
// Below lg the tile sits inside a pill, so it drops its own border and box
// and the pill carries the ground.
const TILE =
  "flex size-5 shrink-0 items-center justify-center lg:size-8 lg:rounded-lg lg:border lg:border-border lg:bg-white [[data-theme=dark]_&]:lg:bg-[#ededed]";

// Drawn marks take the text colour in a chip, which follows the theme, and
// the near-black ink on the desktop tile, which stays light in dark too.
const GLYPH_INK = "text-foreground lg:text-[#101114]";

export function IntegrationGrid({ tools }: { tools: IntegrationTool[] }) {
  return (
    // Below lg, under the copy: pills that wrap from the heading's edge, so
    // there is no grid to leave empty columns or a lone last item at any
    // width. From lg it sits in its half column beside the heading as the
    // two-column list.
    <ul className="flex flex-wrap gap-2 lg:grid lg:grid-cols-2 lg:gap-x-10 lg:gap-y-4">
      {tools.map(({ initials, name, logo, icon }) => (
        <li
          key={name}
          // The site's chip (the customers filter, the why-Assembly tags):
          // rounded-full, border-border on bg-background, text-sm, py-1.5.
          // In dark, a lifted grey with no outline rather than a black pill
          // ringed in grey.
          className="flex min-w-0 items-center gap-2 rounded-full border border-border bg-background py-1.5 pl-2 pr-3.5 [[data-theme=dark]_&]:border-transparent [[data-theme=dark]_&]:bg-white/[0.07] lg:gap-3 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 [[data-theme=dark]_&]:lg:bg-transparent"
        >
          {icon ? (
            <span className={`${TILE} ${GLYPH_INK}`}>{icon}</span>
          ) : logo ? (
            <span className={`${TILE} p-0.5 lg:p-1.5`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/logos/${logo}`}
                alt=""
                className="h-full w-full object-contain"
              />
            </span>
          ) : (
            <span className={`${TILE} text-[10px] leading-none ${GLYPH_INK}`}>
              {initials}
            </span>
          )}
          <span className="truncate text-sm text-foreground lg:text-[15px]">
            {name}
          </span>
        </li>
      ))}
    </ul>
  );
}
