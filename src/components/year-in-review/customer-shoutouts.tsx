import Link from "next/link";
import { cn } from "@/lib/utils";
import { CASE_STUDIES } from "@/lib/case-studies";

export interface Shoutout {
  slug: string;
  award: string;
  stat: string;
}

/**
 * The year's customer awards as a plain ruled list: award, customer, and the
 * figure behind it.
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

  return (
    <ol className={cn("border-t border-border", className)}>
      {entries.map(({ slug, award, stat, company }) => (
        <li key={slug} className="border-b border-border last:border-b-0">
          <Link
            href={`/customers/${slug}`}
            className="group grid gap-1 py-5 md:grid-cols-[1fr_1fr_1.6fr] md:gap-6"
          >
            <span className="type-body text-foreground">{award}</span>
            <span className="type-body text-muted-foreground transition-colors group-hover:text-foreground">
              {company}
            </span>
            <span className="type-body text-muted-foreground">{stat}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
