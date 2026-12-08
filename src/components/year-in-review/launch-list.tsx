import Image from "next/image";
import { cn } from "@/lib/utils";
import { TEAM } from "@/lib/team";
import { ImagePlaceholder } from "@/components/year-in-review/placeholder";

export interface Launch {
  name: string;
  description: string;
  // Keys into TEAM. Empty until the credits are confirmed, which shows grey
  // stand-ins so the card keeps its final shape.
  team: string[];
}

const PLACEHOLDER_CREDITS = 4;

function Credits({ team }: { team: string[] }) {
  const members = team
    .map((key) => TEAM.find((m) => m.value === key))
    .filter((m) => m !== undefined);

  return (
    <div>
      <p className="type-caption text-muted-foreground">Built by</p>
      <div className="mt-1.5 flex -space-x-1.5">
        {members.length > 0
          ? members.map((m) => (
              <Image
                key={m.value}
                src={m.avatar}
                alt={m.label}
                title={m.label}
                width={28}
                height={28}
                className="size-7 rounded-full object-cover ring-2 ring-background"
              />
            ))
          : Array.from({ length: PLACEHOLDER_CREDITS }, (_, i) => (
              <span
                key={i}
                aria-hidden
                className="size-7 rounded-full bg-[var(--surface)] ring-2 ring-background"
              />
            ))}
      </div>
    </div>
  );
}

/**
 * A month's launches as compact cards. The artwork is a small product crop
 * rather than a full-width shot, so it works with whatever imagery exists.
 */
export function LaunchList({
  launches,
  className,
}: {
  launches: Launch[];
  className?: string;
}) {
  return (
    <ol className={cn("grid gap-x-8 gap-y-12 md:grid-cols-3", className)}>
      {launches.map((launch) => (
        <li key={launch.name} className="flex flex-col">
          <ImagePlaceholder ratio="aspect-[4/3]" />
          <h3 className="type-h4 mt-4 text-balance text-foreground">
            {launch.name}
          </h3>
          <p className="type-body mt-1.5 text-pretty text-muted-foreground">
            {launch.description}
          </p>
          <div className="mt-auto pt-6">
            <Credits team={launch.team} />
          </div>
        </li>
      ))}
    </ol>
  );
}
