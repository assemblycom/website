import Link from "next/link";
import {
  CustomerLogo,
  hasCustomerLogo,
} from "@/components/customers/customer-logos";
import { cn } from "@/lib/utils";

export interface Shoutout {
  company: string;
  name: string;
  quote: string;
  // The customer's case study, when there is one to link to.
  slug?: string;
}

/**
 * The year's customers as a plain ruled list: company, the person, and a
 * line from them. Rows with a case study link to it.
 */
export function CustomerShoutouts({
  shoutouts,
  className,
}: {
  shoutouts: Shoutout[];
  className?: string;
}) {
  return (
    <ol className={cn("border-t border-border", className)}>
      {shoutouts.map(({ company, name, quote, slug }) => {
        const row = (
          <>
            {/* Its own column from md up, so the company names line up across
                rows with and without a mark. The site only has marks for
                customers with a case study. */}
            {/* Its own column from md up, so the company names line up across
                rows. Customers without a mark on the site yet get the empty
                tile as a placeholder until their logo comes in. */}
            <span className="mb-3 flex size-10 items-center justify-center rounded-md bg-[var(--surface)] p-1.5 text-foreground md:mb-0">
              {slug && hasCustomerLogo(slug) && (
                <CustomerLogo slug={slug} fit />
              )}
            </span>
            <span className="type-body text-foreground">{company}</span>
            <span className="type-body text-muted-foreground transition-colors group-hover:text-foreground">
              {name}
            </span>
            <span className="type-body mt-2 text-muted-foreground md:mt-0">
              {quote}
            </span>
          </>
        );
        const grid =
          "grid gap-y-0.5 py-5 md:grid-cols-[2.5rem_1fr_1fr_1.6fr] md:gap-6";
        return (
          <li key={company} className="border-b border-border last:border-b-0">
            {slug ? (
              <Link href={`/customers/${slug}`} className={cn("group", grid)}>
                {row}
              </Link>
            ) : (
              <div className={grid}>{row}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
