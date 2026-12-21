import { NextResponse, type NextRequest } from "next/server";
import { AUTH_HINT_COOKIE, SESSION_COOKIE } from "@/lib/auth-script";
import {
  armFromQuery,
  HERO_COOKIE,
  migrateArm,
  parseArm,
  randomArm,
  SHIPPED_LAYOUT,
  type Arm,
} from "@/lib/hero-variants";
import { getResourceSlugs, resourcePath } from "@/lib/resources";

/**
 * Assigns the homepage hero arm (see src/lib/hero-variants.ts).
 *
 * Assignment happens here, ahead of the render, so the arm reaches the hero as
 * a prop from the server. The alternative — letting the hero read the cookie
 * once it has mounted — paints the shipped hero and then swaps it, which puts a
 * layout shift on the one element the test is trying to measure.
 *
 * The rewrite gives each arm a path of its own rather than branching inside
 * `/`, so each arm is its own cached page.
 *
 * It also runs on every other page, for two jobs that keep those pages
 * cacheable: it mirrors the session into a cookie the pre-paint script can read
 * (see AUTH_HINT_COOKIE), and it turns the query strings pages used to read
 * (`?page=` on the archives, `?v=` on the homepage) into paths, since a page
 * that reads its query string is rendered fresh on every visit.
 */

/** Ninety days. Long enough that the test window cannot outlive an assignment. */
const COOKIE_MAX_AGE = 60 * 60 * 24 * 90;

/**
 * Collapses everyone onto the shipped hero without a deploy. Set
 * HERO_TEST_ENABLED to "0" in the Vercel project to stop the test; anything
 * else (including unset) runs it.
 */
const enabled = process.env.HERO_TEST_ENABLED !== "0";

/**
 * PRODUCTION ONLY, so a preview shows the page the branch is actually about.
 *
 * The rewrite below sends `/` to `/hero-variant/<arm>`, which renders the
 * arm's version of the homepage. Previews serve `/` straight through instead,
 * where `?v=1|2|3` shows any of the three versions for review.
 *
 * `VERCEL_ENV` is "production" only on a production deployment, so previews
 * and local runs serve `/` straight through and production keeps the test
 * exactly as it is. `HERO_TEST_ENABLED` still overrides it either way.
 */
const isProduction = process.env.VERCEL_ENV === "production";

/** Where `/?v=1|2|3` is rewritten to, so `/` itself never reads its query. */
const HOME_VERSION_PATH = "/home-version";

/**
 * `/hero-variant/<arm>` and `/home-version/<layout>` are rewrite targets and
 * never destinations: a visitor who types one gets sent home, so neither can
 * leak a second URL for the homepage into shares or search results.
 */
function isDirectVariantHit(pathname: string) {
  return (
    pathname.startsWith("/hero-variant") || pathname.startsWith(HOME_VERSION_PATH)
  );
}

/**
 * The paged archives. Their public URLs keep `?page=N` (see pagePath in
 * lib/blog.ts); middleware serves page N from `<archive>/page/N`, a path the
 * page can be cached under.
 */
const PAGED_ARCHIVE = /^\/(blog|updates|resources|blog\/(?:tag|author)\/[^/]+)$/;
const ARCHIVE_PAGE_PATH = /^(\/(?:blog|updates|resources|blog\/(?:tag|author)\/[^/]+))\/page\/(\d+)$/;

/** Rewrites `?page=N` onto its path; any other request is left alone. */
function archivePage(request: NextRequest): NextResponse | null {
  const { pathname, searchParams } = request.nextUrl;

  // Typed straight in, the internal path goes to the public URL for it.
  const direct = pathname.match(ARCHIVE_PAGE_PATH);
  if (direct) {
    const url = new URL(direct[1], request.url);
    url.searchParams.set("page", direct[2]);
    return NextResponse.redirect(url);
  }

  if (!PAGED_ARCHIVE.test(pathname)) return null;
  const page = Number(searchParams.get("page"));
  // Page one, and anything that is not a page, is the archive's front page,
  // the same answer pageFromParam gives.
  if (!Number.isInteger(page) || page < 2) return null;
  return NextResponse.rewrite(new URL(`${pathname}/page/${page}`, request.url));
}

/** A single post's URL on the blog. Shelves and pages have deeper paths. */
const BLOG_POST = /^\/blog\/([^/]+)$/;

