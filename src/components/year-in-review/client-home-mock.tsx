import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { cn } from "@/lib/utils";

// 5:4, the shape of a month's figure in the article column.
const CANVAS_W = 640;
const CANVAS_H = 512;

const BANNER = "/year-in-review/client-home-banner.webp";
// Fine noise from an SVG turbulence filter, tiled over the banner.
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>',
)}")`;

const MUTED = "text-[color:var(--mock-nav-rest)]";

const ACTIONS = [
  { verb: "Submit", noun: "forms" },
  { verb: "Sign", noun: "contracts" },
  { verb: "Complete", noun: "tasks" },
];

/** A dynamic field as the editor draws it: its tag in a quiet chip. The
    chip is a faint tint of the ink rather than white, so it reads on any of
    the grays behind it, and its padding is in em so it stays balanced at
    the welcome's size and the rows'. */
function Field({ children }: { children: React.ReactNode }) {
  return (
    <span className="mx-0.5 inline-block rounded-[6px] border border-[var(--mock-ink)]/[0.07] bg-[var(--mock-ink)]/[0.04] px-[0.3em] py-[0.22em] text-[color:var(--mock-nav-rest)]">
      {children}
    </span>
  );
}

/**
 * The Client home redesign picture: the home page editor, cropped off the
 * card's right and bottom edges like a screenshot, with the welcome, banner
 * and action items a client sees.
 */
export function ClientHomeMock() {
  return (
    <MockCanvas width={CANVAS_W} height={CANVAS_H}>
      <div className="absolute left-[56px] top-[72px] h-[800px] w-[640px] rounded-[18px] bg-[var(--mock-window)] text-[color:var(--mock-ink)]">
        <div className="mx-6 mt-5 flex w-fit rounded-[10px] bg-[var(--mock-well-2)] p-1 text-[13px] leading-none">
          <span className="rounded-[7px] bg-[var(--mock-raise)] px-3 py-2">
            Editor
          </span>
          <span className={cn("px-3 py-2", MUTED)}>Preview</span>
        </div>

        <div className="mx-6 mt-5 rounded-[14px] bg-[var(--mock-well-2)] p-6">
          <p className="flex items-center gap-2 text-[22px] leading-none">
            Welcome, <Field>{"{{client.firstName}}"}</Field>
          </p>
          <p className={cn("mt-3 text-[14px] leading-none", MUTED)}>
            Here&apos;s what needs your attention today
          </p>
          {/* The banner art, softened with a slight blur and lower
              contrast, under a fine grain so its gradient reads as print
              rather than a hard render. */}
          <div className="relative mt-6 h-[150px] overflow-hidden rounded-[10px] bg-[var(--mock-well-3)]">
            <div
              className="absolute -inset-2 bg-cover bg-center"
              style={{
                backgroundImage: `url(${BANNER})`,
                filter: "blur(3px) contrast(0.88) saturate(0.9)",
              }}
            />
            {/* Lifts the black to a soft charcoal; "lighten" leaves the
                brighter blue as it is. */}
            <div className="absolute inset-0 bg-[#2f2f2f] mix-blend-lighten" />
            <div
              className="absolute inset-0 opacity-[0.22] mix-blend-overlay"
              style={{ backgroundImage: GRAIN, backgroundSize: "100px" }}
            />
          </div>
          <div className="mt-5 rounded-[12px] bg-[var(--mock-raise)] p-4">
            <p className="text-[14px] leading-none">Your actions</p>
            <div className="mt-4 flex flex-col gap-2">
              {ACTIONS.map(({ verb, noun }) => (
                <p
                  key={noun}
                  className="rounded-[8px] bg-[var(--mock-well)] px-3.5 py-3 text-[14px] leading-none"
                >
                  {verb} <Field>{"{{N}}"}</Field> {noun}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MockCanvas>
  );
}
