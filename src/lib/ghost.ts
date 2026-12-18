/**
 * The marketing blog behind /blog, out of Ghost.
 *
 * It reads one instance now. The changelog used to be a second one here — a
 * separate Ghost with its own key — and is committed to the repo instead; see
 * src/lib/updates-content.ts. What is left still takes the instance it reads as
 * an argument, because the shape is right for a CMS client and wrong to unpick
 * for the sake of one caller.
 *
 * Two ways in, picked by whether the instance has a key configured:
 *
 *   • key set — the Content API, which returns the whole archive. This is the
 *     one we want.
 *   • no key — the public RSS feed, which needs no credentials but which Ghost
 *     caps at the newest 15 posts (its /rss/2/ page 404s).
 *
 * Everything downstream reads GhostPost and neither knows nor cares which
 * instance, or which of the two transports, produced it.
 */

import { cache } from "react";
import { RESOURCES_TAG } from "@/lib/resources";

/** One Ghost instance: where it lives, and the read-only key for it if we have one. */
interface GhostSource {
  url: string;
  key?: string;
}

/** The marketing blog, behind /blog. */
const BLOG: GhostSource = {
  url: process.env.GHOST_API_URL ?? "https://copilot-blog.ghost.io",
  key: process.env.GHOST_CONTENT_API_KEY,
};

// Well under the API's 100 maximum: at 100 a page of posts came back over 5MB,
// and Next refuses to put anything over 2MB in its data cache, so every
// revalidation refetched the whole archive. Thirty keeps a page cacheable.
const API_PAGE_SIZE = 30;

// Ghost serves 15 posts per RSS page and 404s past the last one. The cap is a
// backstop against paging forever if that ever stops being true.
const MAX_PAGES = 40;

// Posts change when someone publishes, not when someone deploys, so pages
// revalidate hourly rather than being frozen into the build. The hour is the
// backstop: the Ghost publish webhook (src/app/api/revalidate-ghost)
// revalidates GHOST_CACHE_TAG, so a new post normally shows within seconds.
const REVALIDATE_SECONDS = 3600;

/** Tag on every cached Ghost read, revalidated by the publish webhook. */
export const GHOST_CACHE_TAG = "ghost";

const GHOST_CACHE = { revalidate: REVALIDATE_SECONDS, tags: [GHOST_CACHE_TAG] };

export interface GhostPost {
  /** Ghost's own "featured" flag, which decides what the index leads with. */
  featured?: boolean;
  /** Posts set to a no-TOC template in Ghost don't get a contents rail. */
  showToc: boolean;
  /** The call to action the writer put in the post, drawn beside the article. */
  cta?: PostCta;
  slug: string;
  title: string;
  /**
   * Ghost's meta title, which is the SEO title an editor writes for the search
   * result — title-cased, where the editorial `title` is sentence case. Absent
   * on the couple of posts nobody set one for, and on anything read off the RSS
   * fallback, so every use of it falls back to `title`.
   */
  seoTitle?: string;
  /** Ghost's excerpt, used as the standfirst and the card summary. */
  excerpt: string;
  /** The post's primary tag, e.g. "Announcements". Some posts carry none. */
  category?: string;
  /** That tag's slug, which is the /blog/tag/<slug> shelf the post sits on. */
  categorySlug?: string;
  author: string;
  /** Only the Content API knows the author's slug; RSS carries just a name. */
  authorSlug?: string;
  /** The author's profile picture, for the bylines on the index's cards. */
  authorImage?: string;
  /** ISO date the post was published. */
  date: string;
  /**
   * ISO date the post was last EDITED, which is what a sitemap's lastmod wants:
   * a typo fixed on a 2024 post is a reason to recrawl it, its publish date is
   * not. The RSS feed doesn't carry one, so there it falls back to `date`.
   */
  updatedAt: string;
  /** Feature image, absent on posts that have none. */
  image?: string;
  /** The post body, as Ghost renders it. */
  html: string;
  /**
   * Carries Ghost's internal #resources tag, so it lives at /resources/<slug>
   * rather than on the blog. See src/lib/resources.ts.
   */
  resource?: boolean;
}

/**
 * Ghost's own slug rule, for the RSS path: the feed carries a tag's NAME and
 * nothing else, and a tag needs a slug to have a URL. The Content API hands the
 * real slug over, so this only stands in when the key is missing.
 */
