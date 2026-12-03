import Image from "next/image";
import Link from "next/link";
import { ColorFlow } from "./color-flow";
import { WaitlistFooter } from "./waitlist-footer";
import { WaitlistJoin } from "./waitlist-join";
import { WaitlistSubhead } from "./waitlist-subhead";
import { WAITLIST_HEADLINE, WAITLIST_SKIP_URL } from "./waitlist-copy";

const SKIP =
  "underline decoration-foreground/30 decoration-1 underline-offset-4 transition-colors hover:decoration-foreground";

const SkipLink = ({ className }: { className: string }) => (
  <a
    href={WAITLIST_SKIP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`${SKIP} ${className}`}
  >
    Already on Assembly? Skip the line.
  </a>
);

/**
 * The waitlist one-pager. One screen on a desktop: logo and a small link on the
 * top row, one narrow left-aligned column of copy with a single action, and the
 * footer row, over the drifting colour flow. The page renders its own chrome
 * (see RootShell), so there is no site nav or footer around it.
 */
export function WaitlistPage() {
  return (
    <div
      data-waitlist-root
      className="relative flex min-h-dvh flex-col overflow-x-clip bg-background text-foreground"
    >
      <ColorFlow />

      <header className="relative z-10">
        <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between gap-6 px-6 md:px-10">
          <Link href="/" aria-label="Assembly">
            <Image
              src="/images/logo-lockup.svg"
              alt="Assembly"
              width={108}
              height={20}
              priority
              className="[[data-theme=dark]_&]:brightness-0 [[data-theme=dark]_&]:invert"
            />
          </Link>
          <SkipLink className="type-caption hidden md:inline" />
        </div>
      </header>

      <main id="main" className="relative flex-1">
        <div className="mx-auto w-full max-w-[1600px] px-6 pt-[clamp(1.5rem,7vh,5rem)] md:px-10">
          <div className="max-w-2xl">
            <p className="type-eyebrow text-muted-foreground">Early access</p>
            <h1 className="type-display mt-3.5 text-balance">
              {WAITLIST_HEADLINE}
            </h1>
            <WaitlistSubhead />
            <div className="mt-7 min-h-[52px]">
              <WaitlistJoin />
            </div>
            <SkipLink className="type-caption mt-4 inline-block text-muted-foreground md:hidden" />
          </div>
        </div>
      </main>

      <WaitlistFooter />
    </div>
  );
}
