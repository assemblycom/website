import Image from "next/image";
import Link from "next/link";
import { WaitlistFooter } from "./waitlist-footer";
import { WaitlistJoin } from "./waitlist-join";
import { WaitlistSubhead } from "./waitlist-subhead";
import {
  WaitlistDemoPhone,
  WaitlistDemoProvider,
  WaitlistHeroPhone,
} from "./waitlist-demo";
import { WAITLIST_HEADLINE } from "./waitlist-copy";
import { WaitlistSkip } from "./waitlist-skip";
import { WaitlistCursor } from "./waitlist-cursor";

/** Lines in the background grid: 12 columns from md, 4 on phones. */
const GRID_LINES = 13;
const GRID_LINES_PHONE = 5;
/** On phones every third line stays, which keeps them evenly spaced. */
const GRID_PHONE_STEP = (GRID_LINES - 1) / (GRID_LINES_PHONE - 1);

/**
 * The waitlist one-pager: logo and the skip link on the top row, the headline
 * and its action centred, then the sentence, the demo phone and the footer
 * links, always in the dark theme. The page renders its own chrome
 * (see RootShell), so there is no site nav or footer around it.
 */
export function WaitlistPage() {
  return (
    // Always dark, whatever the visitor's theme: the page carries the dark
    // tokens itself rather than reading <html data-theme>.
    // From xl the page is one screen, capped at the height where the phone
    // reaches full size and centred, so a very tall window gets even space
    // above and below rather than a gap between the action and the phone.
    <div
      data-theme="dark"
      className="bg-background xl:flex xl:min-h-dvh xl:flex-col xl:justify-center"
    >
      {/* A faint column grid behind the page, on the same content box as
          the header and footer, so the layout sits on its lines: from xl the
          sentence takes the first four columns, the links the last four and
          the phone the middle. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 [--grid-line:color-mix(in_srgb,var(--foreground)_6%,transparent)] [--grid-step:calc((1600px-80px)/12)]"
      >
        {/* Past the content's widest the lines carry on at the same
            spacing to the window's edges, so a very wide window is more grid
            rather than a box of it floating in black. */}
        <div className="absolute inset-0 hidden min-[1600px]:flex">
          <span className="flex-1 [background:repeating-linear-gradient(to_left,transparent_0_calc(var(--grid-step)-1px),var(--grid-line)_calc(var(--grid-step)-1px)_var(--grid-step))]" />
          <span className="w-[calc(1600px-80px)]" />
          <span className="flex-1 [background:repeating-linear-gradient(to_right,transparent_0_calc(var(--grid-step)-1px),var(--grid-line)_calc(var(--grid-step)-1px)_var(--grid-step))]" />
        </div>
        <div className="mx-auto flex h-full w-full max-w-[1600px] justify-between px-6 md:px-10">
          {Array.from({ length: GRID_LINES }, (_, i) => (
            <span
              key={i}
              className={`w-px bg-[var(--grid-line)] ${i % GRID_PHONE_STEP === 0 ? "" : "hidden md:block"}`}
            />
          ))}
        </div>
      </div>
      <div
        data-waitlist-root
        className="relative flex min-h-dvh flex-col overflow-x-clip text-foreground xl:h-[min(100dvh,1480px)] xl:min-h-0 xl:overflow-clip"
      >
        <WaitlistDemoProvider>
          {/* From xl the page block is centred on tall windows, but the bar
              stays pinned to the top of the window; its slot keeps the
              block's spacing. */}
          <header className="relative z-10 h-16">
            <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between gap-4 px-6 md:px-10 xl:fixed xl:inset-x-0 xl:top-0">
              {/* The full lockup, or the square app tile on phones, where the
                lockup and the skip link crowd one row. */}
              <Link href="/" aria-label="Assembly">
                <Image
                  src="/images/logo-lockup.svg"
                  alt=""
                  width={108}
                  height={20}
                  priority
                  className="hidden sm:block [[data-theme=dark]_&]:brightness-0 [[data-theme=dark]_&]:invert"
                />
                <Image
                  src="/images/waitlist/logo-tile.svg"
                  alt=""
                  width={28}
                  height={28}
                  priority
                  className="sm:hidden"
                />
              </Link>
              <WaitlistSkip className="whitespace-nowrap" />
            </div>
          </header>

          <main id="main" className="relative flex-1">
            <div className="mx-auto w-full max-w-[1600px] px-6 pb-5 md:px-10 md:pb-7">
              {/* The headline and its one action, centred. The sentence and the
              demo phone sit in the footer row (see WaitlistFooter). From xl the
              phone rises out of that row into this space, so it is kept at
              least as tall as it takes for the phone's top to clear the
              headline. */}
              <section className="flex flex-col items-center pb-6 pt-14 text-center md:py-16 xl:-mt-12 xl:pt-0">
                <h1 className="type-display-xl max-w-[14ch] text-balance">
                  {WAITLIST_HEADLINE}
                </h1>
                <div
                  data-waitlist-join
                  className="mt-6 flex min-h-[44px] w-full items-start justify-center"
                >
                  <WaitlistJoin />
                </div>
              </section>
            </div>
          </main>

          {/* From xl the demo phone stands on the footer line, centred under
            the action. */}
          <WaitlistHeroPhone />
          <WaitlistCursor />
          <WaitlistFooter
            lead={<WaitlistSubhead />}
            phone={<WaitlistDemoPhone />}
          />
        </WaitlistDemoProvider>
      </div>
    </div>
  );
}
