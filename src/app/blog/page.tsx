import type { Metadata } from "next";
import Link from "next/link";
import { BlogBrowser } from "@/components/blog/blog-browser";
import { PostByline } from "@/components/blog/post-byline";
import { PostCover } from "@/components/blog/post-cover";
import {
  formatPostDate,
  getCategories,
  getPosts,
  standfirst,
  toCard,
  type GhostPost,
} from "@/lib/ghost";
import { pageCount, pageFromParam, pagedSeo } from "@/lib/blog";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

/**
 * The archive as this page pages it: Ghost's own featured flag decides the
 * lead, falling back to the newest post when nothing is flagged, and the lead
 * is drawn above the grid rather than repeated inside it. Which page a ?page=
 * asks for has to be resolved against that same list, so the metadata and the
 * page agree on how many there are.
 *
 * The page number arrives as a path param, not the query: middleware serves
 * /blog?page=N from /blog/page/N, so this page never reads its query string and
 * stays cached (see src/middleware.ts).
 */
// The year in review is a page of its own rather than a Ghost post, so Ghost's
// featured flag cannot lead with it; it is pinned here instead. Set to
// undefined to hand the lead back to Ghost.
const PINNED_FEATURE: GhostPost | undefined = {
  slug: "2026-year-in-review",
  title: "The final launch of 2026",
  excerpt:
    "Our gift to you: three new features in Assembly to close out the year, plus a look back at everything you built with us in 2026.",
  author: "Marlon Misra",
  date: "2026-12-17T12:00:00.000Z",
  updatedAt: "2026-12-17T12:00:00.000Z",
  image: "/images/blog/2026-year-in-review-stars.webp",
  showToc: false,
  html: "",
};

