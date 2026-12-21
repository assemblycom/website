/**
 * /resources: the SEO guides, moved out of /blog.
 *
 * Which posts are resources is decided in Ghost, not here: a post carrying the
 * internal tag #resources (slug `hash-resources`) lives at /resources/<slug>,
 * and every other post stays on the blog. Tagging or untagging a post in Ghost
 * moves it — page, listing, sitemap and redirect alike — with no code change.
 *
 * Kept free of server-only imports, because middleware reads it too.
 */

/** Ghost's slug for the internal tag #resources. */
export const RESOURCES_TAG = "hash-resources";

export const RESOURCES_PATH = "/resources";

/** Where a resource lives. */
export function resourcePath(slug: string): string {
  return `${RESOURCES_PATH}/${slug}`;
}

/**
 * The two sections a Ghost post can be rendered under. The page is the same
 * template either way; only the URLs it points at and the breadcrumb differ.
 */
export interface PostSection {
  /** "/blog" or "/resources". */
  path: string;
  /** The breadcrumb's first step. */
  label: string;
  /**
   * Whether the breadcrumb names the post's tag. Tag shelves are a blog
   * feature, so a resource's breadcrumb would otherwise lead back into the blog.
   */
  showCategory: boolean;
}

export const BLOG_SECTION: PostSection = {
  path: "/blog",
  label: "Blog",
  showCategory: true,
};

export const RESOURCES_SECTION: PostSection = {
  path: RESOURCES_PATH,
  label: "Resources",
  showCategory: false,
};

// ---------------------------------------------------------------------------
// The /blog/<slug> → /resources/<slug> redirect.
//
// Done in middleware rather than in the page because only middleware can set
// the status code: a page's permanentRedirect() always answers 308, and these
// moves are meant to be 301s. The page keeps a permanentRedirect() as a
// backstop for the moments this lookup can't answer (Ghost slow or down).
//
// Nothing redirects the other way. Middleware and the pages read Ghost through
// different caches, so for a moment after a tag change they can disagree about
// a post; with redirects in both directions that moment is a redirect loop.
// One direction can't loop, so a resource whose tag comes off answers 404 at
// /resources rather than pointing back at /blog.
// ---------------------------------------------------------------------------

/**
 * How long one read of the tagged slugs is trusted, per server instance. Short,
 * because the pages hear about a tag change from Ghost's webhook within
 * seconds, and this is the window in which the two can disagree.
 */
const SLUGS_TTL_MS = 60 * 1000;

/** Middleware sits in front of every blog request; Ghost must not stall it. */
const SLUGS_TIMEOUT_MS = 1500;

let held: { slugs: Set<string>; at: number } | undefined;
let pending: Promise<Set<string> | undefined> | undefined;

async function readResourceSlugs(): Promise<Set<string> | undefined> {
  const url = process.env.GHOST_API_URL ?? "https://copilot-blog.ghost.io";
  const key = process.env.GHOST_CONTENT_API_KEY;
  // Without a key the blog reads the RSS feed, which carries no internal tags,
  // so there are no resources to redirect to.
  if (!key) return undefined;
  try {
    const response = await fetch(
      `${url}/ghost/api/content/posts/` +
        `?key=${key}&limit=all&fields=slug` +
        `&filter=${encodeURIComponent(`tag:${RESOURCES_TAG}`)}`,
      { signal: AbortSignal.timeout(SLUGS_TIMEOUT_MS) },
    );
    if (!response.ok) return undefined;
    const { posts } = (await response.json()) as { posts: { slug: string }[] };
    return new Set(posts.map((post) => post.slug));
  } catch {
    return undefined;
  }
}

/**
 * The slugs tagged #resources, or undefined when Ghost can't be asked right
 * now. Cached per instance for a few minutes, and a failed read keeps serving
 * the last good answer rather than dropping every redirect.
 */
export async function getResourceSlugs(): Promise<Set<string> | undefined> {
  if (held && Date.now() - held.at < SLUGS_TTL_MS) return held.slugs;
  pending ??= readResourceSlugs().finally(() => {
    pending = undefined;
  });
  const slugs = await pending;
  if (slugs) held = { slugs, at: Date.now() };
  return slugs ?? held?.slugs;
}
