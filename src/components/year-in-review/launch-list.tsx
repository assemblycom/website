import fs from "node:fs";
import path from "node:path";
import { cn } from "@/lib/utils";
import { ImagePlaceholder } from "@/components/year-in-review/placeholder";

// Photos that are actually in the repo; anyone without one gets initials,
// so a missing file never shows as a broken image.
const TEAM_PHOTOS = new Set(
  fs.readdirSync(path.join(process.cwd(), "public/images/team")),
);

const plain = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

// Looked up by first name, so anyone credited here gets their photo as soon
// as public/images/team has a file named after them.
function photoFor(firstName: string) {
  const file = `${plain(firstName)}.jpg`;
  return TEAM_PHOTOS.has(file) ? `/images/team/${file}` : undefined;
}

function Avatar({ name, className }: { name: string; className?: string }) {
  const photo = photoFor(name);
  return photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo}
      alt=""
      className={cn("shrink-0 rounded-full object-cover", className)}
    />
  ) : (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-muted text-[8px] font-medium leading-none text-muted-foreground",
        className,
      )}
    >
      {name[0]}
    </span>
  );
}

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
      {/* The whole team as one stack of faces, lead first, then the
          credit; the other names open on a line of their own on hover. */}
      <div className="flex items-center gap-1.5">
        <span aria-hidden className="flex shrink-0 -space-x-1">
          {team.map((name) => (
            <Avatar
              key={name}
              name={name}
              className="size-4 ring-[1.5px] ring-background"
            />
          ))}
        </span>
        <p>Led by {lead}</p>
      </div>
      {rest.length > 0 && (
        <p className="sr-only group-hover/art:not-sr-only group-focus-within/art:not-sr-only group-hover/art:mt-1 group-focus-within/art:mt-1 group-hover/art:text-muted-foreground group-focus-within/art:text-muted-foreground">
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
