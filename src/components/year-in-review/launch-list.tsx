import { cn } from "@/lib/utils";
import { ImagePlaceholder } from "@/components/year-in-review/placeholder";

export interface Launch {
  name: string;
  // Who built it, by name, with the lead first. Empty until the credits are
  // confirmed.
  team: string[];
  // A product picture for the card; launches without one keep the stand-in.
  visual?: React.ReactNode;
}

// The lead's name sits on the artwork as a chip; the rest of the team opens
// under it when the reader hovers the image, so the card stays quiet.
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
 * A month's launches as images, the first one featured at half the row and
 * the rest beside it as smaller portrait cards. Each carries only its name;
 * the month's paragraph above tells the story.
 */
export function LaunchList({
  launches,
  className,
}: {
  launches: Launch[];
  className?: string;
}) {
  return (
    <ol
      className={cn(
        "grid gap-x-5 gap-y-8 sm:grid-cols-2 md:grid-cols-4",
        className,
      )}
    >
      {launches.map((launch, i) => (
        <li
          key={launch.name}
          className={cn(i === 0 && "sm:col-span-2 md:row-span-2")}
        >
          <figure>
            <div className="group/art relative">
              {launch.visual ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[var(--surface)]">
                  {launch.visual}
                </div>
              ) : (
                <ImagePlaceholder ratio="aspect-[4/5]" />
              )}
              <Credits team={launch.team} />
            </div>
            <figcaption className="type-caption mt-3 text-foreground">
              {launch.name}
            </figcaption>
          </figure>
        </li>
      ))}
    </ol>
  );
}
