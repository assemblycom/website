import "server-only";

import { readdirSync } from "node:fs";
import { join } from "node:path";
import {
  DOCS_URL,
  PROPOSAL_CREATOR_PATH,
  PROPOSAL_PATH,
  SITE_URL,
  IS_LIVE_SITE,
} from "@/lib/constants";
import { CASE_STUDIES } from "@/lib/case-studies";
import { getComparisons } from "@/lib/comparisons";
import { getAppTemplates, getListedEmbeds } from "@/lib/contentful";
import { getDefinitions } from "@/lib/definitions";
import { getFeaturePages } from "@/lib/features";
import { getAuthors, getCategories, getPosts, getResources } from "@/lib/ghost";
import { RESOURCES_PATH, resourcePath } from "@/lib/resources";
import { getOpenRoles } from "@/lib/careers";
import { getSolutions } from "@/lib/solutions";
import { getVisibleTemplates } from "@/lib/visible-templates";
import { updatesPath } from "@/lib/updates";
import { getUpdates } from "@/lib/updates-content";
import { tagPath } from "@/lib/blog";
import { LEGACY_REDIRECTS } from "@/lib/redirects";

/**
 * One source of truth for every URL this site publishes, grouped the way the
 * sitemaps are split.
 *
 * The XML sitemaps and the HTML sitemap at /sitemap both read from here, which
 * is the point: two lists of "every page on the site", maintained separately,
 * drift within a release. A new page reaches all of them or none of them.
 */

export interface SitemapUrl {
  /** Site-relative path, e.g. "/pricing". */
  path: string;
  /** ISO date. */
  lastModified: string;
  /** How this URL is titled in the HTML sitemap. */
  title: string;
}

export interface SitemapGroup {
  /** The child sitemap's filename, e.g. "sitemap-blog.xml". */
  file: string;
  /** Section heading in the HTML sitemap. */
  heading: string;
  urls: SitemapUrl[];
}

// Routes that exist but are never listed — in any sitemap, XML or HTML.
// Everything else under src/app is picked up automatically, so a new page can't
// be forgotten; it can only be left out deliberately, here, with a reason.
const EXCLUDED = new Set<string>([
  // Personalized, sent to one person. Also noindex in its own metadata.
  PROPOSAL_PATH,
  // Internal tool that writes those proposals.
  PROPOSAL_CREATOR_PATH,
  // Personalized per workspace and reached from a badge or a shared post, not
  // from search. Both are noindex in their own metadata.
  "/powered-by",
  "/built-by",
  // An internal contact sheet of the template cover mocks. Unlisted and
  // noindex; it exists to look at while designing, not to be found.
  "/covers",
  // The hero test's rewrite targets, which serve the homepage's own content
  // under /hero-variant/<arm>. findStaticRoutes already skips them for being a
  // dynamic segment, so this is belt and braces — but the day somebody adds a
  // page at /hero-variant itself, six duplicates of the homepage should not be
  // what reaches the sitemap.
  //
  // The usual partner to this entry — `robots: { index: false }` on the page —
  // is deliberately ABSENT here, and must stay absent. Metadata is resolved for
  // the route that renders, not the URL that was asked for, and middleware
  // rewrites `/` to this route: a noindex on it is served on the homepage to
  // every enrolled visitor, Googlebot included. Nothing is lost by leaving it
  // off, because middleware also redirects a direct hit here back to `/`, so
  // there is no reachable URL for a crawler to index. See the page's own
  // comment in src/app/hero-variant/[arm]/page.tsx.
  "/hero-variant",
  // The `?v=` review links' rewrite target, the same case as /hero-variant.
  "/home-version",
]);

// /about is finished but held on staging, where it redirects to the homepage in
// production — listing a URL that only redirects is what Search Console reports
// as a soft 404. Comes out of here when the page goes live.
if (IS_LIVE_SITE) EXCLUDED.add("/about");