function slugifyTag(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** The pair a card needs to name its shelf and link to it. */
function withCategory(name: string | undefined) {
  return name ? { category: name, categorySlug: slugifyTag(name) } : {};
}

function unwrap(value: string | undefined): string {
  if (!value) return "";
  const cdata = value.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
  return (cdata ? cdata[1] : value).trim();
}

function tag(item: string, name: string): string | undefined {
  const match = item.match(
    new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`),
  );
  return match ? unwrap(match[1]) : undefined;
}

/**
 * Posts here open with the feature image repeated as the body's first image.
 * The page already leads with that image, so the duplicate is dropped rather
 * than shown twice. Position is what identifies it: the Content API wraps it in
 * a <figure> while the feed emits a bare <img>, and the body's copy is usually a
 * separate upload, so its src matches nothing.
 */
function dropLeadingFigure(html: string, hasFeatureImage: boolean): string {
  if (!hasFeatureImage) return html;
  const leading = html.match(/^\s*(?:<figure[\s\S]*?<\/figure>|<img[^>]*>)/);
  if (!leading || !leading[0].includes("<img")) return html;
  return html.slice(leading[0].length).trimStart();
}

// Ghost wraps every HTML card's contents in a full document. Browsers discard
// the wrapper when parsing a fragment, but it has to go before the CTA below
// can be matched cleanly.
const HTML_CARD_WRAPPER = /<\/?(?:html|head|body)>/g;

/** The call to action a post carries, as its writer worded it. */
export interface PostCta {
  title: string;
  description: string;
  /** An optional picture or clip of the product above the copy. */
  media?: PostCtaMedia;
}

export interface PostCtaMedia {
  kind: "image" | "video";
  src: string;
}

// The blog's call to action is authored as an HTML card holding a custom <cta>
// element with a title and a description. Nothing renders that element on its
// own — and <title> inside a body is hidden by every browser — so it is lifted
// out of the body here and drawn beside the article, where www.assembly.com's
// blog puts it too. The action is ours to supply: the card carries no link.
const CTA_BLOCK = /<cta>([\s\S]*?)<\/cta>/g;

function parseCta(inner: string): PostCta | undefined {
  const raw = (name: string) =>
    decodeEntities(
      inner.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? "",
    );
  const collapse = (value: string) => value.replace(/\s+/g, " ").trim();

  const title = collapse(raw("title"));
  // Writers follow the offer with their own "Get early access!" line, which the
  // card's button already says — so the description is its first line only. Cut
  // on the break rather than on a full stop: not every offer ends in one.
  const description = collapse(
    raw("description")
      .split(/\n|<br\s*\/?>/i)
      .find((line) => line.trim()) ?? "",
  );
  // A writer adds <image>url</image> or <video>url</video> to show the product
  // above the pitch; without one the card stays text only.
  const video = collapse(raw("video"));
  const image = collapse(raw("image"));
  const media: PostCtaMedia | undefined = video
    ? { kind: "video", src: video }
    : image
      ? { kind: "image", src: image }
      : undefined;
  return title || description ? { title, description, media } : undefined;
}

/**
 * The emoji Ghost's writers decorate a post with — at the head of a comparison
 * table's columns, on every item of a pros and cons list. The site draws those
 * in its own type, where a coloured glyph is the loudest thing on the page and
 * the words beside it already carry the meaning.
 *
 * Text between tags only, so an emoji inside an attribute — a URL, an alt — is
 * left alone.
 */
const EMOJI =
  /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*\uFE0F?/gu;

/**
 * Colours a paste brought with it, dropped so the text follows the theme.
 *
 * Copying a table out of Google Docs writes `color:#000000` onto every run of
 * text. An inline style outranks the stylesheet, so that black survives into
 * dark mode and the cell goes black-on-black — the reader sees empty rows where
 * a comparison should be. The same paste pins a few cells to white, which is
 * the identical bug facing the other way and is unreadable in light mode today.
 *
 * Only `color` and `background-color` go. Everything else the paste carried —
 * its font, its size, its weight — is left exactly as it is: those are wrong in
 * their own way, but they are legible, and changing them would redraw twenty
 * posts in both themes rather than fix the one thing that is broken.
 *
 * Declarations are matched by name after splitting, not by pattern, so
 * `border-color` and `text-decoration-color` are not caught by their endings.
 */
const PINNED_COLOUR = new Set(["color", "background-color"]);

function dropPastedColours(html: string): string {
  return html.replace(
    /(\s)style="([^"]*)"/gi,
    (match, space: string, declarations: string) => {
      const kept = declarations
        .split(";")
        .filter((declaration) => {
          const name = declaration.slice(0, declaration.indexOf(":"));
          return !PINNED_COLOUR.has(name.trim().toLowerCase());
        })
        .join(";");
      if (kept === declarations) return match;
      // A style attribute holding nothing but colours goes with them, rather
      // than staying behind as style="" on every span in the table.
      return kept.replace(/^[\s;]+|[\s;]+$/g, "")
        ? `${space}style="${kept}"`
        : "";
    },
  );
}

/**
 * A stylesheet pasted into a post, dropped so the post keeps the site's design.
 *
 * One post arrived with a `<style>` block styling its comparison table: a fixed
 * white background, a navy header band, uppercase semibold column names, its
 * own blue and green, a drop shadow, Inter. Every one of those is a decision
 * the blog's table design already makes differently, and the fixed white meant
 * the table stayed a bright panel in the middle of a dark page.
 *
 * Removing it is not only a design fix. A `<style>` element in a post body is
 * unscoped CSS on our page: that one happened to use its own class names, but a
 * paste written with `td` or `a` selectors would restyle the article around it.
 * Editorial content should not be able to reach the stylesheet at all.
 *
 * The markup keeps its now-inert class names — harmless, and leaving them means
 * the fix is one deletion rather than a rewrite of somebody's table.
 */
function dropPastedStylesheets(html: string): string {
  return html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
}

export function stripEmoji(html: string): string {
  return html.replace(/>([^<]+)</g, (match, text: string) => {
    const stripped = text.replace(EMOJI, "");
    if (stripped === text) return match;
    // The gap the emoji left: leading space at the head of a cell or list item,
    // and the double space where one sat mid-sentence.
    const cleaned = stripped
      .replace(/^(?:\s|&nbsp;)+/, "")
      .replace(/(?:\s|&nbsp;){2,}/g, " ");
    return `>${cleaned}<`;
  });
}

/**
 * The first row of a pasted table, promoted to a real header.
 *
 * A table pasted out of Google Docs carries no header: every cell in it is a
 * `td` and there is no `thead`, so none of the header styling the blog's tables
 * are designed around can reach the row naming the columns. The reader gets a
 * "Pros / Cons" line set as ordinary copy, with no fill and no rule marking it
 * as the header of anything, sitting above rows that look exactly like it. The
 * same post's hand-authored tables get the fill and the alignment, so the two
 * read as different components when they are the same table.
 *
 * The paste also centres its header text and sets it at 700, both inline on
 * elements INSIDE the cell, which outrank the stylesheet's own alignment and
 * weight because those target the cell itself. Those two declarations go, on
 * the header row only. `dropPastedColours` takes a deliberately narrow view of
 * a paste's styling — a font or a size is wrong but legible, and rewriting it
 * would redraw every post — and this keeps to that: it is the two declarations
 * that stop a header from reading as a header, in the one row that is a header.
 *
 * Only a table with no `th` of its own is touched, so a hand-authored table is
 * never reinterpreted. Promotion assumes the first row names the columns, which
 * is what a pasted table's first row is in every one on the blog today.
 */
const PASTED_HEADER_STYLES = new Set(["text-align", "font-weight"]);

function promotePastedTableHeaders(html: string): string {
  return html.replace(/<table\b[\s\S]*?<\/table>/gi, (table) => {
    if (/<th[\s>]/i.test(table)) return table;

    const firstRow = /<tr\b[^>]*>[\s\S]*?<\/tr>/i.exec(table);
    if (!firstRow || !/<td[\s>]/i.test(firstRow[0])) return table;

    const header = firstRow[0]
      .replace(/<(\/?)td\b/gi, "<$1th")
      .replace(/\sstyle="([^"]*)"/gi, (_match, decls: string) => {
        const kept = decls
          .split(";")
          .filter((decl) => {
            const name = decl.split(":")[0]?.trim().toLowerCase();
            return name && !PASTED_HEADER_STYLES.has(name);
          })
          .join(";");
        return kept.trim() ? ` style="${kept}"` : "";
      });

    const rest = table.replace(firstRow[0], "");
    const thead = `<thead>${header}</thead>`;
    // Before the body rather than inside it: a thead nested in a tbody is
    // invalid, and the browser would hoist it back out on its own terms.
    if (/<tbody\b/i.test(rest)) {
      return rest.replace(/<tbody\b/i, `${thead}<tbody`);
    }
    // No tbody, so the rows are direct children — the header goes after the
    // opening tag, and after a colgroup where the paste wrote one.
    return rest.replace(
      /<table\b[^>]*>(?:\s*<colgroup\b[\s\S]*?<\/colgroup>)?/i,
      (open) => `${open}${thead}`,
    );
  });
}

/**
 * A qualifier a writer put in a column's name — "Starting price (billed
 * annually)" — moved out from under the header and set as a note beneath the
 * table. In a column about 150px wide the parenthetical is what forces the name
 * onto a second line, and it qualifies every figure in the column rather than
 * the name of it. The note carries the writer's own words, so the prices keep
 * the context that they are annual-billing rates, and a star on the column's
 * name points at it, so the line under the table reads as that column's
 * footnote rather than a stray caption.
 */
function noteMark(index: number): string {
  return "*".repeat(index + 1);
}

function liftHeaderNotes(html: string): string {
  return html.replace(/<table[\s\S]*?<\/table>/gi, (table) => {
    const notes: string[] = [];

    const lifted = table.replace(
      /(<th\b[^>]*>)([\s\S]*?)(<\/th>)/gi,
      (match, open: string, inner: string, close: string) => {
        const found = /^([\s\S]*?)\s*\(([^()<>]+)\)\s*$/.exec(inner);
        if (!found) return match;
        const [, name, note] = found;
        if (!name.trim()) return match;
        const text = note.trim();
        if (!notes.includes(text)) notes.push(text);
        const mark = noteMark(notes.indexOf(text));
        return `${open}${name.trim()}<span class="table-note-mark">${mark}</span>${close}`;
      },
    );

    if (!notes.length) return table;
    const note = notes
      .map(
        (text, index) =>
          `<span class="table-note-mark">${noteMark(index)}</span>${text[0].toUpperCase()}${text.slice(1)}`,
      )
      .join(" ");
    return `${lifted}<p class="table-note">${note}</p>`;
  });
}

/**
 * Emphasis Ghost put around punctuation or a space alone, unwrapped. Writers
 * bold a label and the editor takes the colon — or the space after it — with
 * them, which leaves a lone dark speck mid-sentence; one post carries
 * twenty-one. Only ever matches runs with no letters or digits in them.
 */
export function unboldPunctuation(html: string): string {
  return html.replace(/<strong>([\s:;,.!?\u2013\u2014-]*)<\/strong>/g, "$1");
}

/**
 * A quote's attribution, lifted out of the quote body. Writers author it as a
 * dashed line after a break, which leaves the speaker reading as one more line
 * of what they said. As a footer the page can set it apart, and the name is
 * marked up on its own so it need not be styled like the source beside it.
 */
