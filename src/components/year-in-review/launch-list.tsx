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
  // A launch the whole team built with no single lead: credited to the team,
  // with no list of names.
  wholeTeam?: boolean;
  // Everyone on a whole-team launch, when more people built it than are
  // named in `team`; the count after the faces makes up the difference.
  teamSize?: number;
  // A partner team credited by name of the team rather than its people,
  // closing the "With …" line.
  partner?: string;
  // A product picture; only a month's first launch shows one, so the
  // timeline reads as an article with a figure rather than a gallery.
  visual?: React.ReactNode;
}

// The lead's name sits on the artwork as a chip; the rest of the team opens
// under it when the reader hovers the image, so the figure stays quiet.
// Long teams stop at this many faces, and the hover line at this many
// names, with the rest as a count so the chip stays short.
const MAX_FACES = 5;
const MAX_NAMES = 4;

export function Credits({
  team,
  wholeTeam = false,
  teamSize = team.length,
  partner,
}: {
  team: string[];
  wholeTeam?: boolean;
  teamSize?: number;
  partner?: string;
}) {
  const [lead, ...rest] = team;
  if (!lead) return null;

  // Without a lead, faces with photos go first so the stack doesn't open on
  // a row of initials.
  const faces = wholeTeam
    ? [...team].sort((a, b) => Number(!photoFor(a)) - Number(!photoFor(b)))
    : team;
  const shown = faces.slice(0, MAX_FACES);
  const more = Math.max(teamSize, faces.length) - shown.length;
  // A whole-team credit stays one line; listing everyone runs too long.
  const others = wholeTeam ? [] : rest;

  return (
    <div
      tabIndex={others.length > 0 ? 0 : undefined}
      className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] rounded-md bg-background px-2 py-1 text-xs text-foreground dark-ui:bg-[#2c2c2c] dark-ui:text-[#ededed] dark-ui:ring-1 dark-ui:ring-white/[0.08] outline-none focus-visible:ring-1 focus-visible:ring-foreground"
    >
      {/* The team as one stack of faces, lead first, then the credit; the
          other names open on a line of their own on hover. */}
      <div className="flex items-center gap-1.5">
        <span aria-hidden className="flex shrink-0 items-center -space-x-1">
          {shown.map((name) => (
            <Avatar
              key={name}
              name={name}
              className="size-4 ring-[1.5px] ring-background dark-ui:ring-[#2c2c2c]"
            />
          ))}
        </span>
        {more > 0 && (
          <span aria-hidden className="-ml-0.5 text-muted-foreground">
            +{more}
          </span>
        )}
        <p>{wholeTeam ? "Built by the whole team" : `Led by ${lead}`}</p>
      </div>
      {others.length > 0 && (
        // Opens only from the sm breakpoint up: on a phone a tap would
        // otherwise unfold it over the picture.
        <p className="sr-only sm:group-hover/art:not-sr-only sm:group-focus-within/art:not-sr-only sm:group-hover/art:mt-1 sm:group-focus-within/art:mt-1 sm:group-hover/art:text-muted-foreground sm:group-focus-within/art:text-muted-foreground">
          With {others.slice(0, MAX_NAMES).join(", ")}
          {others.length > MAX_NAMES && ` +${others.length - MAX_NAMES}`}
          {partner && ` and ${partner}`}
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
            {/* On a phone the picture is small enough that its UI would sit
                under the credit chip, so it starts below the chip instead. */}
            <div className="absolute inset-0 max-sm:top-8">{launch.visual}</div>
          </div>
        ) : (
          <ImagePlaceholder ratio="aspect-[5/4]" />
        )}
        <Credits
          team={launch.team}
          wholeTeam={launch.wholeTeam}
          teamSize={launch.teamSize}
          partner={launch.partner}
        />
      </div>
      <figcaption className="type-caption mt-3 text-muted-foreground">
        {launch.name}
      </figcaption>
    </figure>
  );
}
