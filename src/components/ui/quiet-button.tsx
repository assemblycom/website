// ─────────────────────────────────────────────────────────────────────────
// QUIET BUTTON — the outlined secondary action that closes a section.
//
// "Browse templates", "See full pricing", "Read the security overview": the
// same control, written out by hand in six places, which is why they had all
// drifted into the same mobile bug at once.
//
// A className rather than a component, because the call sites are a mix of
// next/link and plain <a>, and several add their own margin or order. Wrapping
// them in a component would mean a prop for every one of those; a shared class
// string leaves the element alone and still gives the shape one home.
//
// THE MOBILE SHAPE is the point of extracting it. Every copy was
// `inline-block … py-1.5`, so on a phone it came out as a small pill sized to
// its own text, sitting under a full-width paragraph — which reads as a
// leftover rather than as the section's next step — and at roughly 30px tall
// it was under the 44px minimum for something you tap.
//
// Full width with a real tap target on phones, back to its own size from sm.
// That is not a new idea: it is exactly what the hero's button pair already
// does (see the comment on /client-portal's hero), so this brings six
// stragglers onto a pattern the site had already settled.
// ─────────────────────────────────────────────────────────────────────────

// THE FILL, not an outline, in light. An outlined pill read as a ghost of a
// button on the warm page; ink at 5% lands a soft step under the page tone, so
// it keeps the page's warmth and ranks below the solid primary without
// looking disabled. The 3% edge only stops it melting into a panel of the
// same tone. Dark keeps the outline, where a fill reads as a grey slab.
export const QUIET_BUTTON =
  "block w-full rounded-full border border-foreground/[0.03] bg-foreground/[0.05] px-4 py-3 text-center text-sm text-foreground transition-colors hover:bg-foreground/[0.08] sm:inline-block sm:w-auto sm:py-1.5 sm:text-left [[data-theme=dark]_&]:border-white/25 [[data-theme=dark]_&]:hover:bg-white/[0.06] [[data-theme=dark]_&]:bg-transparent";