function markQuoteAttribution(html: string): string {
  return html.replace(
    /<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/g,
    (_match, inner: string) => {
      const body = inner.replace(
        /<br\s*\/?>\s*[—–-]\s*([^<]+?)\s*$/,
        (_line, credit: string) => {
          const [name, ...source] = credit.split(",");
          const from = source.join(",").trim();
          return `<footer><cite>${name.trim()}</cite>${from ? `, ${from}` : ""}</footer>`;
        },
      );
      return `<blockquote>${body}</blockquote>`;
    },
  );
}

/**
 * Whitespace that a writer left inside a link, moved out of it. Ghost's editor
 * readily swallows the space before a link into the anchor, and an underline
 * drawn under a leading space reads as a stray tick ahead of the word.
 */
function trimLinkEdges(html: string): string {
  return html
    .replace(/(<a\b[^>]*>)(\s+)/g, "$2$1")
    .replace(/(\s+)(<\/a>)/g, "$2$1");
}

/**
 * Ghost's video card ships its own player — a row of buttons, two range inputs
 * and a playback-rate control — that only works with Ghost's own stylesheet and
 * script, neither of which this site loads. Left alone it renders as raw browser
 * chrome stacked under the video. The dead controls come out and the video keeps
 * the browser's own, which is the one player here that works.
 *
 * Autoplaying videos are left as they are: those are decorative loops, and
 * controls on them would be the only chrome on the page nobody asked for.
 */
function nativeVideoControls(html: string): string {
  return html
    .replace(/<div class="kg-video-overlay"[\s\S]*?<\/figure>/g, "</figure>")
    .replace(
      /<video(?![^>]*\bautoplay\b)(?![^>]*\bcontrols\b)/g,
      "<video controls",
    );
}

const NO_TOC_TEMPLATE = /no-?toc|without-?toc/i;

/** The post body as the page renders it, plus what the page needs to know. */
function withBody(
  rawHtml: string,
  hasFeatureImage: boolean,
): { html: string; cta?: PostCta } {
  let cta: PostCta | undefined;
  const cleaned = markSpecLines(
    markLeadInParagraphs(
      unboldPunctuation(
        markQuoteAttribution(
          trimLinkEdges(dropLeadingFigure(rawHtml, hasFeatureImage)),
        ),
      ),
    ),
  );

  const html = nativeVideoControls(
    liftHeaderNotes(
      promotePastedTableHeaders(
        stripEmoji(dropPastedColours(dropPastedStylesheets(cleaned))),
      ),
    ),
  )
    .replace(HTML_CARD_WRAPPER, "")
    // A post authored with two cards still gets one; the first is the one the
    // writer led with.
    .replace(CTA_BLOCK, (_match, inner: string) => {
      cta ??= parseCta(inner);
      return "";
    });

  return { html, cta };
}

function parseItems(xml: string): GhostPost[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  return items.flatMap((item) => {
    const link = tag(item, "link");
    const title = tag(item, "title");
    if (!link || !title) return [];

    // The feed's <link> is the Ghost URL; only its last path segment is ours.
    const slug = link.replace(/\/+$/, "").split("/").pop() as string;
    const published = tag(item, "pubDate");
    const image = item.match(/<media:content[^>]*url="([^"]+)"/)?.[1];

    return [
      {
        slug,
        title: withoutTitleEmoji(title),
        excerpt: tag(item, "description") ?? "",
        ...withCategory(tag(item, "category")),
        author: tag(item, "dc:creator") ?? "Assembly",
        date: published
          ? new Date(published).toISOString()
          : new Date(0).toISOString(),
        // The feed carries no edit date, so publication is the best it can do.
        updatedAt: published
          ? new Date(published).toISOString()
          : new Date(0).toISOString(),
        image,
        // The feed carries neither the featured flag nor the template, so an
        // RSS-backed post gets the defaults: a contents rail, and no claim to
        // the index's lead slot.
        showToc: true,
        ...withBody(tag(item, "content:encoded") ?? "", Boolean(image)),
      },
    ];
  });
}

async function fetchFromRss(source: GhostSource): Promise<GhostPost[]> {
  const posts: GhostPost[] = [];

  for (let page = 1; page <= MAX_PAGES; page++) {
    const url =
      page === 1 ? `${source.url}/rss/` : `${source.url}/rss/${page}/`;
    const response = await fetch(url, {
      next: GHOST_CACHE,
    });
    // Ghost 404s the page after the last one, which is how the feed ends.
    if (!response.ok) break;

    const parsed = parseItems(await response.text());
    if (parsed.length === 0) break;
    posts.push(...parsed);
  }

  return posts;
}

/**
 * Strips emoji from a post title.
 *
 * The CMS lets an author end a headline with a pictograph, which the site's own
 * type never uses — it reads as a stray glyph in the h1, in the card, in the
 * tab title and in the social card alike. Cleaned at the source rather than per
 * surface, so no surface can be the one that forgot.
 *
 * Symbol and pictograph ranges only. Punctuation, dashes and quotes live below
 * these blocks and are left alone.
 */
export function withoutTitleEmoji(title: string): string {
  return title
    .replace(
      /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu,
      "",
    )
    .replace(/\s+/g, " ")
    .trim();
}

interface ContentApiPost {
  slug: string;
  title: string;
  excerpt?: string;
  custom_excerpt?: string;
  meta_title?: string | null;
  html?: string;
  feature_image?: string | null;
  published_at?: string;
  updated_at?: string;
  featured?: boolean;
  custom_template?: string | null;
  primary_tag?: { name: string; slug: string } | null;
  tags?: { slug: string }[];
  primary_author?: {
    name: string;
    slug: string;
    profile_image?: string | null;
  } | null;
}

export interface GhostAuthor {
  slug: string;
  name: string;
  bio?: string;
  image?: string;
  postCount: number;
}

/**
 * The slugs carrying the internal #resources tag, asked for by filter rather
 * than read off each post's tag list, so the answer does not depend on whether
 * Ghost includes internal tags in a post's `tags`. Read alongside the archive
 * and cached the same way.
 *
 * Any failure, HTTP or network or a malformed body, returns an empty set and
 * the tag list below still applies, so the worst case is a resource showing on
 * the blog for an hour, never the blog going down.
 */
async function fetchResourceSlugs(
  source: GhostSource,
  key: string,
): Promise<Set<string>> {
  try {
    const response = await fetch(
      `${source.url}/ghost/api/content/posts/` +
        `?key=${key}&limit=all&fields=slug` +
        `&filter=${encodeURIComponent(`tag:${RESOURCES_TAG}`)}`,
      { next: GHOST_CACHE },
    );
    if (!response.ok) {
      console.error(`Ghost #resources request returned ${response.status}`);
      return new Set();
    }
    const { posts } = (await response.json()) as {
      posts: { slug: string }[];
    };
    return new Set(posts.map((post) => post.slug));
  } catch (error) {
    // A lookup on the side must never be what takes the archive down: the
    // root layout awaits the post list on every page.
    console.error("Ghost #resources request failed", error);
    return new Set();
  }
}

