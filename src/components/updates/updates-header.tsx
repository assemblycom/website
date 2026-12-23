import Link from "next/link";
import { X_URL } from "@/lib/constants";

/**
 * The changelog's masthead. The listing and each entry's own page open with
 * the same one, so an entry reached from a shared link still reads as part of
 * Updates. On an entry page the entry's title is the page's h1, so the
 * masthead steps down to a paragraph and links back to the listing.
 */
export function UpdatesHeader({
  onEntryPage = false,
}: {
  onEntryPage?: boolean;
}) {
  const title = onEntryPage ? (
    <p className="type-display text-foreground">
      <Link href="/updates" className="transition-opacity hover:opacity-70">
        Updates
      </Link>
    </p>
  ) : (
    <h1 className="type-display text-foreground">Updates</h1>
  );

  return (
    // Centred on a phone, where the title stands alone above a single column;
    // from md up it sits on the page's left edge with the entries.
    <div className="max-md:text-center">
      {title}
      <p className="type-lead mt-4 max-w-xl text-pretty text-muted-foreground max-md:mx-auto">
        Trusted by 1M+ clients and counting.
      </p>

      {/* The changelog is the one page people follow rather than visit, so it
          carries the account that posts the same releases. The site's primary
          button, as on /brand and /security. */}
      <a
        href={X_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-block rounded-full border border-transparent bg-foreground px-4 py-1.5 text-sm text-background transition-opacity hover:opacity-90 [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900"
      >
        Subscribe to updates
      </a>
    </div>
  );
}
