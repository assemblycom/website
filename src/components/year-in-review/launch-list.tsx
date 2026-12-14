import { cn } from "@/lib/utils";
import { ImagePlaceholder } from "@/components/year-in-review/placeholder";

export interface Launch {
  name: string;
  // Who built it, by name, with the lead first. Empty until the credits are
  // confirmed.
  team: string[];
  // A product picture; only a month's first launch shows one, so the
  // timeline reads as an article with a figure rather than a gallery.
  visual?: React.ReactNode;
}

// The lead's name sits on the artwork as a chip; the rest of the team opens
// under it when the reader hovers the image, so the figure stays quiet.
function Credits({ team }: { team: string[] }) {
  const [lead, ...rest] = team;
  if (!lead) return null;

  return (
    <div
      tabIndex={rest.length > 0 ? 0 : undefined}
      className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] rounded-md bg-background px-2 py-1 text-xs text-foreground outline-none focus-visible:ring-1 focus-visible:ring-foreground"
    >
      <p>
        Led by {lead}
        {rest.length > 0 && (
          <span className="text-muted-foreground group-hover/art:hidden group-focus-within/art:hidden">
            {" "}
            +{rest.length}
          </span>
        )}
      </p>
      {rest.length > 0 && (
        <p className="sr-only group-hover/art:not-sr-only group-focus-within/art:not-sr-only group-hover/art:text-muted-foreground group-focus-within/art:text-muted-foreground">
          With {rest.join(", ")}
        </p>
      )}
    </div>
  );
}

/**
 * A month's figure: the picture of its lead launch, captioned with the
 * launch's name. The month's paragraph above names the rest.
 */
export function LaunchFigure({
  launch,
  className,
}: {
  launch: Launch;
  className?: string;
}) {
  return (
    <figure className={cn(className)}>
      <div className="group/art relative">
        {launch.visual ? (
          <div className="relative aspect-[5/4] w-full overflow-hidden rounded-lg bg-[var(--surface)]">
            {launch.visual}
          </div>
        ) : (
          <ImagePlaceholder ratio="aspect-[5/4]" />
        )}
        <Credits team={launch.team} />
      </div>
      <figcaption className="type-caption mt-3 text-muted-foreground">
        {launch.name}
      </figcaption>
    </figure>
  );
}
