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
  // The month told as prose, set in the article's text column above its
  // launches.
  summary?: string;
  launches: Launch[];
}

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
// Hovering a month that shipped something lifts its ticks one after another,
// so only the months that can be clicked answer the cursor.
const TICK_STAGGER_MS = 40;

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
      {/* Full bleed: the tape runs edge to edge of the window while the
          launches below keep the page's width. */}
      <nav
        aria-label="Releases by month"
        className={cn(
          "sticky z-10 ml-[calc(50%-50vw)] w-screen border-b border-border bg-background",
          BAR_OFFSET,
        )}
      >
        <div className="overflow-x-auto px-6 md:px-10">
          <ol className="flex min-w-[40rem] pt-2.5">
            {months.map(({ month, launches }, i) => {
              const hasLaunches = launches.length > 0;
              const isActive = month === active;
              // Ticks up to the month being read are inked, like tape
              // pulled out to that point.
              const isPast = i <= activeIndex;
              const stagger = (n: number) => ({
                transitionDelay: `${n * TICK_STAGGER_MS}ms`,
              });
              const label = (
                <span
                  className={cn(
                    "block pl-1 text-[13px] leading-none transition-[color,transform] duration-200",
                    hasLaunches && "group-hover:-translate-y-0.5",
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
                <span aria-hidden className="relative mt-1.5 block h-3">
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 w-px transition-[height,background-color] duration-200 ease-out motion-reduce:transition-none",
                      isActive ? "h-3" : "h-2",
                      hasLaunches &&
                        "group-hover:h-5 group-hover:bg-foreground",
                      isActive
                        ? "bg-foreground"
                        : isPast
                          ? "bg-foreground/40"
                          : "bg-foreground/15",
                    )}
                    style={stagger(0)}
                  />
                  {WEEK_TICKS.map((left, n) => (
                    <span
                      key={left}
                      className={cn(
                        "absolute bottom-0 h-1 w-px transition-[height,background-color] duration-200 ease-out motion-reduce:transition-none",
                        hasLaunches &&
                          "group-hover:h-3 group-hover:bg-foreground/60",
                        isPast ? "bg-foreground/25" : "bg-foreground/10",
                      )}
                      style={{ left: `${left}%`, ...stagger(n + 1) }}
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

      {/* No headings between months: each month's story is a paragraph in
          the article's text column, and its launches follow as images. */}
      <div ref={listRef} className="mt-14 flex flex-col gap-16 md:gap-20">
        {shipped.map(({ month, name, title, summary, launches }) => (
          <section
            key={month}
            id={monthId(month)}
            data-month={month}
            aria-label={title ? `${title}, ${name}` : name}
            className={SECTION_SCROLL_MARGIN}
          >
            {summary && (
              <div className="post-body mx-auto max-w-[40.5rem]">
                <p className="!mt-0 text-pretty">{summary}</p>
              </div>
            )}
            <LaunchList className="mt-10" launches={launches} />
          </section>
        ))}
      </div>
    </div>
  );
}
