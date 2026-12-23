"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { StudioNav } from "@/components/home/studio-nav";
import {
  AnnouncementBar,
  BAND_COLOR,
  BAND_GRAIN,
} from "@/components/layout/announcement-bar";
import { ANNOUNCEMENT } from "@/lib/announcement";
import { Footer } from "@/components/layout/footer";
import { useTheme } from "@/components/theme/theme-provider";

// Pages whose content is shorter than a viewport, so main must not be stretched
// to fill one (see the branch below).
const SHORT_PAGES = new Set(["/demo", "/demo-video"]);

// Pages that open on the photography hero, which draws its own nav so the bar
// can sit light over the photograph; the shell's bar would be a second one.
const OWN_NAV_PAGES = new Set(["/", "/solutions/accounting-client-portal"]);

// The ground behind the sheet, which is also the band's: grained while the band
// is up, so the band and the corners under it are one surface.
const GROUND = ANNOUNCEMENT
  ? { backgroundImage: `url("${BAND_GRAIN}")`, backgroundColor: BAND_COLOR }
  : undefined;

// The page sheet. Its top corners are rounded while the announcement band is up,
// so the page reads as rising out of the band; with the band down they would
// only expose two slivers of ground, so the sheet meets the top edge square.
// No overflow clip, since that would stop the nav inside from sticking.
const SHEET = `relative flex flex-1 flex-col bg-background ${
  ANNOUNCEMENT ? "rounded-t-2xl" : ""
}`;

// Rounding the sheet only rounds its own fill: the phone nav and the homepage's
// full-bleed photo paint square over it. These two caps sit above everything at
// the sheet's top corners and paint the band's ground outside the curve, so
// the corners read as turned whatever is drawn under them. They scroll away
// with the sheet, like the band.
const CORNER = "pointer-events-none absolute top-0 z-[60] size-4";
function SheetCorners() {
  if (!ANNOUNCEMENT) return null;
  return (
    <>
      <span
        aria-hidden
        className={`${CORNER} left-0 [mask-image:radial-gradient(circle_at_100%_100%,transparent_1rem,black_1rem)]`}
        style={GROUND}
      />
      <span
        aria-hidden
        className={`${CORNER} right-0 [mask-image:radial-gradient(circle_at_0%_100%,transparent_1rem,black_1rem)]`}
        style={GROUND}
      />
    </>
  );
}

/**
 * Every page in this shell ends in the reveal footer — a single black sheet
 * closing on the brand aurora (the gradient lives inside the footer itself,
 * not a separate fixed layer). The proposal pair renders its own chrome and
 * returns before any of this.
 */
export function RootShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, preference, setPreference } = useTheme();
  const dark = theme === "dark";
  const heroOwnsNav = OWN_NAV_PAGES.has(pathname);
  // Every page this shell renders gets the reveal footer. It used to be an
  // allowlist of known routes, which meant anything not on it — in practice
  // only the 404 — fell through to a plain footer that ended flat, with no
  // aurora and no bottom bar. That was the allowlist going stale rather than a
  // decision, and it would have caught every future route too. The pages that
  // genuinely want no footer (the proposal pair) return before this.

  // In light mode every reveal page (including the landing) gets a light-toned
  // footer.
  const revealFooterLight = !dark;

  // Tell CSS the page's bottom edge is the footer glow, so the bottom
  // overscroll / iOS toolbar zone takes the footer's own ground (see
  // globals.css). The proposal page renders its own footer but ends in the
  // same glow.
  useEffect(() => {
    document.documentElement.setAttribute("data-footer", "glow");
  }, []);

  // The shared nav's SIGNED-OUT side never shows "Book a demo" (it's a
  // demo-page/pricing-hero CTA, not a nav item). The signed-in side carries one
  // regardless — see the auth-only branch in studio-nav.
  // The theme toggle now lives in the footer instead of
  // the nav. Contents ride light over the dark theme and dark over the light.
  // The home hero (and the photo hero wherever it runs) renders its own sticky
  // nav, so the global header is omitted there to avoid a duplicate bar.
  const nav = heroOwnsNav ? null : (
    <StudioNav
      darkTop={dark}
      // Match the home hero's nav rail exactly so the logo/links don't shift
      // horizontally when navigating between home and the content pages.
      maxWidthClass="max-w-[1600px]"
      restPaddingClass="px-6 md:px-10"
    />
  );

  const themeToggle = { preference, onSelect: setPreference };

  // Focused, chrome-light pages: a personalized proposal (one thing to do on it,
  // so no nav at all), the internal tool that composes one, and the one-screen
  // waitlist page. Each renders its own header, if any. (Placed after all hooks so the hook order stays stable.)
  if (
    pathname === "/proposal" ||
    pathname === "/proposal-creator" ||
    pathname === "/waitlist"
  ) {
    return <div className="min-h-screen bg-background">{children}</div>;
  }

  // Short pages (the demo form, the walkthrough) keep the reveal footer in
  // normal flow so it rises to the bottom of the content instead of sitting a
  // full screen below.
  if (SHORT_PAGES.has(pathname)) {
    return (
      <div className="flex min-h-screen flex-col bg-muted" style={GROUND}>
        <AnnouncementBar />
        <div className={SHEET}>
          <SheetCorners />
          {nav}
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer reveal light={revealFooterLight} themeToggle={themeToggle} />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex min-h-screen flex-col bg-muted" style={GROUND}>
        <AnnouncementBar />
        <div className={SHEET}>
          <SheetCorners />
          {nav}
          <main id="main" className="flex-1">
            {children}
          </main>
        </div>
      </div>
      <Footer reveal light={revealFooterLight} themeToggle={themeToggle} />
    </>
  );
}
