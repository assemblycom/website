import { cn } from "@/lib/utils";

// The year-in-numbers graphics: plain column charts in the site's own type,
// each in one brand accent, sitting straight on the page.

/* A plain column chart in the site's own type: value over each bar and a
   label under the baseline. Strong bars take the chart's color and the rest
   a light tint of it, mixed into the page so it follows light and dark mode. */
type Column = { label: string; value: number; strong: boolean };

function ColumnChart({
  columns,
  color,
  scale,
  label,
  valueOnMobile,
  className,
}: {
  columns: Column[];
  color: string;
  // Headroom over the tallest bar for its value label.
  scale: number;
  label: string;
  // Which values stay visible on small screens, where they would collide.
  valueOnMobile: (index: number) => boolean;
  className?: string;
}) {
  const tint = `color-mix(in srgb, ${color} 40%, var(--background))`;
  return (
    <figure
      role="img"
      aria-label={label}
      className={cn("flex aspect-[16/9] w-full flex-col", className)}
    >
      <div aria-hidden className="flex min-h-0 flex-1 gap-1.5 md:gap-3">
        {columns.map((c, i) => (
          <div
            key={c.label}
            className="flex flex-1 flex-col items-center justify-end"
          >
            <span
              className={cn(
                "mb-1.5 text-[11px] text-muted-foreground",
                valueOnMobile(i) ? "block" : "hidden md:block",
              )}
            >
              {c.value.toLocaleString("en-US")}
            </span>
            <div
              className={cn(
                "w-full rounded-[2px]",
                // A pastel mixed into near-black turns muddy, so in dark mode
                // the quieter bars go neutral gray and only the accent has hue.
                !c.strong && "[[data-theme=dark]_&]:!bg-white/[0.14]",
              )}
              style={{
                height: `${(c.value / scale) * 100}%`,
                backgroundColor: c.strong ? color : tint,
              }}
            />
          </div>
        ))}
      </div>
      <div aria-hidden className="mt-2 flex gap-1.5 md:gap-3">
        {columns.map((c) => (
          <span
            key={c.label}
            className="flex-1 text-center text-[10px] text-muted-foreground md:text-xs"
          >
            {c.label}
          </span>
        ))}
      </div>
    </figure>
  );
}

/* Apps built: each month's running total, solid lime from the month the app
   builder opened to everyone. Monthly totals are placeholders that end on the
   published 6,700+ until the real figures are in. */
const APPS_COLOR = "#D6F990";
const APPS_BY_MONTH = [
  120, 260, 450, 640, 860, 1100, 1400, 2300, 3400, 4500, 5600, 6700,
];
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const OPENED_MONTH = 7;
const APPS_SCALE = 7800;
const APPS_COLUMNS = APPS_BY_MONTH.map((value, m) => ({
  label: MONTHS[m],
  value,
  strong: m >= OPENED_MONTH,
}));
const APPS_LAST = APPS_BY_MONTH.length - 1;

export function AppsGrowthDrawing({ className }: { className?: string }) {
  const total = APPS_BY_MONTH[APPS_LAST].toLocaleString("en-US");
  return (
    <ColumnChart
      columns={APPS_COLUMNS}
      color={APPS_COLOR}
      scale={APPS_SCALE}
      label={`Apps built on Assembly grew through the year to ${total}+, climbing faster after the app builder opened to everyone in August`}
      valueOnMobile={(i) => i === APPS_LAST}
      className={className}
    />
  );
}

/* Top templates: the most installed templates this year, the favorite in solid
   purple. The order is published; the install counts are placeholders until
   the real figures are in. */
const TEMPLATES_COLOR = "#C5B3FF";
const TOP_TEMPLATES = [
  { name: "Onboarding", value: 1840 },
  { name: "Project Tracker", value: 1260 },
  { name: "Proposals", value: 980 },
];
const TEMPLATES_SCALE = 1840;

export function TopTemplatesDrawing({ className }: { className?: string }) {
  const tint = `color-mix(in srgb, ${TEMPLATES_COLOR} 45%, var(--background))`;
  return (
    <figure
      role="img"
      aria-label="The most installed templates this year: Onboarding first, then Project Tracker and Proposals"
      className={cn("flex w-full flex-col gap-5", className)}
    >
      {/* Name and count share a line over a full-width track, so every row
          ends on the same edge and the fill alone carries the comparison. */}
      {TOP_TEMPLATES.map((t, i) => (
        <div key={t.name} aria-hidden className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-sm text-muted-foreground md:text-[15px]">
              {t.name}
            </span>
            <span className="text-xs tabular-nums text-muted-foreground md:text-[13px]">
              {t.value.toLocaleString("en-US")} installs
            </span>
          </div>
          <div className="h-5 w-full overflow-hidden rounded-[2px] bg-[var(--surface)] [[data-theme=dark]_&]:bg-white/[0.06]">
            <div
              className={cn(
                "h-full rounded-[2px]",
                i > 0 && "[[data-theme=dark]_&]:!bg-white/[0.22]",
              )}
              style={{
                width: `${(t.value / TEMPLATES_SCALE) * 100}%`,
                backgroundColor: i === 0 ? TEMPLATES_COLOR : tint,
              }}
            />
          </div>
        </div>
      ))}
    </figure>
  );
}
