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