// Static routes that a content sitemap already owns. They are real, indexable
// pages — they just belong in one sitemap rather than two, and findStaticRoutes
// would otherwise hand them to sitemap-main.xml as well.
const OWNED_BY_CONTENT_SITEMAP = new Set<string>([
  // updatesUrls() lists the changelog, page one included.
  "/updates",
  // resourceUrls() lists the resources index with its posts.
  RESOURCES_PATH,
]);

// Set at BUILD time by next.config.ts, not read at request time: it stands in as
// lastmod for the hand-shipped pages, which is exactly right — a static page
// changes when the site is deployed and at no other moment.
const BUILD_TIME = process.env.BUILD_TIME ?? new Date(0).toISOString();

const APP_DIR = join(process.cwd(), "src", "app");

/**
 * Walks src/app and returns every statically-routable page path. Dynamic
 * segments are skipped and enumerated from their source data instead, since
 * that's the only place that knows every slug.
 *
 * Only ever called from a force-static route: src/ isn't shipped to the lambda,
 * so this must run at build time.
 */
function findStaticRoutes(dir = APP_DIR, route = ""): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });
  const hasPage = entries.some(
    (e) => e.isFile() && /^page\.(tsx|ts|jsx|js|mdx)$/.test(e.name),
  );
  const routes = hasPage ? [route || "/"] : [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const name = entry.name;
    // [slug] — data-driven, handled below.
    if (name.startsWith("[")) continue;
    // @modal slots, _private folders, and route handlers aren't pages. A folder
    // whose name ends in .xml is a route handler too (the sitemaps themselves).
    if (
      name.startsWith("@") ||
      name.startsWith("_") ||
      name === "api" ||
      name.endsWith(".xml")
    ) {
      continue;
    }
    // (group) folders organize files without adding a URL segment.
    const nested = name.startsWith("(") ? route : `${route}/${name}`;
    routes.push(...findStaticRoutes(join(dir, name), nested));
  }
  return routes;
}

/**
 * Slug words that carry their own casing, because sentence case gets them
 * wrong and a reader notices: "/ai-app-builder" was titled "Ai app builder"
 * and "/legal/ai-policy" was "Ai policy".
 *
 * Only words that are genuinely initialisms belong here — this runs on every
 * static route, so anything added is applied everywhere that word appears in a
 * slug.
 */
const SLUG_INITIALISMS = new Map([["ai", "AI"]]);

/** Turns "/solutions/accounting-client-portal" into "Accounting client portal". */
function titleFromPath(path: string): string {
  if (path === "/") return "Home";
  const last = path.split("/").filter(Boolean).pop() ?? path;
  // Sentence case: the first word takes a capital, the rest stay lowercase —
  // except an initialism, which keeps its own form wherever it falls.
  return last
    .split("-")
    .map((word, i) => {
      const initialism = SLUG_INITIALISMS.get(word);
      if (initialism) return initialism;
      return i === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word;
    })
    .join(" ");
}

/**
 * The hand-shipped pages, plus the data-driven ones whose content lives in the
 * repo or in Contentful rather than in Ghost: solutions, features, comparisons,
 * customers, jobs. The embed pages have a sitemap of their own.
 *
 * Build-time only — it walks the filesystem. See findStaticRoutes.
 */
