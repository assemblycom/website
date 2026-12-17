import { cn } from "@/lib/utils";

/**
 * A key moment in the article's text, marked with a dashed underline so a
 * skimming reader catches the launches and numbers that carry the story.
 */
export function KeyMoment({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "underline decoration-foreground/40 decoration-dashed decoration-1 underline-offset-[5px]",
        className,
      )}
    >
      {children}
    </span>
  );
}
