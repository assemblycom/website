"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  LaunchList,
  type Launch,
} from "@/components/year-in-review/launch-list";

export interface CalendarMonth {
  month: string;
  // The month's full name, for its heading in the list.
  name: string;
  // Names the month's release when its launches are parts of one product.
  title?: string;
  launches: Launch[];
}

const MONO = "[font-family:var(--font-diatype-mono),ui-monospace,monospace]";
// Matches the site nav once it has shrunk on scroll (3rem and its 1px rule
// below lg, 3.5rem above), so the bar sits flush under it.
const BAR_OFFSET = "top-[calc(3rem+1px)] lg:top-14";
const SECTION_SCROLL_MARGIN = "scroll-mt-36";
// A month counts as the one being read once its top passes this band near
// the top of the screen.
const ACTIVE_BAND = "-30% 0px -60% 0px";
// Week marks between month marks, the way a tape has minor ticks between
// numbers.
const WEEK_TICKS = [25, 50, 75];

const monthId = (month: string) => `shipped-${month.toLowerCase()}`;

/**
 * The year as a month bar that sticks under the nav while the reader scrolls
 * through every month's launches in order. Scrolling stays native: the bar
 * only marks the month in view and jumps to a month when clicked.
 */
export function YearCalendar({
  months,
  className,
}: {
  months: CalendarMonth[];
  className?: string;
}) {
  const shipped = months.filter((m) => m.launches.length > 0);
  const [active, setActive] = useState(shipped[0]?.month);
  const activeIndex = months.findIndex((m) => m.month === active);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = listRef.current?.querySelectorAll("[data-month]");
    if (!sections) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const month = (entry.target as HTMLElement).dataset.month;
            if (month) setActive(month);
          }
        }
      },
      { rootMargin: ACTIVE_BAND },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={className}>
      <nav
        aria-label="Releases by month"
        className={cn(
          "sticky z-10 -mx-6 border-b border-border bg-background px-6 md:mx-0 md:px-0",
          BAR_OFFSET,
        )}
      >
        <div className="overflow-x-auto">
          <ol className="flex min-w-[40rem] pt-2.5">
            {months.map(({ month, launches }, i) => {
              const hasLaunches = launches.length > 0;
              const isActive = month === active;
              // Ticks up to the month being read are inked, like tape pulled
              // out to that point.
              const isPast = i <= activeIndex;
              const label = (
                <span
                  className={cn(
                    "block pl-1 text-[11px] leading-none transition-colors",
                    MONO,
                    isActive
                      ? "text-foreground"
                      : hasLaunches
                        ? "text-muted-foreground group-hover:text-foreground"
                        : "text-muted-foreground/50",
                  )}
                >
                  {month}
                </span>
              );
              const ticks = (
                <span aria-hidden className="relative mt-1.5 block h-2.5">
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 w-px transition-all",
                      isActive ? "h-2.5 bg-foreground" : "h-2",
                      !isActive &&
                        (isPast ? "bg-foreground/40" : "bg-foreground/15"),
                    )}
                  />
                  {WEEK_TICKS.map((left) => (
                    <span
                      key={left}
                      className={cn(
                        "absolute bottom-0 h-1 w-px transition-colors",
                        isPast ? "bg-foreground/25" : "bg-foreground/10",
                      )}
                      style={{ left: `${left}%` }}
                    />
                  ))}
                </span>
              );
              return (
                <li key={month} className="flex-1">
                  {hasLaunches ? (
                    <a
                      href={`#${monthId(month)}`}
                      aria-current={isActive ? "true" : undefined}
                      className="group block"
                    >
                      {label}
                      {ticks}
                    </a>
                  ) : (
                    <span className="block">
                      {label}
                      {ticks}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>

      <div ref={listRef} className="mt-14 flex flex-col gap-20 md:gap-24">
        {shipped.map(({ month, name, title, launches }) => (
          <section
            key={month}
            id={monthId(month)}
            data-month={month}
            className={SECTION_SCROLL_MARGIN}
          >
            <div className="flex items-baseline gap-3">
              <h3 className="type-h3 text-foreground">{title ?? name}</h3>
              {title && (
                <span className={cn("text-xs text-muted-foreground", MONO)}>
                  {name}
                </span>
              )}
            </div>
            <LaunchList className="mt-8" launches={launches} />
          </section>
        ))}
      </div>
    </div>
  );
}