async function archive(requested: string | undefined) {
  const posts = await getPosts();
  // The pinned post isn't in Ghost, so its byline borrows the author's photo
  // and profile from one of their Ghost posts.
  const byPinnedAuthor = posts.find(
    (post) => post.author === PINNED_FEATURE?.author,
  );
  const featured = PINNED_FEATURE
    ? {
        ...PINNED_FEATURE,
        authorImage: byPinnedAuthor?.authorImage,
        authorSlug: byPinnedAuthor?.authorSlug,
      }
    : (posts.find((post) => post.featured) ?? posts[0]);
  const inGrid = posts.filter((post) => post.slug !== featured?.slug);
  return {
    posts,
    featured,
    page: pageFromParam(requested, pageCount(inGrid.length)),
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const { page } = await archive((await params).page);
  return pageMetadata(pagedSeo(PAGE_SEO.blog, page));
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ page?: string }>;
}) {
  const [{ page: requested }, categories] = await Promise.all([
    params,
    getCategories(),
  ]);
  const { posts, featured, page } = await archive(requested);

  return (
    // The same rail the nav and the demo page run on, so the page's left edge
    // lines up with the logo above it rather than sitting inside it.
    <div className="mx-auto max-w-[1600px] px-6 pb-20 pt-12 md:px-10 md:pb-24 md:pt-16">
      <h1 className="type-display text-foreground">Blog</h1>

      {/* Page one only. The lead is the front of the archive, not a masthead
          repeated over every page of it, and on page two it would also be the
          first thing a reader landing from the paginator had to scroll past. */}
      {featured && page === 1 && (
        // The lead runs the page's full width: the cover on one side, the post's
        // own words on the other, closing on who wrote it.
        <Link
          href={`/blog/${featured.slug}`}
          // A card at every width — outlined the whole way round with the
          // corners turned, rather than a band ruled only top and bottom. In
          // dark the card takes --card at rest so it lifts off the page ground
          // rather than reading as an outline on it, and the outline drops to a
          // faint white so the fill, not the line, draws the edge. Hover steps
          // up to --muted.
          className="group mt-10 block overflow-hidden rounded-2xl border border-border transition-colors hover:bg-muted/50 md:mt-14 dark-ui:border-transparent dark-ui:bg-card dark-ui:hover:bg-muted"
        >
          {/* Stacked on a phone and a tablet, side by side from lg. The cover's
              height is nine sixteenths of its column and the copy's is however
              tall the title, standfirst and byline come out; below lg the copy is
              much the taller of the two, which either left a gap under the cover
              or, filling, cropped the artwork to close it.
              Three fifths to the cover rather than half. At an even split the
              copy ran taller than a 16:9 cover anywhere under about 1200px, and
              the difference showed as a band of matte above and below the
              artwork — 40px a side at the narrowest two-column width. Widening
              the column raises the cover's own height to meet the copy instead
              of padding it: the matte is gone from 1100px up and down to 13px at
              1024. Cropping to close the same gap was the alternative and it
              took 8% off each side, straight through the wordmark these covers
              carry. */}
          <div className="grid lg:grid-cols-[1.5fr_1fr]">
            {/* In dark the cover is inset on the card's fill: full bleed, the
                black in most covers ran straight into the page's black and only
                an outline could hold the card's edge. */}
            {/* Hidden on a tablet: stacked at that width the cover ran the
                full page wide and filled the screen before the title came into
                view. A phone keeps it, smaller, and from lg it sits beside the
                copy. */}
            <div className="md:max-lg:hidden dark-ui:p-2 dark-ui:pb-0 dark-ui:md:p-3 dark-ui:md:pb-0 dark-ui:lg:pb-3 dark-ui:lg:pr-0">
              <PostCover
                title={featured.title}
                image={featured.image}
                large
                sizes="(min-width: 1024px) 60vw, 100vw"
                // Fitted, not filled. The frame is 16:9 because that is what Ghost
                // authors covers at, but not every cover obeys it, and these carry
                // the product's wordmark — filling cropped straight through it on
                // the ones that do not. Where the cover is 16:9 this is identical
                // to filling, so nothing changes for most posts.
                // The pinned cover is artwork with no wordmark at its edges, so
                // it fills the frame instead of sitting in a matte.
                fit={
                  featured.slug === PINNED_FEATURE?.slug ? "cover" : "contain"
                }
                quality={
                  featured.slug === PINNED_FEATURE?.slug ? 100 : undefined
                }
                // 16:9 sets the frame's own height, and beside the copy it fills
                // whatever the taller of the two comes to. At the wide end the
                // cover is the taller and nothing is added; at the narrow end of
                // the two-column range the copy runs taller, and the frame takes
                // that height with the artwork matted on the card's own muted
                // ground rather than floating in white with the card's corners
                // turned around it.
                className="aspect-[16/9] w-full rounded-none bg-muted lg:h-full dark-ui:rounded-xl"
              />
            </div>

            {/* Centred against the cover, on a measure of its own: run the full
                half of a 1600 card, the standfirst was a 700px line with the
                title alone above it and the byline stranded at the bottom. */}
            <div className="flex flex-col justify-center p-6 md:p-10">
              <p className="type-eyebrow text-muted-foreground">Featured</p>
              {/* The page's lead, so it takes the scale's h2 step (28px, 36px
                  from md) rather than the h3 the grid cards below it use — at
                  h3 the title read smaller than the cover above it deserved,
                  most obviously where the card stacks and the artwork is the
                  full width of the page. The standfirst takes the lead step
                  with it. */}
              <h2 className="type-h2 mt-4 max-w-lg text-balance text-foreground">
                {featured.title}
              </h2>
              <p className="type-lead mt-4 line-clamp-3 max-w-lg text-pretty text-muted-foreground">
                {standfirst(featured)}
              </p>
              <div className="mt-8">
                <PostByline
                  author={featured.author}
                  image={featured.authorImage}
                  date={formatPostDate(featured.date)}
                />
              </div>
            </div>
          </div>
        </Link>
      )}

      <div className="mt-16 md:mt-24">
        <BlogBrowser
          posts={posts.map(toCard)}
          categories={categories}
          basePath="/blog"
          page={page}
          featuredSlug={featured?.slug}
        />
      </div>
    </div>
  );
}
