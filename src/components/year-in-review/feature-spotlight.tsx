import { cn } from "@/lib/utils";

export interface SpotlightFeature {
  name: string;
  description: string;
  /** A product shot laid inside the gray card, which keeps its own size. */
  visual?: React.ReactNode;
}

type Pointer = "up" | "left" | "right";

// Each feature takes a different seat in a 12-column grid, so the three read
// as a staggered sequence: full width, pushed left, pushed right. The caption
// sits on the open side and its arrow points at the image.
const LAYOUTS: {
  image: string;
  ratio: string;
  caption: string;
  pointer: Pointer;
}[] = [
  {
    image: "md:col-span-12",
    ratio: "aspect-[16/9]",
    caption: "md:col-span-3 md:col-start-7",
    pointer: "up",
  },
  {
    image: "md:col-span-9",
    ratio: "aspect-[4/3]",
    caption: "md:col-span-3 md:self-end",
    pointer: "left",
  },
  {
    image: "md:col-span-9 md:col-start-4",
    ratio: "aspect-[4/3]",
    caption: "md:col-span-3 md:col-start-1 md:row-start-1 md:self-end",
    pointer: "right",
  },
];

const POINTER_ROTATION: Record<Pointer, string> = {
  up: "",
  left: "md:-rotate-90",
  right: "md:rotate-90",
};

// A thin arrow in the stroke style of the site's pager chevrons, drawn
// pointing up and turned toward the image on wider screens.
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
      className={cn("size-4 text-foreground", POINTER_ROTATION[pointer])}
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
    <div className={cn("flex flex-col gap-16 md:gap-24", className)}>
      {features.map(({ name, description, visual }, i) => {
        const layout = LAYOUTS[i % LAYOUTS.length];
        return (
          <figure
            key={name}
            className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-x-6 md:gap-y-5"
          >
            {/* The pictures hide themselves from assistive tech; a control
                inside one, like a replay button, stays reachable. */}
            <div
              className={cn(
                "relative w-full overflow-hidden rounded-lg bg-[var(--surface)]",
                layout.ratio,
                layout.image,
              )}
            >
              {visual}
            </div>
            <figcaption
              className={cn(
                "type-caption flex max-w-[18rem] flex-col gap-2 text-pretty",
                layout.caption,
                layout.pointer === "right" &&
                  "md:ml-auto md:items-end md:text-right",
              )}
            >
              <PointerArrow pointer={layout.pointer} />
              <p>
                <span className="text-foreground">{name}</span>{" "}
                <span className="text-muted-foreground">{description}</span>
              </p>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
