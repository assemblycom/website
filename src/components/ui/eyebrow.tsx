import type { ReactNode } from "react";

/** The section eyebrow the homepage runs: a mono caps label over a heading. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="type-eyebrow mb-4 text-muted-foreground">{children}</p>;
}

/**
 * A heading with its eyebrow over it. Without one it renders the heading
 * alone, so a section that takes no eyebrow keeps exactly the layout it had;
 * with one, the pair takes the heading's slot as a single box, so grids and
 * ordered columns that place the heading still place it as one item.
 */
export function WithEyebrow({
  eyebrow,
  className,
  children,
}: {
  eyebrow?: string;
  className?: string;
  children: ReactNode;
}) {
  if (!eyebrow) return <>{children}</>;
  return (
    <div className={className}>
      <Eyebrow>{eyebrow}</Eyebrow>
      {children}
    </div>
  );
}
