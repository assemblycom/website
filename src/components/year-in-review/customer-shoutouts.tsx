import Link from "next/link";
import { cn } from "@/lib/utils";
import { CASE_STUDIES } from "@/lib/case-studies";
import { CustomerLogo } from "@/components/customers/customer-logos";

export interface Shoutout {
  slug: string;
  award: string;
  stat: string;
}

const MONO = "[font-family:var(--font-diatype-mono),ui-monospace,monospace]";

// The rules are the 1px gaps between cells showing the border colour through,
// so a short last row needs blank cells to keep its gaps from reading as a bar.
// One count per breakpoint, since the row length changes with the columns.
function blanksFor(count: number, columns: number) {
  return (columns - (count % columns)) % columns;
}

/**
 * The year's customers as an index of wordmarks: each cell numbered, the logo
 * large in the middle and the award under it, ruled like a contents page.
 */
export function CustomerShoutouts({
  shoutouts,
  className,
}: {
  shoutouts: Shoutout[];
  className?: string;
}) {
  const entries = shoutouts.flatMap((shoutout) => {
    const study = CASE_STUDIES.find((s) => s.slug === shoutout.slug);
    return study ? [{ ...shoutout, company: study.company }] : [];
  });
  const blanksAtTwo = blanksFor(entries.length, 2);
  const blanksAtThree = blanksFor(entries.length, 3);
  const blanks = Math.max(blanksAtTwo, blanksAtThree);

  return (
    <ol
      className={cn(
        "grid gap-px border-y border-border bg-border sm:grid-cols-2 md:grid-cols-3",
        className,
      )}
    >
      {entries.map(({ slug, award, stat, company }, i) => (
        <li key={slug} className="bg-background">
          <Link
            href={`/customers/${slug}`}
            className="group relative flex h-full min-h-80 flex-col items-center px-6 pb-8 pt-16 text-center md:min-h-96"
          >
            <span
              className={cn(
                MONO,
                "absolute left-4 top-4 text-xs text-muted-foreground",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="sr-only">{company}</span>
            <span className="flex flex-1 items-center justify-center">
              <span className="block h-14 w-48 text-foreground transition-colors group-hover:text-muted-foreground md:h-16 md:w-56">
                <CustomerLogo slug={slug} surface="var(--background)" fit />
              </span>
            </span>
            <h3 className="type-body mt-8 text-balance text-foreground">
              {award}
            </h3>
            <p className="type-caption mt-1 max-w-[22rem] text-pretty text-muted-foreground">
              {stat}
            </p>
          </Link>
        </li>
      ))}
      {Array.from({ length: blanks }, (_, i) => (
        <li
          key={`blank-${i}`}
          aria-hidden
          className={cn(
            "hidden bg-background",
            i < blanksAtTwo && "sm:block",
            i < blanksAtThree ? "md:block" : "md:hidden",
          )}
        />
      ))}
    </ol>
  );
}