/**
 * A post that moved to /resources answers its old /blog URL with a 301 there.
 * Which posts moved is read from Ghost (see src/lib/resources.ts), so tagging a
 * post #resources redirects it without a deploy. Query string kept, so a
 * tracked link still carries its tracking.
 */
async function movedToResources(
  request: NextRequest,
): Promise<NextResponse | null> {
  const slug = request.nextUrl.pathname.match(BLOG_POST)?.[1];
  if (!slug) return null;
  const slugs = await getResourceSlugs();
  if (!slugs?.has(slug)) return null;
  const url = new URL(resourcePath(slug), request.url);
  url.search = request.nextUrl.search;
  return NextResponse.redirect(url, 301);
}

/** `/` for a visitor who is not enrolled, honouring a `?v=` review link. */
function homeStraightThrough(request: NextRequest): NextResponse {
  const parsed = parseArm(armFromQuery(request.nextUrl.searchParams));
  if (!parsed || parsed.layout === SHIPPED_LAYOUT) return NextResponse.next();
  return NextResponse.rewrite(
    new URL(`${HOME_VERSION_PATH}/${parsed.layout}`, request.url),
  );
}

/** Sets or clears AUTH_HINT_COOKIE so it says whether a session exists. */
function syncAuthHint(request: NextRequest, response: NextResponse) {
  const signedIn = request.cookies.has(SESSION_COOKIE);
  const hinted = request.cookies.get(AUTH_HINT_COOKIE)?.value === "1";
  // Only when it changed: a Set-Cookie on every page view would be noise, and
  // the cookie already holds the answer the rest of the time.
  if (signedIn && !hinted) {
    response.cookies.set(AUTH_HINT_COOKIE, "1", {
      path: "/",
      sameSite: "lax",
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
    });
  } else if (!signedIn && hinted) {
    response.cookies.delete(AUTH_HINT_COOKIE);
  }
  return response;
}

export async function middleware(request: NextRequest) {
  const moved = await movedToResources(request);
  if (moved) return moved;
  return syncAuthHint(request, route(request));
}

function route(request: NextRequest): NextResponse {
  const { pathname, searchParams } = request.nextUrl;

  if (isDirectVariantHit(pathname)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  const archive = archivePage(request);
  if (archive) return archive;

  if (pathname !== "/") return NextResponse.next();

  // Logged in: the test is for new visitors, and an existing customer's visit
  // says nothing about which message wins a signup. They keep today's hero and
  // are never enrolled, so no cookie is written and no exposure is recorded.
  if (request.cookies.has(SESSION_COOKIE)) {
    return homeStraightThrough(request);
  }

  // Kill switch: serve the shipped hero AND drop any assignment already held.
  // Leaving the cookie meant the composer still read it at click time and
  // stamped an arm onto signup, so a returning visitor was credited to a hero
  // the switch had just stopped showing them. Collapsing the test has to
  // collapse what it reports as well, or the arm outlives the experiment.
  if (!enabled || !isProduction) {
    const response = homeStraightThrough(request);
    if (request.cookies.has(HERO_COOKIE)) {
      response.cookies.delete(HERO_COOKIE);
    }
    return response;
  }

  // Reviewing a specific arm, via ?copy=&layout=. Writes the cookie too, so
  // clicking around the site afterwards stays in the arm being looked at.
  const forced = armFromQuery(searchParams);
  const held = request.cookies.get(HERO_COOKIE)?.value;
  const existing = migrateArm(held);

  const arm: Arm = forced ?? existing ?? randomArm();

  const response = NextResponse.rewrite(
    new URL(`/hero-variant/${arm}`, request.url),
  );

  // Written on every enrolled request rather than only on the first: it is what
  // refreshes the ninety days, and it repairs a cookie that was tampered with
  // or left over from an arm that no longer exists.
  if (arm !== held) {
    response.cookies.set(HERO_COOKIE, arm, {
      maxAge: COOKIE_MAX_AGE,
      path: "/",
      sameSite: "lax",
      // Readable by the client: the hero stamps the arm onto its exposure
      // event and onto the signup hand-off.
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
    });
  }

  return response;
}

export const config = {
  // Every page, since any of them can be the first a signed-in visitor opens.
  // Not API routes, build assets or files (anything with a dot in its last
  // segment), which never render the nav.
  matcher: ["/", "/((?!api/|_next/|.*\\..*).*)"],
};