async function fetchFromContentApi(
  source: GhostSource,
  key: string,
): Promise<GhostPost[]> {
  const posts: GhostPost[] = [];
  const resources = await fetchResourceSlugs(source, key);

  for (let page = 1; page <= MAX_PAGES; page++) {
    const url =
      `${source.url}/ghost/api/content/posts/` +
      `?key=${key}&limit=${API_PAGE_SIZE}&page=${page}` +
      // The id is a tiebreaker, not a preference. Paging an unstable sort is
      // lossy: two posts published in the same second sat either side of a page
      // boundary, and the archive came back with one of them twice and the
      // other not at all.
      `&include=tags,authors&order=published_at%20desc%2Cid%20desc`;

    const response = await fetch(url, {
      next: GHOST_CACHE,
    });
    if (!response.ok) {
      // A bad key shouldn't take the page down: fall back to the public feed
      // and say why in the build log.
      console.error(
        `Ghost Content API returned ${response.status}; falling back to RSS`,
      );
      return fetchFromRss(source);
    }

    const { posts: batch } = (await response.json()) as {
      posts: ContentApiPost[];
    };
    if (!batch?.length) break;

    posts.push(
      ...batch.map((post) => ({
        featured: post.featured,
        showToc: !NO_TOC_TEMPLATE.test(post.custom_template ?? ""),
        slug: post.slug,
        title: withoutTitleEmoji(post.title),
        seoTitle: post.meta_title
          ? withoutTitleEmoji(post.meta_title)
          : undefined,
        excerpt: post.custom_excerpt ?? post.excerpt ?? "",
        category: post.primary_tag?.name,
        categorySlug: post.primary_tag?.slug,
        author: post.primary_author?.name ?? "Assembly",
        authorSlug: post.primary_author?.slug,
        authorImage: post.primary_author?.profile_image ?? undefined,
        date: post.published_at ?? new Date(0).toISOString(),
        updatedAt:
          post.updated_at ?? post.published_at ?? new Date(0).toISOString(),
        image: post.feature_image ?? undefined,
        resource:
          resources.has(post.slug) ||
          Boolean(post.tags?.some((tag) => tag.slug === RESOURCES_TAG)),
        ...withBody(post.html ?? "", Boolean(post.feature_image)),
      })),
    );

    if (batch.length < API_PAGE_SIZE) break;
  }

  return posts;
}

// `next build` renders every page on the site, and every page asks for the post
// list (the nav's featured post), so the build keeps one list for the whole run
// rather than re-reading and re-parsing the archive per page.
//
// A running server must not: a module-level copy outlives the request, so a
// warm instance would hand a regenerated page the list it read hours ago and
// neither the hourly refresh nor the publish webhook would reach it. There,
// React's cache() shares one list per request, and Next's data cache (which the
// webhook revalidates) decides how fresh it is.
const IS_BUILD = process.env.NEXT_PHASE === "phase-production-build";
const buildCache = new Map<string, Promise<GhostPost[]>>();

/**
 * One post per slug, keeping the first.
 *
 * The Content API is ordered so it can't repeat itself, but the RSS fallback
 * has no order parameter to fix, and a repeated slug is not a cosmetic fault:
 * it duplicates a <loc> in the sitemap and collides with itself as a React key.
 */
function bySlug(posts: GhostPost[]): GhostPost[] {
  const seen = new Set<string>();
  return posts.filter((post) => {
    if (seen.has(post.slug)) return false;
    seen.add(post.slug);
    return true;
  });
}

function fetchFrom(source: GhostSource): Promise<GhostPost[]> {
  return (
    source.key ? fetchFromContentApi(source, source.key) : fetchFromRss(source)
  ).then(bySlug);
}

const fetchPerRequest = cache(fetchFrom);

function getFrom(source: GhostSource): Promise<GhostPost[]> {
  if (!IS_BUILD) return fetchPerRequest(source);
  let pending = buildCache.get(source.url);
  if (!pending) {
    pending = fetchFrom(source);
    buildCache.set(source.url, pending);
  }
  return pending;
}

/**
 * The blog's posts: everything in Ghost except the #resources posts, which
 * live at /resources instead. Every blog surface reads this — the index, the
 * tag shelves, the author pages, the nav's featured post, sitemap-blog.xml — so
 * a resource drops out of all of them at once rather than being listed twice.
 */
export async function getPosts(): Promise<GhostPost[]> {
  return (await getFrom(BLOG)).filter((post) => !post.resource);
}

export async function getPost(slug: string): Promise<GhostPost | undefined> {
  return (await getPosts()).find((post) => post.slug === slug);
}

/** The #resources posts, behind /resources, newest first. */
export async function getResources(): Promise<GhostPost[]> {
  return (await getFrom(BLOG)).filter((post) => post.resource);
}

export async function getResource(
  slug: string,
): Promise<GhostPost | undefined> {
  return (await getResources()).find((post) => post.slug === slug);
}

/** Just enough of a post to name it and link to it. */
export type PostRef = { slug: string; title: string };

/**
 * The newest post Ghost has flagged "featured" — what the nav's Resources panel
 * closes on.
 *
 * Falls back to the newest post when nothing is flagged, so the strip is never
 * an empty row: an editor forgetting the flag should cost the panel its "here is
 * the latest thing" line, not leave a gap in the chrome. Returns only the slug
 * and the title because the consumer is a client component — a whole PostCard
 * would serialise every field of the post into the payload of every page.
 */
export async function getFeaturedPost(): Promise<PostRef | null> {
  const posts = await getPosts();
  const post = posts.find((p) => p.featured) ?? posts[0];
  return post ? { slug: post.slug, title: post.title } : null;
}

/** A tag as the filter strip and the /blog/tag/<slug> route both need it. */
export interface Category {
  name: string;
  slug: string;
}

/** Every tag in use, in the order the newest post carrying it appears. */
export async function getCategories(): Promise<Category[]> {
  const posts = await getPosts();
  const bySlug = new Map<string, Category>();
  for (const post of posts) {
    if (!post.category || !post.categorySlug) continue;
    if (!bySlug.has(post.categorySlug)) {
      bySlug.set(post.categorySlug, {
        name: post.category,
        slug: post.categorySlug,
      });
    }
  }
  return [...bySlug.values()];
}

/** The posts on one tag's shelf, newest first like every other list here. */
export async function getPostsByCategory(slug: string): Promise<GhostPost[]> {
  return (await getPosts()).filter((post) => post.categorySlug === slug);
}

/**
 * What a card needs, and nothing else. The index would otherwise serialise
 * every post's full body into the page payload just to render a grid of
 * summaries — several megabytes of article HTML the browser never displays.
 */
export type PostCard = Omit<GhostPost, "html">;

export function toCard({ html: _html, ...card }: GhostPost): PostCard {
  return card;
}

interface ContentApiAuthor {
  slug: string;
  name: string;
  bio?: string | null;
  profile_image?: string | null;
  count?: { posts: number };
}

/**
 * The people who write the blog. Only the Content API exposes them, so without
 * a key there are no author pages — the bylines simply stay unlinked.
 */
async function fetchAuthors(): Promise<GhostAuthor[]> {
  if (!BLOG.key) return [];

  const response = await fetch(
    `${BLOG.url}/ghost/api/content/authors/` +
      `?key=${BLOG.key}&limit=all&include=count.posts`,
    { next: GHOST_CACHE },
  );
  if (!response.ok) {
    console.error(`Ghost authors request returned ${response.status}`);
    return [];
  }

  const { authors } = (await response.json()) as {
    authors: ContentApiAuthor[];
  };
  return (
    authors
      .map((author) => ({
        slug: author.slug,
        name: author.name,
        bio: author.bio ?? undefined,
        image: author.profile_image ?? undefined,
        postCount: author.count?.posts ?? 0,
      }))
      // Ghost seeds every site with a staff account that has never written
      // anything; an author page for one would be an empty page.
      .filter((author) => author.postCount > 0)
  );
}

// Kept for the whole build, per request at runtime, for the reason getFrom is.
let buildAuthors: Promise<GhostAuthor[]> | undefined;
const authorsPerRequest = cache(fetchAuthors);

function allAuthors(): Promise<GhostAuthor[]> {
  if (!IS_BUILD) return authorsPerRequest();
  buildAuthors ??= fetchAuthors();
  return buildAuthors;
}

/**
 * The blog's authors. Ghost's count covers every post, the #resources ones
 * included, so each author's resources are taken off it: the count is what
 * their /blog/author page lists. An author left with nothing on the blog has
 * no page, the same rule as Ghost's never-posted staff account.
 */