export async function mainUrls(): Promise<SitemapUrl[]> {
  const [solutions, features, comparisons, roles] = await Promise.all([
    getSolutions(),
    getFeaturePages(),
    getComparisons(),
    getOpenRoles(),
  ]);

  const at = (path: string, title = titleFromPath(path)): SitemapUrl => ({
    path,
    lastModified: BUILD_TIME,
    title,
  });

  const pages = findStaticRoutes()
    .filter(
      (path) => !EXCLUDED.has(path) && !OWNED_BY_CONTENT_SITEMAP.has(path),
    )
    .sort();

  return [
    ...pages.map((path) => at(path)),
    ...CASE_STUDIES.map((s) => at(`/customers/${s.slug}`, s.company)),
    // Pages that carry their own noindex are left out: listing a URL that tells
    // crawlers to ignore it is a contradiction, and Search Console reports it
    // as one.
    ...solutions
      .filter((s) => !s.noIndex)
      .map((s) => at(`/solutions/${s.slug}`, s.seo.title)),
    ...features
      .filter((f) => !f.noIndex)
      .map((f) => at(`/${f.slug}`, f.seo.title)),
    ...comparisons
      .filter((c) => !c.noIndex)
      .map((c) => at(`/comparison/${c.slug}`, c.seo.title)),
    // Only roles that are open AND written up here: an Ashby-only role has no
    // page of ours to list, and a closed one redirects to /jobs.
    ...roles
      .filter((role) => role.slug)
      .map((role) => at(`/jobs/${role.slug}`, role.title)),
  ];
}

/** /templates/[slug] — published Contentful entries, hidden ones excluded. */
export async function templateUrls(): Promise<SitemapUrl[]> {
  const [templates, entries] = await Promise.all([
    getVisibleTemplates(),
    getAppTemplates(),
  ]);
  // Contentful's own sys.updatedAt per slug. A committed template with no CMS
  // entry behind it falls back to the deploy, which is when its copy last moved.
  const edited = new Map(
    entries.map((entry) => [entry.slug, entry.updatedAt ?? BUILD_TIME]),
  );
  return templates.map((template) => ({
    path: `/templates/${template.slug}`,
    lastModified: edited.get(template.slug) ?? BUILD_TIME,
    title: template.title,
  }));
}

/**
 * /embed/[slug] — the embeddable-app pages, from Contentful.
 *
 * Their own sitemap rather than a tail on sitemap-main.xml: there are far more
 * of them than there are hand-shipped pages, and they are a content set with a
 * source, so they belong beside templates and the glossary.
 *
 * Hidden embeds are left out the way hidden templates are: the page exists, but
 * nothing of ours points at it.
 */
export async function embedUrls(): Promise<SitemapUrl[]> {
  const embeds = await getListedEmbeds();
  return embeds.map((embed) => ({
    path: `/embed/${embed.slug}`,
    lastModified: embed.updatedAt ?? BUILD_TIME,
    title: embed.name,
  }));
}

const REDIRECTED_PATHS = new Set<string>(
  LEGACY_REDIRECTS.map((redirect) => redirect.source),
);

/** Ghost /blog posts, plus the author and tag pages they generate. */
export async function blogUrls(): Promise<SitemapUrl[]> {
  const [posts, authors, categories] = await Promise.all([
    getPosts(),
    getAuthors(),
    getCategories(),
  ]);
  const newestByAuthor = new Map<string, string>();
  const newestByTag = new Map<string, string>();
  for (const post of posts) {
    if (post.authorSlug) {
      const held = newestByAuthor.get(post.authorSlug);
      if (!held || post.updatedAt > held) {
        newestByAuthor.set(post.authorSlug, post.updatedAt);
      }
    }
    if (post.categorySlug) {
      const held = newestByTag.get(post.categorySlug);
      if (!held || post.updatedAt > held) {
        newestByTag.set(post.categorySlug, post.updatedAt);
      }
    }
  }
  return [
    // A post that redirects elsewhere is not a page to list: Search Console
    // reports a sitemap URL that only redirects.
    ...posts
      .filter((post) => !REDIRECTED_PATHS.has(`/blog/${post.slug}`))
      .map((post) => ({
        path: `/blog/${post.slug}`,
        lastModified: post.updatedAt,
        title: post.title,
      })),
    // An author page is a list of that author's posts, so it changes when their
    // newest post does.
    ...authors.map((author) => ({
      path: `/blog/author/${author.slug}`,
      lastModified: newestByAuthor.get(author.slug) ?? BUILD_TIME,
      title: author.name,
    })),
    // A tag's shelf is a page of its own now rather than a filter held in the
    // browser, so it is a URL a crawler can be told about. Same rule as an
    // author page: it changes when its newest post does.
    ...categories.map((category) => ({
      path: tagPath(category.slug),
      lastModified: newestByTag.get(category.slug) ?? BUILD_TIME,
      title: category.name,
    })),
  ];
}

