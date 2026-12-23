interface ErrorScreenProps {
  title: string;
  description: string;
  /** Action button(s) — typically just "Back home". */
  children: React.ReactNode;
}

/**
 * Shared presentation for the 404, error, and global-error screens. Typographic
 * and monochrome — no illustration — so it reads as a quiet pause rather than a
 * loud failure.
 */
export function ErrorScreen({ title, description, children }: ErrorScreenProps) {
  return (
    // Taller and with less padding on a phone: at 70vh the block centres inside
    // its own box, which — with the nav above it — landed the words about a
    // third of the way down the screen rather than in the middle of it.
    // The screen under the nav (announcement bar plus nav bar, 7rem), so the
    // message sits in the middle of the space the reader sees. At 70vh it was
    // centred in the upper part of the page and read high.
    <div className="flex min-h-[calc(100dvh-7rem)] flex-col items-center justify-center px-6 py-16 text-center lg:py-24">
      <h1 className="type-h2 max-w-xl">
        {title}
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
        {description}
      </p>
      {/* Stacked equal-width buttons on mobile; inline row from sm up. */}
      <div className="mx-auto mt-9 flex w-full max-w-xs flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center [&>a]:text-center [&>button]:text-center">
        {children}
      </div>
    </div>
  );
}

/** Primary button/link — solid foreground fill. */
export const primaryAction =
  "rounded-full border border-transparent bg-foreground px-4 py-1.5 text-sm text-background transition-opacity hover:opacity-90 [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900";
