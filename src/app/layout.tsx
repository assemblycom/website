import type { Metadata } from "next";
import { Inter, La_Belle_Aurore } from "next/font/google";
import { RootShell } from "@/components/layout/root-shell";
import { FeaturedPostProvider } from "@/components/layout/featured-post";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { SegmentScript } from "@/components/analytics/segment-script";
import { GtmScript, GtmNoScript } from "@/components/analytics/gtm-script";
import { SignupAttributionLinks } from "@/components/analytics/signup-attribution-links";
import { PageTracker } from "@/components/analytics/page-tracker";
// Imported from the plain module, never from the "use client" provider — a
// server importer of a client export gets a throwing proxy, not the string.
import { THEME_INIT_SCRIPT } from "@/components/theme/theme-script";
import { AUTH_INIT_SCRIPT } from "@/lib/auth-script";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { getFeaturedPost } from "@/lib/ghost";
import { PUBLISHER } from "@/lib/blog-schema";
import { serializeJsonLd } from "@/lib/json-ld";
import { OG_IMAGE, PAGE_SEO } from "@/lib/seo";
import "./globals.css";

// The hand on a signed contract, used by the Contracts preview card and nowhere
// else. A signature is the one thing on these cards that must not look typeset,
// and there is no handwritten face among the site's own three.
const laBelleAurore = La_Belle_Aurore({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature",
  display: "swap",
});

// The face the product's own UI is set in, for mocks that stand in for a
// screen of the app rather than the marketing site.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_DESCRIPTION = PAGE_SEO.home.description;

// Every page is prerendered and cached, and every page carries the nav's
// featured post from Ghost, so every page refreshes at least hourly. Pages that
// set a shorter `revalidate` keep theirs. The Ghost and Contentful webhooks are
// what normally refresh them, within seconds of a publish; this is the backstop.
export const revalidate = 3600;

// Bitcount Grid Double, attached after the page has painted rather than
// declared in the markup. A stylesheet <link> in <head> blocks every inline
// script below it, and Next hoists <link> above <script> whatever order they
// are written in, so as markup this held the theme script until a cross-origin
// round trip finished and the page painted the wrong theme.
//
// Appended by script rather than rendered with media="print" and flipped: React
// hydrates against the server's markup, so an attribute this script had already
// changed came back as a hydration mismatch it explicitly refuses to patch. A
// link React never rendered has nothing to diff.
const BITCOUNT_HREF =
  "https://fonts.googleapis.com/css2?family=Bitcount+Grid+Double:wght@400..700&display=swap";
const FONT_SWAP_SCRIPT = `addEventListener('load',function(){var l=document.createElement('link');l.rel='stylesheet';l.href='${BITCOUNT_HREF}';document.head.appendChild(l);});`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: PAGE_SEO.home.title,
    // Page first, brand second. A search result and a browser tab are both
    // truncated from the right, so leading with the brand spends the readable
    // part of every title on the one word that is the same on every page.
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  // Self-referencing canonical (relative to metadataBase) consolidates UTM and
  // other query-string variants of each route.
  alternates: {
    canonical: "./",
  },
  // Both, in this order. Browsers ask for /favicon.ico by convention before
  // they have parsed any of this, so leaving that path empty meant a 404 and a
  // fall back to whatever icon the browser still had cached for the origin —
  // the previous site's, which showed for a beat before the SVG replaced it.
  // The .ico answers that first request; modern browsers still prefer the SVG.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  // Baseline social card. Every page overrides title/description/url via
  // pageMetadata(); the image is the same one site-wide.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: PAGE_SEO.home.title,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_SEO.home.title,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

// Site-wide structured data: who publishes the site (Organization), the site
// itself (WebSite), and the product (SoftwareApplication). Blog posts add their
// own Article on top of this; FAQPage and ItemList are still to come.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    // Shared with the publisher on each post's Article schema. Both describe the
    // same organization at the same url, so a different logo in one would be a
    // contradiction rather than a second opinion.
    PUBLISHER,
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    {
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: SITE_URL,
      description: SITE_DESCRIPTION,
    },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Read here rather than in the nav so the strip is server-rendered with the
  // page instead of popping in. Ghost's fetches are revalidate-cached and deduped
  // per request, so this costs the layout nothing after the first hit.
  const featured = await getFeaturedPost();

  return (
    <html
      lang="en"
      className={`h-full antialiased ${laBelleAurore.variable} ${inter.variable}`}
      // data-theme and data-authed are both set by the pre-paint script, never
      // by the server: the HTML is cached and shared, so it cannot know who is
      // visiting. Both therefore differ from the server markup by design.
      suppressHydrationWarning
    >
      <head>
        <meta
          name="facebook-domain-verification"
          content="73ez73pudx2usus1si5il3vmxyvh5p"
        />
        <SegmentScript />
        <GtmScript />
        {/* Applies the persisted theme to <html> before paint to avoid a flash of
            the wrong theme; defaults to light. A parser-inserted inline script
            can't execute until every stylesheet declared above it has loaded, and
            Next hoists <link> above <script> in the rendered head no matter what
            order they are written in here — so this cannot be kept clear of the
            Google Fonts stylesheet by position. That link is loaded non-blocking
            instead (see below), which is what actually lets this run before paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `${THEME_INIT_SCRIPT}${AUTH_INIT_SCRIPT}${FONT_SWAP_SCRIPT}`,
          }}
        />
        {/* Preload the PP Mori display face (used for every heading, above the
            fold) so text renders in-brand immediately instead of swapping in
            late — which reads as a slow load. */}
        <link
          rel="preload"
          href="/fonts/PPMori-Regular.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/PPMori-SemiBold.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        {/* ABC Diatype Mono, for the same reason. Without this it isn't requested
            until the stylesheet has been parsed, by which point every mono
            element — the stat badges under a case-study title, the sector tags,
            the rail's unit chips — has already painted in the OS mono and visibly
            re-renders when the real face lands. */}
        <link
          rel="preload"
          href="/fonts/ABCDiatypeMono-Regular-Trial.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Bitcount Grid Double — a dot-matrix display face used only for the
            tracker widget's metric number (LED-panel look). The stylesheet itself
            is attached on load by FONT_SWAP_SCRIPT, not declared here; only the
            connection is warmed up front. One decorative number swapping face a
            beat late is a far smaller cost than the whole page doing it. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Template and customer screenshots live in Contentful, and their blur
            placeholders are fetched straight from there — so the connection is
            worth having open before the first of them is asked for. */}
        <link rel="preconnect" href="https://images.ctfassets.net" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(STRUCTURED_DATA) }}
        />
      </head>
      <body className="min-h-full overflow-x-clip font-sans">
        <GtmNoScript />
        <ThemeProvider>
          <FeaturedPostProvider post={featured}>
            <RootShell>{children}</RootShell>
          </FeaturedPostProvider>
        </ThemeProvider>
        {/* No gate needed: it calls window.analytics?.page(), and off the
            production host the Segment snippet never runs, so there is no
            window.analytics for it to call. */}
        <SignupAttributionLinks />
        <PageTracker />
      </body>
    </html>
  );
}