export async function getAuthors(): Promise<GhostAuthor[]> {
  const [authors, resources] = await Promise.all([
    allAuthors(),
    getResources(),
  ]);
  const moved = new Map<string, number>();
  for (const post of resources) {
    if (post.authorSlug) {
      moved.set(post.authorSlug, (moved.get(post.authorSlug) ?? 0) + 1);
    }
  }
  return authors
    .map((author) => ({
      ...author,
      postCount: author.postCount - (moved.get(author.slug) ?? 0),
    }))
    .filter((author) => author.postCount > 0);
}

export async function getAuthor(
  slug: string,
): Promise<GhostAuthor | undefined> {
  return (await getAuthors()).find((author) => author.slug === slug);
}

export async function getPostsByAuthor(slug: string): Promise<GhostPost[]> {
  return (await getPosts()).filter((post) => post.authorSlug === slug);
}

export function formatPostDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Rough minutes to read, from the rendered body's word count. */
export function readingTime(post: GhostPost): number {
  const words = post.html.replace(/<[^>]+>/g, " ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

/**
 * The lead card's standfirst. Ghost's excerpt is often a single line, which
 * leaves the featured column looking unfinished beside a full-bleed cover, so a
 * short one is topped up from the post's own opening paragraph.
 */
const MIN_STANDFIRST = 90;
const MAX_STANDFIRST = 170;

export function standfirst(post: GhostPost): string {
  if (post.excerpt.length >= MIN_STANDFIRST) return post.excerpt;

  // Openings are often a single short line, so paragraphs are taken in order
  // until there is enough of one to read as a standfirst.
  let text = "";
  for (const [, inner] of post.html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const paragraph = decodeEntities(inner.replace(/<[^>]+>/g, ""))
      .replace(/\s+/g, " ")
      .trim();
    if (!paragraph) continue;
    text = text ? `${text} ${paragraph}` : paragraph;
    if (text.length >= MIN_STANDFIRST) break;
  }

  if (text.length <= post.excerpt.length) return post.excerpt;
  if (text.length <= MAX_STANDFIRST) return text;

  // Cut on a sentence where the opening runs long, and on a word where it
  // holds no full stop inside the budget.
  const window = text.slice(0, MAX_STANDFIRST);
  const sentence = window.lastIndexOf(". ");
  if (sentence > MIN_STANDFIRST) return window.slice(0, sentence + 1);
  return `${window.slice(0, window.lastIndexOf(" "))}…`;
}

/**
 * The handful Ghost emits: named basics plus numeric references. Some of it
 * arrives double-encoded (`&amp;nbsp;`), so the pass repeats until the string
 * stops changing, bounded so a pathological input can't spin.
 */
function decodeEntities(html: string): string {
  let out = html;
  for (let pass = 0; pass < 3; pass++) {
    const next = decodeOnce(out);
    if (next === out) break;
    out = next;
  }
  return out;
}

function decodeOnce(html: string): string {
  return html
    .replace(/&#(\d+);/g, (_, code: string) =>
      String.fromCharCode(Number(code)),
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) =>
      String.fromCharCode(parseInt(code, 16)),
    )
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

export interface PostFaq {
  question: string;
  answerHtml: string;
}

/**
 * Splits a post's trailing FAQ off the body. Ghost authors it as a "Frequently
 * asked questions" h2 followed by an h3 per question, which reads as a wall of
 * headings; pulled out, it can be rendered as the accordion the rest of the
 * site uses. The heading itself stays out of both halves — the page draws it,
 * keeping the id the contents list points at.
 */
export function splitFaq(html: string): {
  body: string;
  faqs: PostFaq[];
  headingId: string;
} {
  const heading = /<h2([^>]*)>\s*Frequently asked questions\s*<\/h2>/i.exec(
    html,
  );
  if (!heading) return { body: html, faqs: [], headingId: "" };

  const id = /id="([^"]*)"/i.exec(heading[1])?.[1] ?? "";
  const tail = html.slice(heading.index + heading[0].length);
  // A later h2 would mean the FAQ isn't the last section; leave it in the body
  // rather than swallowing what follows it.
  if (/<h2[\s>]/i.test(tail)) return { body: html, faqs: [], headingId: "" };

  const faqs: PostFaq[] = [];
  const question = /<h3[^>]*>([\s\S]*?)<\/h3>/gi;
  let match = question.exec(tail);
  while (match) {
    const next = question.exec(tail);
    const text = decodeEntities(match[1].replace(/<[^>]+>/g, ""))
      .replace(/\s+/g, " ")
      .trim();
    const answerHtml = tail
      .slice(match.index + match[0].length, next ? next.index : undefined)
      .trim();
    if (text && answerHtml) faqs.push({ question: text, answerHtml });
    match = next;
  }

  if (!faqs.length) return { body: html, faqs: [], headingId: "" };
  return { body: html.slice(0, heading.index), faqs, headingId: id };
}

/**
 * Lifts a pull quote that sits directly under an image to above it.
 *
 * A quote placed right after a figure reads as that image's caption — the eye
 * takes the two as one unit, and the attribution below it looks like a credit
 * line. Ahead of the image it reads as what it is: a voice interrupting the
 * prose, with the screenshot as the thing it is talking about.
 *
 * Positional, not keyed to a post: the fix is the same wherever the pattern
 * appears, and it is a pattern an editor can reintroduce in the CMS at any time.
 */
export function quotesAboveFigures(html: string): string {
  return html.replace(
    // The figure body is written so it cannot contain a </figure> of its own.
    // A plain lazy [\s\S]*? backtracks past the first close tag looking for a
    // blockquote, so one quote lifted itself above four figures and two
    // headings — everything from the section's first image onward.
    /(<figure\b[^>]*>(?:(?!<\/figure>)[\s\S])*<\/figure>)(\s*)(<blockquote\b[^>]*>(?:(?!<\/blockquote>)[\s\S])*<\/blockquote>)/gi,
    (_whole, figure: string, gap: string, quote: string) =>
      `${quote}${gap}${figure}`,
  );
}

/**
 * Ghost writes `sizes="(min-width: 720px) 720px"` on every body image, sized for
 * its own theme's column. Ours is wider, so the browser was picking a candidate
 * off the srcset for a 720px slot and the page stretched it — soft on any
 * screen, softer on a retina one. The slot the page actually draws is passed in
 * here instead.
 */
