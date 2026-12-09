import { cn } from "@/lib/utils";

const MONO = "[font-family:var(--font-diatype-mono),ui-monospace,monospace]";
const CARD = "rounded-lg bg-background p-4 md:p-5";
const LABEL = cn(MONO, "text-xs text-muted-foreground");

export interface WeekdayBar {
  day: string;
  // Share of the busiest day, from 0 to 1.
  share: number;
}

/**
 * The smaller numbers of the year as pieces of the product laid on a grey
 * panel, so each figure is shown the way it looked in Assembly rather than
 * as a chart.
 */
export function NumbersPanel({
  templates,
  weekdays,
  busiestDay,
  countries,
  longestThread,
  className,
}: {
  templates: string[];
  weekdays: WeekdayBar[];
  busiestDay: string;
  countries: string;
  longestThread: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 content-center gap-3 rounded-lg bg-[var(--surface)] p-5 sm:grid-cols-2 md:aspect-square md:gap-4 md:p-10",
        className,
      )}
    >
      <div className={cn(CARD, "sm:col-span-2")}>
        <p className={LABEL}>Most installed templates</p>
        <ol className="mt-3 divide-y divide-border">
          {templates.map((name, i) => (
            <li
              key={name}
              className="type-caption flex items-center gap-3 py-2 text-foreground"
            >
              <span className={cn(MONO, "w-5 text-xs text-muted-foreground")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {name}
            </li>
          ))}
        </ol>
      </div>

      <div className={CARD}>
        <p className={LABEL}>Busiest day</p>
        <div className="mt-4 flex h-20 items-end gap-1.5" aria-hidden>
          {weekdays.map(({ day, share }) => (
            <div key={day} className="flex flex-1 flex-col items-center gap-1.5">
              <div
                className={cn(
                  "w-full rounded-sm",
                  day === busiestDay ? "bg-foreground" : "bg-foreground/10",
                )}
                style={{ height: `${Math.round(share * 56)}px` }}
              />
              <span className={cn(MONO, "text-[10px] text-muted-foreground")}>
                {day.charAt(0)}
              </span>
            </div>
          ))}
        </div>
        <p className="type-caption mt-3 text-foreground">{busiestDay}</p>
      </div>

      <div className="flex flex-col gap-3 md:gap-4">
        <div className={CARD}>
          <p className={LABEL}>Longest build conversation</p>
          <div className="mt-3 flex flex-col gap-1.5" aria-hidden>
            <span className="h-2 w-3/4 rounded-full bg-foreground/10" />
            <span className="h-2 w-1/2 self-end rounded-full bg-foreground/20" />
            <span className="h-2 w-2/3 rounded-full bg-foreground/10" />
          </div>
          <p className="type-caption mt-3 text-foreground">{longestThread}</p>
        </div>
        <div className={CARD}>
          <p className={LABEL}>Countries</p>
          <p className="type-h4 mt-2 text-foreground">{countries}</p>
        </div>
      </div>
    </div>
  );
}
