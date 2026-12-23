import type { Metadata } from "next";
import Link from "next/link";
import { PrevNextPager } from "@/components/ui/pager";
import { UpdatesHeader } from "@/components/updates/updates-header";
import { UPDATES_PER_PAGE, formatEntryDate, updatesPath } from "@/lib/updates";
import { getUpdates, renderEntry } from "@/lib/updates-content";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.updates);

// Six years of changelog is far more HTML than one page should carry, so the
// page serves a slice of it. It used to serve a YEAR, chosen from a row of year
// chips, which meant the unit of reading depended on how much happened to ship
// in 2021 — one page ran to four entries and another to thirty. A fixed count
// pages evenly, and it reads the way the archive is actually read: newest first,
// straight down, back through time.
// Each entry also has a page of its own at /updates/<slug>, which is what the
// sitemap lists; this is the stream, not the only way to reach one.

export default async function UpdatesPage({
  params,
}: {
  // From the path, not the query: middleware serves /updates?page=N from
  // /updates/page/N so this page stays cached.
  params: Promise<{ page?: string }>;
}) {
  const [{ page: requested }, posts] = await Promise.all([
    params,
    getUpdates(),
  ]);

  const total = Math.max(1, Math.ceil(posts.length / UPDATES_PER_PAGE));
  // An unknown, missing or out-of-range ?page lands on the newest rather than on
  // an empty page — the changelog's front page is always "what just shipped".
  const asked = Number(requested);
  const current =
    Number.isInteger(asked) && asked >= 1 && asked <= total ? asked : 1;
  const entries = posts.slice(
    (current - 1) * UPDATES_PER_PAGE,
    current * UPDATES_PER_PAGE,
  );

  return (
    // The same rail the nav and every other page run on, so the page's left
    // edge lines up with the logo above it. The entries below take the blog
    // post's rail-and-measure grid rather than a centred column of their own.
    <div className="mx-auto max-w-[1600px] px-6 pb-20 pt-12 md:px-10 md:pb-24 md:pt-16">
      <div>
        <UpdatesHeader />

        <ol className="mt-20">
          {entries.map((entry) => (
            // Entries are separated by space alone — no rule between them, the
            // way Notion's releases and Framer's updates both read. The date in
            // the left rail already opens each one, so the line was a second
            // marker for a boundary that was never in doubt. The 5rem/7rem it
            // used to sit inside is kept, now all of it above the entry.
            <li
              key={entry.slug}
              id={entry.slug}
              className="scroll-mt-28 pt-20 first:pt-0 md:pt-28"
            >
              <div className="lg:grid lg:grid-cols-[16rem_minmax(0,40.5rem)] lg:gap-x-[10.5rem]">
                {/* Sticky through its own entry: on the long releases the date
                    would otherwise scroll away from the section you're reading. */}
                {/* The same muted chip the customers page tags its sectors
                    with, in the mono face the site sets every date and figure
                    in. w-fit rather than inline-block: sticky needs a block-level
                    box, so the chip hugs its text without leaving the flow. */}
                {/* The date is the entry's link as well as its stamp: it is
                    the one piece of chrome every entry has, and each of these
                    now has a page of its own for a reader to share and for a
                    crawler to reach from here. */}
                <Link
                  href={`/updates/${entry.slug}`}
                  className="mb-3 block w-fit lg:sticky lg:top-28 lg:mb-0 lg:self-start"
                >
                  <time
                    dateTime={entry.date}
                    className="block whitespace-nowrap rounded-md bg-[var(--surface-2)] px-2.5 py-1.5 font-mono text-[13px] uppercase tracking-wide text-muted-foreground transition-colors hover:bg-[var(--surface-3)] hover:text-foreground [[data-theme=dark]_&]:bg-white/[0.08]"
                  >
                    {formatEntryDate(entry.date)}
                  </time>
                </Link>

                {/* The entry's Markdown, rendered to the markup .post-body in
                    globals.css styles. Each body leads with the headline
                    readers should see, so the body is the whole entry. */}
                <div
                  className="post-body updates-entry"
                  dangerouslySetInnerHTML={{ __html: renderEntry(entry.body) }}
                />
              </div>
            </li>
          ))}
        </ol>

        <PrevNextPager
          current={current}
          total={total}
          label="Changelog pages"
          hrefFor={updatesPath}
        />
      </div>
    </div>
  );
}
