import {
  LaunchFigure,
  type Launch,
} from "@/components/year-in-review/launch-list";

export interface CalendarMonth {
  month: string;
  // The month's full name, for its section's label.
  name: string;
  // Names the month's release when its launches are parts of one product.
  title?: string;
  // The month told as prose, set in the article's text column above its
  // launch's picture.
  summary?: string;
  launches: Launch[];
}

const monthId = (month: string) => `shipped-${month.toLowerCase()}`;

/**
 * The year's launches month by month, each month's story in the article's
 * text column followed by one picture of its lead launch, so the timeline
 * reads as part of the post. Months that shipped nothing are left out.
 */
export function YearCalendar({
  months,
  className,
}: {
  months: CalendarMonth[];
  className?: string;
}) {
  const shipped = months.filter((m) => m.launches.length > 0);

  return (
    <div className={className}>
      {/* On a phone each month's text and figure sit closer together, so a
          month reads as one unit and the gap between months does the
          separating. */}
      <div className="flex flex-col gap-12 md:gap-20">
        {shipped.map(({ month, name, title, summary, launches }) => (
          <section
            key={month}
            id={monthId(month)}
            aria-label={title ? `${title}, ${name}` : name}
          >
            <div className="mx-auto max-w-[40.5rem]">
              {summary && (
                <div className="post-body">
                  <p className="!mt-0 text-pretty">{summary}</p>
                </div>
              )}
              {launches[0] && (
                <LaunchFigure className="mt-5 md:mt-8" launch={launches[0]} />
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