/**
 * /resources: the index, then every post tagged #resources in Ghost.
 *
 * getPosts() leaves these posts out, so a post moved here leaves
 * sitemap-blog.xml in the same read that adds it to this one — it is never
 * listed under both URLs, and its old /blog URL (now a 301) is never listed.
 */
export async function resourceUrls(): Promise<SitemapUrl[]> {
  const posts = await getResources();
  return [
    {
      path: RESOURCES_PATH,
      lastModified: newestOf(posts),
      title: "Resources",
    },
    ...posts.map((post) => ({
      path: resourcePath(post.slug),
      lastModified: post.updatedAt,
      title: post.title,
    })),
  ];
}

/**
 * The changelog: the listing, then one URL per entry.
 *
 * It used to list /updates?page=2 … ?page=17, which told a crawler where the
 * pagination was rather than where the content was — seventeen URLs standing in
 * for a hundred and seventy releases, none of them addressable. Every entry has
 * a page of its own now, so every entry is listed.
 *
 * The listing itself stays, dated by its newest entry, and is deliberately the
 * only /updates URL in any sitemap: it is left out of sitemap-main.xml so it
 * isn't claimed twice. The remaining pages of it are reachable from its own
 * paginator, which is a run of real links.
 */
export async function updatesUrls(): Promise<SitemapUrl[]> {
  const entries = await getUpdates();
  return [
    {
      path: updatesPath(1),
      lastModified: newestOf(entries),
      title: "Updates",
    },
    ...entries.map((entry) => ({
      path: `/updates/${entry.slug}`,
      lastModified: entry.updatedAt,
      title: entry.title,
    })),
  ];
}

/** The newest edit date in a set of entries. */
function newestOf(entries: { updatedAt: string }[]): string {
  return entries.reduce(
    (latest, entry) => (entry.updatedAt > latest ? entry.updatedAt : latest),
    entries[0]?.updatedAt ?? BUILD_TIME,
  );
}

/** /definitions/[slug] — the glossary. */
export async function definitionUrls(): Promise<SitemapUrl[]> {
  const definitions = await getDefinitions();
  return definitions.map((definition) => ({
    path: `/definitions/${definition.slug}`,
    lastModified: BUILD_TIME,
    title: definition.name,
  }));
}

/** The absolute URL of a child sitemap or of a page. */
export function absolute(pathOrFile: string): string {
  return `${SITE_URL}${pathOrFile.startsWith("/") ? "" : "/"}${pathOrFile}`;
}

/** Where Mintlify publishes the docs sitemap. Referenced, never regenerated. */
export const DOCS_SITEMAP = `${SITE_URL}/docs/sitemap.xml`;
export { DOCS_URL };

/**
 * The content sitemaps. Kept apart from main() because these can be
 * regenerated in a lambda — they only talk to Ghost and Contentful — while main
 * has to be built with the filesystem in reach.
 */
export const CONTENT_GROUPS: {
  file: string;
  heading: string;
  urls: () => Promise<SitemapUrl[]>;
}[] = [
  { file: "sitemap-blog.xml", heading: "Blog", urls: blogUrls },
  {
    file: "sitemap-resources.xml",
    heading: "Resources",
    urls: resourceUrls,
  },
  { file: "sitemap-updates.xml", heading: "Updates", urls: updatesUrls },
  {
    file: "sitemap-definitions.xml",
    heading: "Definitions",
    urls: definitionUrls,
  },
  { file: "sitemap-templates.xml", heading: "Templates", urls: templateUrls },
  { file: "sitemap-embeds.xml", heading: "Embeds", urls: embedUrls },
];
