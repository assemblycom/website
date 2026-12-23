// The site's button pair as class strings, in a module of their own because
// cta.tsx is a client module: a server component that imports a string from
// it gets a client reference instead, which breaks once it is interpolated.

// The hero's own button pair (see hero-big.tsx), minus its experiment
// tracking, so the page's close is the same control its top opens with.
// Exported alongside SECONDARY_CTA so a landing page's hero opens on the same
// pair the footer closes on (see /enterprise).
export const PRIMARY_CTA =
  "inline-flex w-full shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-transparent bg-foreground px-4 py-3 text-center text-sm text-background transition-opacity hover:opacity-90 sm:w-auto sm:py-1.5 [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900";

/** The outline action that partners PRIMARY_CTA. Exported for the same
 * reason. */
export const SECONDARY_CTA =
  "inline-flex w-full shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-foreground/[0.03] bg-foreground/[0.05] px-4 py-3 text-center text-sm text-foreground transition-colors hover:bg-foreground/[0.08] sm:w-auto sm:py-1.5 [[data-theme=dark]_&]:border-white/20 [[data-theme=dark]_&]:text-white [[data-theme=dark]_&]:bg-transparent [[data-theme=dark]_&]:hover:bg-foreground/5";

/** SECONDARY_CTA frosted for a photo, as the photo heroes run it. A whole
 * string so server pages can pass it straight through. */
export const PHOTO_SECONDARY_CTA = `${SECONDARY_CTA} border-white/20! bg-white/10! backdrop-blur-md hover:bg-white/15!`;
