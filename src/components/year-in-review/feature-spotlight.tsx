import { cn } from "@/lib/utils";
import { Credits } from "@/components/year-in-review/launch-list";

export interface SpotlightFeature {
  name: string;
  description: React.ReactNode;
  /** A product shot laid inside the gray card, which keeps its own size. */
  visual?: React.ReactNode;
  /** Who built it, lead first, credited on the picture like the launches. */
  team?: string[];
}

type Pointer = "up" | "left" | "right";

// Each feature takes a different seat in a 12-column grid, so the three read
// as a staggered sequence: full width, pushed left, pushed right. The caption
// sits on the open side and its arrow points at the image. Phone-width cards
// go square, so the zoomed-in product UI has the height to stay readable.
const LAYOUTS: {
  image: string;
  ratio: string;
  caption: string;
  pointer: Pointer;
}[] = [
  {
    image: "lg:col-span-12",
    ratio: "aspect-square @[520px]:aspect-[16/9]",
    caption: "lg:col-span-3 lg:col-start-7",
    pointer: "up",
  },
  {
    image: "lg:col-span-9",
    ratio: "aspect-square @[520px]:aspect-[4/3]",
    caption: "lg:col-span-3 lg:self-end",
    pointer: "left",
  },
  {
    image: "lg:col-span-9 lg:col-start-4",
    ratio: "aspect-square @[520px]:aspect-[4/3]",
    caption: "lg:col-span-3 lg:col-start-1 lg:row-start-1 lg:self-end",
    pointer: "right",
  },
];

const POINTER_ROTATION: Record<Pointer, string> = {
  up: "",
  left: "lg:-rotate-90",
  right: "lg:rotate-90",
};

// A thin arrow in the stroke style of the site's pager chevrons, drawn
// pointing up and turned toward the image on wide screens. Below lg the
// captions sit under their pictures, since a three-column caption beside a
// picture is too narrow to read on a tablet, and there the arrow is dropped:
// a caption right under its picture needs no pointer.
function PointerArrow({ pointer }: { pointer: Pointer }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn(
        "hidden size-4 text-foreground lg:block",
        POINTER_ROTATION[pointer],
      )}
    >
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  );
}

/**
 * The latest launches as large images with a short caption beside each,
 * ahead of the month by month calendar.
 */
export function FeatureSpotlight({
  features,
  className,
}: {
  features: SpotlightFeature[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-12 md:gap-24", className)}>
      {features.map(({ name, description, visual, team }, i) => {
        const layout = LAYOUTS[i % LAYOUTS.length];
        return (
          <figure
            key={name}
            className="@container grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-5"
          >
            {/* The pictures hide themselves from assistive tech; a control
                inside one, like a replay button, stays reachable. */}
            <div
              className={cn(
                "group/art relative w-full overflow-hidden rounded-lg bg-[var(--surface)]",
                layout.ratio,
                layout.image,
              )}
            >
              {visual}
              {team && <Credits team={team} />}
            </div>
            <figcaption
              className={cn(
                "type-caption flex max-w-[36rem] flex-col lg:max-w-[18rem] gap-2 text-pretty",
                layout.caption,
                layout.pointer === "right" &&
                  "lg:ml-auto lg:items-end lg:text-right",
              )}
            >
              <PointerArrow pointer={layout.pointer} />
              <p>
                {/* The name reads as the caption's opening sentence, not a
                    heading: darker, and closed with a period. */}
                <span className="text-foreground">{name}.</span>{" "}
                <span className="text-muted-foreground">{description}</span>
              </p>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
