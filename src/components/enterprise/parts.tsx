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
    <li className="flex flex-col rounded-3xl bg-[var(--surface)] p-6 md:p-7">
      <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background text-foreground">
        {icon}
      </span>
      <h3 className="mt-14 text-lg text-foreground">{title}</h3>
      <p className="mt-1.5 text-pretty text-muted-foreground">{body}</p>
    </li>
  );
}

/**
 * Lifts a product window off the page's grey tray in light, where the two
 * grounds (#fcfcfd on #f5f5f5) and the hairline between them were close enough
 * that the screen melted into its card. The window goes to white, its outer
 * edge takes the tray's darker rung, it gets a soft shadow, and resting nav
 * labels come up one ink step. Light only: dark's window already sits a clear
 * step above its tray. Put it on the element wrapping the window, with room
 * around it for the shadow.
 */
export const WINDOW_LIFT =
  "rounded-t-xl light-ui:[--mock-window:#ffffff] light-ui:[--mock-nav-rest:var(--mock-ink-soft)] light-ui:[&>div]:border-[var(--surface-3)] light-ui:shadow-[0_1px_3px_rgba(16,24,40,0.06),0_6px_24px_-6px_rgba(16,24,40,0.12)]";
