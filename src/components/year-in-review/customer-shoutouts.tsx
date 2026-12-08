import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CASE_STUDIES } from "@/lib/case-studies";

export interface Shoutout {
  slug: string;
  award: string;
  stat: string;
}

/**
 * The year's customers as awards. The award leads, the stat backs it up, and
 * the customer signs it off with a small headshot, so the portraits we have
 * never have to carry a large frame.
 */
export function CustomerShoutouts({
  shoutouts,
  className,
}: {
  shoutouts: Shoutout[];
  className?: string;
}) {
  return (
    <ol
      className={cn(
        "grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5",
        className,
      )}
    >
      {shoutouts.map(({ slug, award, stat }) => {
        const study = CASE_STUDIES.find((s) => s.slug === slug);
        if (!study) return null;
        return (
          <li key={slug}>
            <Link
              href={`/customers/${slug}`}
              className="group flex h-full flex-col rounded-lg bg-[var(--surface)] p-6"
            >
              <h3 className="type-h4 text-balance text-foreground">{award}</h3>
              <p className="type-body mt-2 text-pretty text-muted-foreground">
                {stat}
              </p>
              <div className="mt-auto flex items-center gap-3 pt-8">
                {study.image ? (
                  <Image
                    src={study.image}
                    alt=""
                    width={80}
                    height={80}
                    className="size-10 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="size-10 shrink-0 rounded-full bg-foreground/10"
                  />
                )}
                <span className="type-caption min-w-0 text-foreground transition-colors group-hover:text-muted-foreground">
                  {study.company}
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
