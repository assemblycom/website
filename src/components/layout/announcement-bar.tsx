import Link from "next/link";
import { ANNOUNCEMENT, MAX_ANNOUNCEMENT_WORDS } from "@/lib/announcement";

// Fine noise for the band's grain, drawn once as an SVG rather than shipped as
// an image file. Exported because the band paints no ground of its own: the
// shell's wrapper behind it carries this, so the grain runs on unbroken into
// the corners the page sheet turns under the band.
export const BAND_GRAIN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.09 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>',
  );

// The band's ground: the brand palette's light blue (--band in globals.css),
// in both themes. Its type is pinned dark to match, since in dark mode the
// page's own foreground is light.
export const BAND_COLOR = "var(--band)";

/** Keeps an over-long announcement to the band's one line. */
function trim(text: string): string {
  const words = text.trim().split(/\s+/);
  if (words.length <= MAX_ANNOUNCEMENT_WORDS) return text;
  return `${words.slice(0, MAX_ANNOUNCEMENT_WORDS).join(" ")}…`;
}

/**
 * The band across the top of every page in the shell. It scrolls away with the
 * page: the nav below it is sticky, the band is not, so it announces once and
 * then leaves the header to do its job.
 *
 * The page sheet below it starts as an inset card and opens to full width as
 * the band scrolls away (SheetFrame in root-shell.tsx). The band's ground is
 * BAND_COLOR, grained (BAND_GRAIN), painted by the shell's wrapper behind it.
 *
 * The news and its link sit together, centred, as one line in a 64px band.
 * The height is also the scroll the sheet takes to open, so the two finish
 * together (`animation-range` on .sheet-open).
 */
export function AnnouncementBar() {
  if (!ANNOUNCEMENT) return null;

  return (
    <Link
      href={ANNOUNCEMENT.href}
      className="group relative block text-[#101010]"
    >
      <div className="relative mx-auto flex h-16 max-w-[1600px] items-center justify-center gap-3 px-6 md:px-10">
        <span className="type-caption truncate leading-5">
          {trim(ANNOUNCEMENT.text)}
        </span>
        <span className="type-caption flex shrink-0 items-center gap-1.5 leading-5 text-[#101010]/60 transition-colors group-hover:text-[#101010]">
          {/* A phone has no room for both, so the news keeps the line and
          the link shrinks to its arrow. */}
          <span className="hidden sm:inline">{ANNOUNCEMENT.cta}</span>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="shrink-0 transition-transform group-hover:translate-x-0.5"
          >
            <path d="M4 12h15" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
