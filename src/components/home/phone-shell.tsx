import { IconMenu } from "@/components/home/mock-icons";
import { MOCK_BODY, MOCK_MICRO } from "@/components/ui/mock-type";

// ─────────────────────────────────────────────────────────────────────────
// PHONE SHELL — the shared iPhone-style device frame used across the landing
// mocks (How it works + the production-gap comparison) so every phone reads
// the same: a wide dark bezel, a dynamic-island status bar, faint side
// buttons, and a lower half that melts into the page rather than ending on a
// hard edge. Decorative only.
// ─────────────────────────────────────────────────────────────────────────

// Longer, higher-starting fade so the lower half dissolves gently into the
// page (a soft "melt" rather than a quick cut).
const MELT = "linear-gradient(to bottom, #000 40%, transparent 90%)";

export function PhoneShell({
  children,
  melt = true,
  sideButtons = true,
  squareFoot = false,
  screenBg = "bg-background",
  bezelBg = "bg-muted/50 [[data-theme=dark]_&]:bg-white/[0.04]",
  outline = true,
  statusBar = false,
  device = false,
}: {
  children: React.ReactNode;
  /**
   * Whether the device's lower half dissolves into the page.
   *
   * True is right where the phone stands on the page's own ground and the
   * fade is what keeps it from ending on a hard edge. It is wrong over a
   * PHOTOGRAPH: the mask takes the bezel AND the screen's own background with
   * it, so the picture shows through the device's lower half and the mock
   * reads as a broken, half-transparent phone rather than one lying on the
   * shot. A caller laying the device on an image turns it off and lets the
   * frame around it do the cropping instead.
   */
  melt?: boolean;
  /** The bezel's edge buttons. Off where the phone sits in a framed panel. */
  sideButtons?: boolean;
  /** Square bottom corners, for a device the frame crops at its foot: the
      curve otherwise starts just above the crop and reads as the phone's end. */
  squareFoot?: boolean;
  /** The screen's ground, for a mock whose own window tone isn't the page's. */
  screenBg?: string;
  /** The bezel's fill. Translucent by default; solid over a photograph,
      where the translucent one read as glass. */
  bezelBg?: string;
  /** The hairlines around the bezel and the screen. Off for a solid device on
      a photograph, where they read as a second, empty frame. */
  outline?: boolean;
  /** The time and the signal and battery glyphs either side of the island,
      for a phone shown large enough that an empty top bar reads as missing. */
  statusBar?: boolean;
  /** A solid dark handset, after cursor.com's phone mocks: a near-black
      bezel and side buttons and a real black island, so it reads as a device
      on a light panel rather than a pale outline. Overrides bezelBg and
      outline. */
  device?: boolean;
}) {
  const bezel = device ? "bg-[#38383a]" : bezelBg;
  const lined = device ? false : outline;
  return (
    <div
      className="relative mx-auto w-full max-w-[380px]"
      style={melt ? { maskImage: MELT, WebkitMaskImage: MELT } : undefined}
    >
      {/* Side buttons — faint edge detail on the bezel. */}
      {sideButtons && (
        <>
          <span
            className={`absolute top-[122px] h-8 rounded-l-sm ${device ? "-left-[3px] w-[3px] bg-[#38383a]" : "-left-px w-[2px] bg-foreground/10"}`}
          />
          <span
            className={`absolute top-[168px] h-12 rounded-l-sm ${device ? "-left-[3px] w-[3px] bg-[#38383a]" : "-left-px w-[2px] bg-foreground/10"}`}
          />
          <span
            className={`absolute top-[146px] h-14 rounded-r-sm ${device ? "-right-[3px] w-[3px] bg-[#38383a]" : "-right-px w-[2px] bg-foreground/10"}`}
          />
        </>
      )}

      {/* Body — light, thin outline bezel (token-based so it adapts to dark). */}
      <div
        className={`rounded-[44px] ${squareFoot ? "rounded-b-none" : ""} ${lined ? "border border-border" : ""} ${bezel} ${device ? "p-[6px]" : "p-2"} shadow-[0_20px_50px_-30px_rgba(16,24,40,0.22)]`}
      >
        {/* Screen */}
        <div
          className={`relative flex aspect-[9/11] flex-col overflow-hidden ${device ? "rounded-[38px]" : "rounded-[36px]"} ${squareFoot ? "rounded-b-none" : ""} ${screenBg} ${lined ? "ring-1 ring-border" : ""}`}
        >
          {/* Status bar carrying the dynamic island, so the mock's own header
              clears it. */}
          <div
            className={`relative z-20 flex shrink-0 items-center ${statusBar ? "h-9 font-ui text-[11px] font-semibold leading-none text-[color:var(--mock-ink,currentColor)]" : device ? "h-11 justify-center" : "h-7 justify-center"}`}
          >
            {/* As iOS sets it: the time and the glyphs are each centred in
                the space between the screen's edge and the island, on the
                island's midline. */}
            {statusBar && (
              <span className="flex flex-1 justify-center tabular-nums">
                9:41
              </span>
            )}
            {/* With a status bar the island is drawn as a real one: black and
                about a third of the screen wide, which is what makes the time
                and glyphs either side read as an iPhone's. In dark it is a
                lifted grey, not a black hole in the screen. */}
            <span
              className={`shrink-0 rounded-full ${statusBar ? "h-[22px] w-[76px] bg-[#0E0E10] [[data-theme=dark]_&]:bg-white/10" : device ? "h-[24px] w-[84px] bg-black" : "h-[16px] w-[54px] bg-foreground/10"}`}
            />
            {statusBar && (
              <span className="flex flex-1 justify-center">
                <StatusGlyphs />
              </span>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Signal bars and battery, the right side of the iOS status bar. Decorative. */
function StatusGlyphs() {
  return (
    <svg
      viewBox="0 0 54 13"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      aria-hidden="true"
      className="h-[9px] w-[37px] shrink-0 text-[color:var(--mock-ink,currentColor)]"
    >
      <path
        opacity="0.35"
        d="M30 12.5H47C48.933 12.5 50.5 10.933 50.5 9V4C50.5 2.067 48.933 0.5 47 0.5H30C28.067 0.5 26.5 2.067 26.5 4V9C26.5 10.933 28.067 12.5 30 12.5Z"
        stroke="currentColor"
      />
      <path
        opacity="0.4"
        d="M52 5V9.22C52.85 8.86 53.4 8.03 53.4 7.11C53.4 6.19 52.85 5.36 52 5"
        fill="currentColor"
      />
      <path
        d="M28 4C28 2.9 28.9 2 30 2H47C48.1 2 49 2.9 49 4V9C49 10.1 48.1 11 47 11H30C28.9 11 28 10.1 28 9V4Z"
        fill="currentColor"
      />
      <path
        d="M10 4C10 3.45 10.45 3 11 3H12C12.55 3 13 3.45 13 4V12C13 12.55 12.55 13 12 13H11C10.45 13 10 12.55 10 12V4Z"
        fill="currentColor"
      />
      <path
        d="M15 2C15 1.45 15.45 1 16 1H17C17.55 1 18 1.45 18 2V12C18 12.55 17.55 13 17 13H16C15.45 13 15 12.55 15 12V2Z"
        fill="currentColor"
      />
      <path
        d="M5 7.5C5 6.95 5.45 6.5 6 6.5H7C7.55 6.5 8 6.95 8 7.5V12C8 12.55 7.55 13 7 13H6C5.45 13 5 12.55 5 12V7.5Z"
        fill="currentColor"
      />
      <path
        d="M0 10C0 9.45 0.45 9 1 9H2C2.55 9 3 9.45 3 10V12C3 12.55 2.55 13 2 13H1C0.45 13 0 12.55 0 12V10Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * The app's own bar under the island: a bordered menu button and the app's
 * name, with an optional tag such as "Draft". Every step phone draws the same
 * one, so the bars sit at one height and one size whichever screen is below.
 */
export function PhoneAppBar({ title, tag }: { title: string; tag?: string }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 border-b border-[var(--mock-line)] bg-[var(--mock-window)] px-4 py-2">
      <span className="flex size-[22px] shrink-0 items-center justify-center rounded-[4px] border border-[var(--mock-line)] text-[color:var(--mock-ink)]">
        <IconMenu className="size-[11px]" />
      </span>
      <span className={`${MOCK_BODY} truncate text-[color:var(--mock-ink)]`}>
        {title}
      </span>
      {tag ? (
        <span
          className={`shrink-0 rounded-[4px] bg-[var(--mock-well-2)] px-2 py-1 text-[color:var(--mock-ink-soft)] ${MOCK_MICRO}`}
        >
          {tag}
        </span>
      ) : null}
    </div>
  );
}

/**
 * For a MockFit screen inside a phone: a FIXED 12.5/11.5 scale rather than a
 * fit, so a screen drawn at the mock scale's 11.5 prints at 12.5 at every
 * phone width instead of growing with the device. Hung from its top and as
 * wide as the screen at that scale; the foot is cropped by whatever holds it.
 */
export const PHONE_SCREEN_FIT =
  "[&_.template-mock-fit]:[--template-mock-scale:1.087]! [&_.template-mock-fit>div]:top-0! [&_.template-mock-fit>div]:origin-top! [&_.template-mock-fit>div]:[translate:-50%_0]! [&_.template-mock-fit>div]:h-[300px]! [&_.template-mock-fit>div]:w-[calc(100cqw/1.087)]! [&_.template-mock-fit>div]:p-0!";

/** The same 12.5/11.5 step for a screen laid out in flow rather than fitted. */
export const PHONE_SCREEN_ZOOM = "[zoom:1.087]";
