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
  // The customer's mark, when there's no case study to take it from.
  logo?: string;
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
    <ol
      className={cn(
        "overflow-hidden rounded-lg border border-border md:rounded-none md:border-x-0 md:border-b-0",
        className,
      )}
    >
      {shoutouts.map(({ company, name, quote, slug, logo = slug }) => {
        const row = (
          <>
            {/* On a phone the mark sits beside the company and person, like a
                table's first column; from md up it is its own column. Customers
                without a mark get the empty tile until their logo comes in. */}
            <span className="row-span-2 flex size-10 items-center justify-center rounded-md bg-[var(--surface)] p-1.5 text-foreground [[data-theme=dark]_&]:bg-white/[0.1] [[data-theme=dark]_&]:text-white [[data-theme=dark]_&]:ring-1 [[data-theme=dark]_&]:ring-white/[0.12] md:row-span-1">
              {logo && hasCustomerLogo(logo) && (
                <CustomerLogo slug={logo} fit />
              )}
            </span>
            <span className="type-body text-foreground">{company}</span>
            <span className="type-body text-muted-foreground transition-colors group-hover:text-foreground">
              {name}
            </span>
            <span className="type-body col-span-2 mt-3 text-muted-foreground md:col-span-1 md:mt-0">
              “{quote}”
            </span>
          </>
        );
        const grid =
          "grid grid-cols-[2.5rem_1fr] gap-x-3 gap-y-0.5 px-4 py-5 md:grid-cols-[2.5rem_1fr_1fr_1.6fr] md:gap-6 md:px-0";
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