export function withImageSizes(html: string, sizes: string): string {
  return html.replace(/<img\b[^>]*>/g, (tag) =>
    /\ssizes\s*=/i.test(tag)
      ? tag.replace(/\ssizes\s*=\s*("[^"]*"|'[^']*')/i, ` sizes="${sizes}"`)
      : tag.replace(/<img\b/i, `<img sizes="${sizes}"`),
  );
}

export interface PostHeading {
  id: string;
  text: string;
  /** The section's h3s, which the contents rail opens under the current one. */
  children?: PostHeading[];
}

// Headings that only announce a summary. Dropping the marker leaves the half
// that names the section.
const SUMMARY_MARKER =
  /^(tl;?dr|at a glance|quick comparison|quick look|in short)[:.]?$/i;

// The pitch half of a ranked heading ("Softr: Best for client portals from
// existing data") — the rail lists the tool, not the case for it.
const BEST_FOR = /^best\s+for\b/i;

// The two halves of a heading, however the writer joined them.
const SPLIT = /(?::\s+|\s+[\u2013\u2014]\s+|\s+-\s+)/;

// What a contents entry should read as: long enough to name the section, short
// enough to scan down. Over this a label gets one cut, never a second.
const TARGET_MAX_WORDS = 6;
const MIN_HEAD_WORDS = 3;

// A trailing phrase that qualifies the label rather than naming it, and a word
// the label must not be left ending on when one is cut away.
const TAIL_CONNECTOR =
  /^(than|that|who|which|so|because|when|while|without|using|needing|for|with|from|into|inside|in|on|at|by)$/i;
const WEAK_TAIL_END =
  /^(is|are|was|were|be|been|being|help|helps|and|or|the|a|an|to|of|your|you|it|its|their)$/i;

function words(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Whether a heading frames the post rather than naming a section of it: the
 * TL;DR and the comparison table Ghost's writers open a ranked post with. Both
 * are titled after the post — sometimes in the post's own words, sometimes in a
 * rewording of them, which is why the marker after the colon counts too.
 */
function framesPost(text: string, title: string): boolean {
  const split = text.indexOf(": ");
  if (split < 0) return false;
  return (
    SUMMARY_MARKER.test(text.slice(split + 2).trim()) ||
    words(title).startsWith(words(text.slice(0, split)))
  );
}

// The rail lists a ranked post's tools in order already, so the numbers Ghost
// puts on their headings only repeat what the list shape says.
function withoutRank(text: string): string {
  return text.replace(/^\d+\.\s+/, "");
}

/**
 * The -ing form of a verb, for turning a heading's question into the thing the
 * section does: "How to choose the right tool" → "Choosing the right tool".
 * Same word, one form along — the rail never introduces a word the heading
 * didn't already carry.
 */
function gerund(verb: string): string | null {
  let v = verb.toLowerCase();
  if (!/^[a-z]+$/.test(v)) return null;
  // "How I researched and tested …" is the same verb in the past; back to the
  // stem first, or it comes out "researcheding".
  if (v.endsWith("ed") && v.length > 4) {
    const stem = v.slice(0, -2);
    v = /([^aeiou])\1$/.test(stem) ? stem.slice(0, -1) : stem;
  }
  if (v.endsWith("ie")) return `${v.slice(0, -2)}ying`;
  if (/(?:ee|oe|ye)$/.test(v)) return `${v}ing`;
  if (v.endsWith("e")) return `${v.slice(0, -1)}ing`;
  if (v.length <= 5 && /[^aeiou][aeiou][^aeiouwxyh]$/.test(v)) {
    return `${v}${v.slice(-1)}ing`;
  }
  return `${v}ing`;
}

function capitalize(value: string): string {
  return value ? value[0].toUpperCase() + value.slice(1) : value;
}

function wordCount(value: string): number {
  return value.split(/\s+/).filter(Boolean).length;
}

/**
 * A heading asked as a question, restated as the section it names. Each shape is
 * matched on its own rather than by stripping the first word, because dropping
 * "Which" off "Which tool should you choose?" leaves a sentence fragment where
 * dropping the whole frame leaves the subject.
 */
function dropQuestion(label: string): string {
  let m: RegExpExecArray | null;
  if ((m = /^how to ([a-z]+)\b(.*)$/i.exec(label))) {
    const verb = gerund(m[1]);
    if (verb) return capitalize(verb) + m[2];
  }
  if ((m = /^how i ([a-z]+)(?: and ([a-z]+))?\s.*/i.exec(label))) {
    const first = gerund(m[1]);
    const second = m[2] ? gerund(m[2]) : null;
    if (first) return capitalize(first) + (second ? ` and ${second}` : "");
  }
  if (
    (m = /^(?:which|what) (.+?) should you (?:choose|pick|use)$/i.exec(label))
  ) {
    return capitalize(m[1]);
  }
  if ((m = /^why (.+)$/i.exec(label))) return capitalize(m[1]);
  if ((m = /^what(?:'s|\u2019s| is| are) (.+)$/i.exec(label))) {
    if (wordCount(m[1]) >= 2) return capitalize(m[1]);
  }
  return label;
}

/**
 * Brings an over-long label back toward the target by dropping what qualifies it
 * — the second half of a colon heading, then one trailing phrase. One cut only:
 * cutting again on the next connector along takes "8 best tools for building
 * custom apps" down to "8 best tools", which loses more than the word saves. A
 * heading with nothing safe to drop is left as the writer set it.
 */
function trimTail(label: string): string {
  let out = label;

  if (wordCount(out) > TARGET_MAX_WORDS) {
    const at = out.search(SPLIT);
    if (at > 0) {
      const lead = out.slice(0, at).trim();
      if (wordCount(lead) >= 2) out = lead;
    }
  }

  if (wordCount(out) > TARGET_MAX_WORDS) {
    const parts = out.split(/\s+/);
    let cut = -1;
    for (let i = MIN_HEAD_WORDS; i < parts.length - 1; i++) {
      if (TAIL_CONNECTOR.test(parts[i].replace(/,$/, ""))) cut = i;
    }
    if (cut > 0) {
      const head = parts.slice(0, cut);
      const last = head[head.length - 1].replace(/[,.]$/, "");
      if (head.length >= MIN_HEAD_WORDS && !WEAK_TAIL_END.test(last)) {
        out = head.join(" ").replace(/,$/, "");
      }
    }
  }

  return out;
}

/**
 * A heading as the contents rail lists it. The rail keeps the rank Ghost's
 * writers number a ranked post with, drops the half of a heading that pitches
 * rather than names, and states a question as its answer — trimming what is
 * already in the heading, never wording it afresh.
 */
function headingLabel(text: string, title: string): string {
  const rank = /^\d+\.\s+/.exec(text)?.[0] ?? "";
  let label = text.slice(rank.length).trim().replace(/\?+$/, "").trim();

  const at = label.search(SPLIT);
  if (at > 0) {
    const separator = SPLIT.exec(label.slice(at))?.[0] ?? "";
    const lead = label.slice(0, at).trim();
    const rest = label.slice(at + separator.length).trim();
    // Either half can be the throwaway one: the pitch and the summary marker
    // follow the colon, but "TL;DR: Which alternative should you choose?" opens
    // with it.
    if (rest && (BEST_FOR.test(rest) || SUMMARY_MARKER.test(rest)))
      label = lead;
    else if (SUMMARY_MARKER.test(lead)) label = rest;
    else if (framesPost(label, title)) label = capitalize(rest);
  }

  label = dropQuestion(label.replace(/\?+$/, "").trim());
  return rank + trimTail(label);
}

/**
 * What the contents rail lists: every h2 the page draws, under a label short
 * enough to scan. A ranked post opens with a TL;DR and then a comparison table,
 * both titled after the post itself — the first stands for the top of the post
 * and the rest only say it again, so only the first is listed.
 */
export function postContents(
  headings: PostHeading[],
  title: string,
): PostHeading[] {
  const listed = new Set<string>();
  let framingListed = false;

  return headings.flatMap((heading) => {
    const full = withoutRank(heading.text);
    if (framesPost(full, title)) {
      if (framingListed) return [];
      framingListed = true;
    }

    const label = headingLabel(heading.text, title);
    if (!listed.has(words(label))) {
      listed.add(words(label));
      return [{ ...heading, text: label }];
    }

    // Two sections can also shorten to the same name — a post that weighs
    // Assembly twice — and those need their full headings to stay apart.
    listed.add(words(full));
    return [{ ...heading, text: full }];
  });
}

const TLDR = /\btl;?\s?dr\b/i;
// What the rail calls a TL;DR once the picks carry the list's own name: the
// plain word for it, rather than shorthand a reader has to decode.
const SUMMARY_LABEL = "Summary";
const RANKED = /^\d+\.\s/;
// The unranked runners-up a listicle closes its picks on ("Special mentions",
// "Honorable mentions"), which belong to the list as much as the numbered ones.
const MENTIONS = /\bmentions\b/i;

/**
 * The desktop rail's version of a listicle's contents: the ranked picks nested
 * under the heading that opens them (the "Quick comparison" in front of the
 * first pick), in page order, instead of standing as siblings of the sections
 * around them. The picks become that entry's subsections, so their own h3s stay
 * out of the rail and it keeps to two levels.
 *
 * The opening heading and the TL;DR name the same list ("11 best AI app
 * builders"), so once the group carries that name the TL;DR entry is named
 * "Summary" instead. Posts
 * without a ranked run, or with nothing in front of it, come back unchanged.
 */
export function groupRankedSections(
  contents: PostHeading[],
  headings: PostHeading[],
  title: string,
): PostHeading[] {
  const raw = new Map(headings.map((heading) => [heading.id, heading.text]));
  const isRanked = (entry: PostHeading) => RANKED.test(raw.get(entry.id) ?? "");

  const firstRaw = headings.findIndex(isRanked);
  const opener = headings[firstRaw - 1];
  const first = contents.findIndex(isRanked);
  if (firstRaw < 1 || first === -1) return contents;

  let end = first;
  while (end < contents.length && isRanked(contents[end])) end++;
  if (end < contents.length && MENTIONS.test(raw.get(contents[end].id) ?? ""))
    end++;

  const group: PostHeading = {
    id: opener.id,
    text: headingLabel(opener.text, title),
    children: contents.slice(first, end).map(({ id, text }) => ({ id, text })),
  };
  return [...contents.slice(0, first), group, ...contents.slice(end)].flatMap(
    (entry) => {
      if (entry === group) return [entry];
      if (entry.id === opener.id) return [];
      if (TLDR.test(raw.get(entry.id) ?? ""))
        return [{ ...entry, text: SUMMARY_LABEL }];
      return [entry];
    },
  );
}

/**
 * Ghost's HTML has no ids on its headings, so the contents rail has nothing to
 * point at. This adds one per h2 and h3 and returns the h2s with their h3s
 * nested, in one pass so the ids the page renders and the ids the rail links
 * to cannot drift.
 */
export function withHeadingIds(html: string): {
  html: string;
  headings: PostHeading[];
} {
  const headings: PostHeading[] = [];
  const used = new Set<string>();

  const out = html.replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/g,
    (match, tag: string, attrs: string, inner: string) => {
      // Entities have to be decoded here: the body renders this markup as HTML,
      // but the contents list renders the same text as a plain string, where an
      // undecoded `&#x27;` or `&amp;nbsp;` shows up verbatim.
      const text = decodeEntities(inner.replace(/<[^>]+>/g, ""))
        .replace(/\s+/g, " ")
        .trim();
      if (!text) return match;

      // A subsection title repeats across sections ("Pricing" under every
      // tool), so its id carries its section's to stay readable and unique.
      const parent = tag === "h3" ? headings.at(-1) : undefined;
      if (tag === "h3" && !parent) return match;

      const slug =
        text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || "section";
      const base = parent ? `${parent.id}-${slug}` : slug;
      // Two headings can share a title; the suffix keeps the anchors distinct.
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);

      if (parent) (parent.children ??= []).push({ id, text });
      else headings.push({ id, text });
      // Ghost sometimes ships its own id on a heading. Keeping both would emit
      // two id attributes, and the browser honours the first — so the contents
      // link, which points at ours, would jump nowhere.
      const kept = attrs.replace(/\s*id\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
      return `<${tag} id="${id}"${kept}>${inner}</${tag}>`;
    },
  );

  return { html: out, headings };
}

// A paragraph whose entire content is one <strong> — "Here's what I looked at:"
// over a list, which writers reach for in more than half the archive. Trailing
// whitespace and Ghost's &nbsp; are allowed inside the closing tag; anything
// else after the strong means the bold is a lead-in to a sentence and the
// paragraph is ordinary copy.
// The bold run may not cross its own closing tag or the paragraph's end:
// unbounded, a "Pro:" label at the head of one paragraph matched through to the
// next all-bold line pages later and marked everything between as a lead-in.
const ALL_BOLD_PARAGRAPH =
  /<p\b([^>]*)>\s*<(strong|b)\b[^>]*>((?:(?!<\/(?:strong|b)>|<\/p>)[\s\S])*)<\/\2>(?:&nbsp;|\s)*<\/p>/gi;

// A spec line — "Framework: Golang/Gin", "Libraries: AmplifyJS, … Deprecating:
// MaterialUI". A bold label ending in a colon and then the value, which may run
// to a couple of lines and carry its own emphasis or a link. The colon inside
// the bold is what separates these from a paragraph that merely opens on a bold
// phrase; the length cap is what separates them from a paragraph of prose that
// happens to open on one — past about a line and a half it is a sentence.
const SPEC_LINE =
  /<p\b([^>]*)>\s*<(strong|b)\b[^>]*>([^<]{1,32}:)<\/\2>((?:(?!<\/p>)[\s\S]){0,160})<\/p>/gi;

/**
 * Flags the label-and-value lines that run under a heading.
 *
 * Ghost has no list for these, so writers set each one as its own paragraph and
 * they come out a full paragraph apart — read as four unrelated sentences rather
 * than as one small table. Marked here and closed up in CSS, which keeps them
 * paragraphs for anything reading the document and a block for anyone reading
 * the page.
 */
export function markSpecLines(html: string): string {
  return html.replace(
    SPEC_LINE,
    (_match, attrs: string, _tag: string, label: string, value: string) =>
      `<p${attrs} class="spec-line"><strong>${label}</strong>${value}</p>`,
  );
}

/**
 * Flags the paragraphs that are bold from end to end.
 *
 * Emphasis on this site is carried by ink rather than weight, because PP Mori's
 * 500 is a semibold. That works on a phrase inside a sentence and fails on a
 * whole line: the paragraph lifts from the body's 78% to full foreground and
 * reads as a colour that arrived by accident, not as emphasis. Marked here and
 * set back to the body's colour in CSS, so the line these writers use to
 * introduce a list is a line of the article again.
 */
export function markLeadInParagraphs(html: string): string {
  return html.replace(
    ALL_BOLD_PARAGRAPH,
    (_match, attrs: string, _tag: string, inner: string) =>
      `<p${attrs} class="lead-in"><strong>${inner}</strong></p>`,
  );
}

// A listicle's "top picks" arrive from Ghost as a bare numbered list of names,
// which reads as an afterthought above a long guide. When every item names one
// of the post's own sections, it is a ranking with a destination per row, so it
// renders as a table whose names jump to their review. Any other list is left
// alone: a list that doesn't map onto the headings is prose, not a ranking.
const MIN_PICKS = 3;
const LEADING_RANK = /^\d+\.\s+/;

function pickKey(text: string): string {
  return text.replace(LEADING_RANK, "").trim().toLowerCase();
}

export function picksAsTable(html: string, headings: PostHeading[]): string {
  const sections = headings.map((h) => ({ id: h.id, key: pickKey(h.text) }));

  return html.replace(/<ol>([\s\S]*?)<\/ol>/g, (match, inner: string) => {
    // The cell keeps Ghost's own (already escaped) markup; only the match
    // against the headings needs the plain text.
    const items = [...inner.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => ({
      html: m[1].replace(/<[^>]+>/g, "").trim(),
      text: decodeEntities(m[1].replace(/<[^>]+>/g, ""))
        .replace(/\s+/g, " ")
        .trim(),
    }));
    // Only a flat list of plain names qualifies; nested lists or extra markup
    // mean the author wrote something richer than a ranking.
    if (items.length < MIN_PICKS) return match;
    if (inner.replace(/<li>[\s\S]*?<\/li>/g, "").trim()) return match;

    // "OneDrive" in the list, "OneDrive for Business" as the heading.
    const rows = items.map((item) => ({
      html: item.html,
      section: item.text
        ? sections.find((s) => s.key.startsWith(pickKey(item.text)))
        : undefined,
    }));
    if (rows.some((r) => !r.section)) return match;

    const body = rows
      .map(
        (r, i) =>
          `<tr><td>${i + 1}</td><td><a href="#${r.section!.id}">${r.html}</a></td></tr>`,
      )
      .join("");
    return `<table class="picks-table"><thead><tr><th>#</th><th>Tool</th></tr></thead><tbody>${body}</tbody></table>`;
  });
}

// A comparison table names each tool as a link to its homepage, so the row's
// own link says whose logo to show. Google's favicon service serves any
// vendor's mark at a known size, where a hand-kept set would miss the next
// guide's tools.
const TOOL_LOGO_SIZE = 64;
const TOOL_NAME_CELL =
  /<td>(\s*)<a href="(https?:\/\/[^"]+)">([\s\S]*?)<\/a>(\s*)<\/td>/;

function toolLogo(href: string): string {
  // A writer's typo in the link must cost the row its logo, not the page.
  let domain: string;
  try {
    domain = new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
  if (!domain) return "";
  return `<img class="tool-logo" src="https://www.google.com/s2/favicons?domain=${domain}&amp;sz=${TOOL_LOGO_SIZE}" alt="" width="20" height="20" loading="lazy">`;
}

export function logosInToolTables(html: string): string {
  return html.replace(/<table>[\s\S]*?<\/table>/g, (table) =>
    table.replace(
      /<tr>(\s*)(<td>[\s\S]*?<\/td>)/g,
      (row, space: string, cell: string) => {
        const m = cell.match(TOOL_NAME_CELL);
        if (!m) return row;
        const [, before, href, name, after] = m;
        return `<tr>${space}<td>${before}<a href="${href}">${toolLogo(href)}${name}</a>${after}</td>`;
      },
    ),
  );
}

// A pros-and-cons table marks each point with a small check or cross, so the
// two columns read as for and against at a glance rather than as two runs of
// grey text. The marks are decoration: the column headers already say which
// side a point is on.
const PROS_CONS_TABLE =
  /<table>(\s*<thead>\s*<tr>\s*<th>\s*Pros\s*<\/th>\s*<th>\s*Cons\s*<\/th>[\s\S]*?)<\/table>/gi;

export function markProsAndCons(html: string): string {
  return html.replace(PROS_CONS_TABLE, (_, inner: string) => {
    const body = inner.replace(
      /<tr>(\s*)<td>([\s\S]*?)<\/td>(\s*)<td>([\s\S]*?)<\/td>/g,
      (_row, a: string, pro: string, b: string, con: string) =>
        `<tr>${a}${point(pro, "pro")}${b}${point(con, "con")}`,
    );
    return `<table class="pros-cons">${body}</table>`;
  });
}

function point(content: string, side: "pro" | "con"): string {
  if (!content.trim()) return "<td></td>";
  return `<td><div class="pros-cons-point"><span class="pros-cons-mark" data-side="${side}" aria-hidden="true"></span><span>${content.trim()}</span></div></td>`;
}

// A guide's TL;DR (its heading, the line under it and the ranked list) is set
// as one tinted card, so the at-a-glance answer reads as a unit apart from the
// prose around it. Only the first <ol> after the heading joins (or the picks
// table it became, since picksAsTable runs first), and only when no other
// section starts first.
const TLDR_SECTION =
  /(<h2[^>]*>(?:(?!<\/h2>)[\s\S])*?TL;?DR(?:(?!<\/h2>)[\s\S])*<\/h2>)([\s\S]*?(?:<\/ol>|<table class="picks-table">[\s\S]*?<\/table>))/i;

export function tldrAsCard(html: string): string {
  return html.replace(TLDR_SECTION, (match, heading: string, body: string) =>
    /<h[23][\s>]/.test(body)
      ? match
      : `<div class="tldr-card">${heading}${body}</div>`,
  );
}

// Splits a section heading's rank ("2. Zendesk") into its own span so the guide
// layout can set the number back from the name. Text-only: the contents rail
// reads the heading's text, which is unchanged.
export function withHeadingRanks(html: string): string {
  return html.replace(
    /(<h[234][^>]*>)(\s*)(\d{1,2}\.)\s+/g,
    '$1$2<span class="heading-rank">$3</span> ',
  );
}

// Writers set a table's disclaimer ("*Pricing correct as of …") as an italic
// paragraph of its own after the table's note, which reads as a stray line of
// body copy in a different voice. Directly after a table note, a starred
// paragraph that is all emphasis folds into that note as one footnote line.
// The star goes: no cell in these tables carries one for it to point at.
// The note and the footnote read as one run of sentences rather than a list.
function asSentence(text: string): string {
  const trimmed = text.trim();
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

export function footnotesAsTableNotes(html: string): string {
  return html.replace(
    /<p class="table-note">([\s\S]*?)<\/p>(\s*(?:<!--[\s\S]*?-->\s*)*)<p>\s*(\*?)\s*<em>\s*(\*?)([\s\S]*?)<\/em>\s*<\/p>/g,
    (
      match,
      note: string,
      between: string,
      before: string,
      inside: string,
      text: string,
    ) =>
      before || inside
        ? `<p class="table-note">${asSentence(note)} ${text.trim()}</p>${between}`
        : match,
  );
}

// Marks the bold label a paragraph opens with ("Pro:", "Best for:") so the guide
// layout can keep its weight while quieting bold elsewhere in running prose.
export function markParagraphLabels(html: string): string {
  return html.replace(
    /<p>(\s*)<strong>([^<]{1,40}?)(:\s*<\/strong>|<\/strong>\s*:)/g,
    '<p>$1<strong class="label">$2$3',
  );
}

// Past this the opening is a real argument in several steps, which keeps its
// paragraph breaks; under it, the breaks just chop one short opening into lines.
const LEAD_MERGE_MAX_CHARS = 700;

// A paragraph short enough to be one or two sentences: what the writers split
// a thought into, rather than a step in an argument.
const SHORT_PARAGRAPH_CHARS = 240;
const PLAIN_PARAGRAPH = /<p>(?!\s*<(?:strong|b)\b)((?:(?!<\/p>)[\s\S])*)<\/p>/;

/**
 * The same join as the opening's, anywhere in a guide: two or more plain
 * paragraphs in a row, each a sentence or two, become one paragraph while the
 * result stays short. The writers break after nearly every sentence, which
 * set a section out as a column of one-liners. Paragraphs that open on a bold
 * label ("Pro:") or carry a class (a lead-in over a list) are left as they are.
 */
export function mergeShortParagraphs(html: string): string {
  const run = new RegExp(`(?:${PLAIN_PARAGRAPH.source}\\s*){2,}`, "g");
  return html.replace(run, (block) => {
    const parts = [...block.matchAll(new RegExp(PLAIN_PARAGRAPH, "g"))].map(
      (m) => m[1].trim(),
    );
    const plain = (part: string) => part.replace(/<[^>]+>/g, "");
    const short = parts.every(
      (part) => plain(part).length <= SHORT_PARAGRAPH_CHARS,
    );
    const total = plain(parts.join(" ")).length;
    if (!short || total > LEAD_MERGE_MAX_CHARS) return block;
    const trailing = /\s*$/.exec(block)?.[0] ?? "";
    return `<p>${parts.join(" ")}</p>${trailing}`;
  });
}

/**
 * The writers open a guide with two or three one-sentence paragraphs (what it
 * is, how I tested, what follows). Set apart they read as separate notes before
 * the piece starts; run together they are the one opening paragraph they are.
 * Only plain paragraphs before the first heading are joined, and only while
 * the result stays short.
 */
export function mergeLeadParagraphs(html: string): string {
  const lead = html.match(
    /^(\s*(?:<!--[\s\S]*?-->\s*)*)((?:<p>[\s\S]*?<\/p>\s*)+)/,
  );
  if (!lead) return html;
  const paragraphs = [...lead[2].matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) =>
    m[1].trim(),
  );
  const text = paragraphs.join(" ");
  if (
    paragraphs.length < 2 ||
    text.replace(/<[^>]+>/g, "").length > LEAD_MERGE_MAX_CHARS
  ) {
    return html;
  }
  return lead[1] + `<p>${text}</p>` + html.slice(lead[0].length);
}
