import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  entryBodyMarkdown,
  getUpdate,
  getUpdates,
  renderEntry,
} from "@/lib/updates-content";
import { formatEntryDate } from "@/lib/updates";
import { pageMetadata } from "@/lib/seo";
import { Pager } from "@/components/ui/pager";
import { UpdatesHeader } from "@/components/updates/updates-header";

/**
 * One changelog entry, on a page of its own.
 *
 * These existed on the old site and were linked to from release notes, emails
 * and support threads, so they are URLs the web already points at. They are also
 * what sitemap-updates.xml lists: a sitemap of listing pages tells a crawler
 * where the pagination is, not where the content is.
 */

export async function generateStaticParams() {
  return (await getUpdates()).map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getUpdate(slug);
  if (!entry) return {};
  return pageMetadata({
    title: entry.title,
    description: entry.excerpt,
    path: `/updates/${entry.slug}`,
  });
}

export default async function UpdateEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entries = await getUpdates();
  const at = entries.findIndex((entry) => entry.slug === slug);
  if (at === -1) notFound();

  const entry = entries[at];
  // Newest first, so the entry before this one in the list is the later release.

  return (
    // The changelog's own rail, so an entry read on its own page sits exactly
    // where it sat on the listing.
    <article className="mx-auto max-w-[1600px] px-6 pb-20 pt-12 md:px-10 md:pb-24 md:pt-16">
      <UpdatesHeader onEntryPage />

      {/* The listing's two-column entry, kept: the date in the left rail, the
          entry on its 40.5rem measure beside it. */}
      <div className="mt-20 lg:grid lg:grid-cols-[16rem_minmax(0,40.5rem)] lg:gap-x-[10.5rem]">
        {/* The same muted mono chip the listing dates each entry with. */}
        <time
          dateTime={entry.date}
          className="mb-3 block w-fit whitespace-nowrap rounded-md bg-[var(--surface-2)] px-2.5 py-1.5 font-mono text-[13px] uppercase tracking-wide text-muted-foreground lg:sticky lg:top-28 lg:mb-0 lg:self-start [[data-theme=dark]_&]:bg-white/[0.08]"
        >
          {formatEntryDate(entry.date)}
        </time>

        <div>
          {/* The heading the entry already opened with, promoted to the page's
              own. It keeps the h2 step it renders at on the listing, so the
              same entry reads at the same size in both places. */}
          <h1 className="type-h2 text-balance text-foreground">
            {entry.title}
          </h1>

          <div
            className="post-body updates-entry mt-6"
            dangerouslySetInnerHTML={{
              __html: renderEntry(entryBodyMarkdown(entry)),
            }}
          />

          {/* The changelog is read as a stream, so an entry on its own page
              keeps the two steps along it. Same pair, same order as the
              listing's paginator: back in time on the right. */}
        </div>
      </div>

      {/* The same pager the blog uses, stepping one entry at a time, newest
          first. Outside the entry's grid, so it centres on the page as the
          blog's does rather than under the text column. */}
      <Pager
        current={at + 1}
        total={entries.length}
        label="Changelog entries"
        hrefFor={(n) => `/updates/${entries[n - 1].slug}`}
      />
    </article>
  );
}
