/**
 * The solutions pages' own button pair, copied from their heroes. The shared
 * PRIMARY_CTA goes pure white in dark, which is right on the closing band's
 * gradient but glares on a plain page; these follow --foreground instead.
 */
export const PAGE_PRIMARY =
  "inline-flex w-full items-center justify-center rounded-full border border-transparent bg-foreground px-4 py-3 text-center text-sm text-background transition-opacity hover:opacity-90 sm:w-auto sm:py-1.5 [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900";
export const PAGE_SECONDARY =
  "inline-flex w-full items-center justify-center rounded-full border border-foreground/[0.03] bg-foreground/[0.05] px-4 py-3 text-center text-sm text-foreground transition-colors hover:bg-foreground/[0.08] sm:w-auto sm:py-1.5 [[data-theme=dark]_&]:border-foreground/20 [[data-theme=dark]_&]:bg-transparent [[data-theme=dark]_&]:hover:bg-foreground/5";

/** A tray holding a product window takes the darkest step in dark, so the window lifts off it. */
export const WINDOW_TRAY_DARK = "[[data-theme=dark]_&]:bg-[var(--card)]";

/**
 * Card type and padding, read off /client-portal's cards so the two pages set
 * a card the same way: 16px title, 14px relaxed body, 24/32px padding.
 */
export const CARD_PAD = "p-6 md:p-8";
export const CARD_TITLE = "text-base leading-snug text-foreground";
export const CARD_BODY =
  "mt-2 text-pretty text-sm leading-relaxed text-muted-foreground";

/**
 * The page's feature card: a grey tile with an icon at the top and its title
 * and line below it, titles level across a row. The build-vs-buy and
 * managed-security sections share it so the page draws one card, not two.
 */
export function IconCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <li className={`flex flex-col rounded-3xl bg-[var(--surface)] ${CARD_PAD}`}>
      {/* Dark takes the client-portal proof tiles' white wash, not the page's
          near-black ground. */}
      <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background text-foreground [[data-theme=dark]_&]:border-transparent [[data-theme=dark]_&]:bg-white/[0.06] [[data-theme=dark]_&]:text-muted-foreground">
        {icon}
      </span>
      <h3 className={`mt-6 md:mt-14 ${CARD_TITLE}`}>{title}</h3>
      <p className={CARD_BODY}>{body}</p>
    </li>
  );
}

/** The demo firm's logo, filling whatever brand tile it is dropped into. */
export const FIRM_LOGO = (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src="/images/enterprise/cedarline-logo.png"
    alt=""
    className="size-full rounded-[inherit] object-cover"
  />
);

/** Assembly's mark, the three stepped bars of logo-mark.svg, in currentColor. */
export function AssemblyMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 139 139"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M138.878 100.104V123.552C138.878 131.844 132.142 138.57 123.832 138.57H4.14569C0.460605 138.57 -1.38657 134.121 1.21984 131.521L29.2747 103.532C31.4737 101.338 34.4597 100.104 37.5707 100.104H138.888H138.878Z" />
      <path d="M138.879 47.1379V70.5811C138.879 78.8728 132.143 85.5986 123.829 85.5986H47.2427L82.3575 50.5654C84.5565 48.3712 87.5379 47.1379 90.6489 47.1379H138.884H138.879Z" />
      <path d="M138.879 4.1366V17.6205C138.879 25.9122 132.143 32.638 123.829 32.638H100.325L131.815 1.21717C134.421 -1.38353 138.879 0.459594 138.879 4.1366Z" />
    </svg>
  );
}

/** Jordan Reyes, the solutions architect, wherever the page shows him. */
export const ARCHITECT_PHOTO = "/images/enterprise/avatar-jordan.jpg";

/** A card one step above its window, the way the dark references layer. */
export const CARD_TINT = "bg-[var(--mock-well-soft)]";

/**
 * The firm's orange, sampled from its logo. The screens' one accent, kept to
 * small marks (a progress fill) on neutral surfaces.
 */
// Dark mixes it into the window's near-black: at full strength it was the
// hottest thing on the dark page.
export const FIRM_ACCENT =
  "bg-[#f84505] [[data-theme=dark]_&]:bg-[color-mix(in_oklab,#f84505_62%,#101010)]";

/**
 * The client portals' nav colour on this page. The default slab is near-black,
 * which read as our chrome rather than a firm's brand; this is the firm colour
 * the comparison pages already draw their portal in. In dark it is mixed down
 * toward black the way --mock-brand-slab is, so it sits with the dark window
 * instead of glowing beside it. Set PORTAL_BRAND_VARS on an ancestor.
 */
// Written out rather than built from ORBIT.color: Tailwind only emits classes
// it can read whole in the source. Keep the hex in step with ORBIT.
export const PORTAL_BRAND_VARS =
  "[--portal-brand:#45627A] [[data-theme=dark]_&]:[--portal-brand:color-mix(in_oklab,#45627A_45%,#121212)]";
export const PORTAL_BRAND = "var(--portal-brand)";

/**
 * Lifts a product window off the page's grey tray in light, where the two
 * grounds (#fcfcfd on #f5f5f5) and the hairline between them were close enough
 * that the screen melted into its card. The window goes to white, its outer
 * edge takes the tray's darker rung. Resting nav labels come up to the soft
 * ink in both themes, so the rows around the open one stay readable. Put it
 * on the element wrapping the window.
 */
export const WINDOW_LIFT = `rounded-t-xl ${PORTAL_BRAND_VARS} light-ui:[--mock-window:#ffffff] [--mock-nav-rest:var(--mock-ink-soft)] light-ui:[&>div]:border-[var(--surface-3)]`;
