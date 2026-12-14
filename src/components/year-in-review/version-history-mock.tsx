import { IconEllipsis } from "@/components/home/mock-icons";
import { cn } from "@/lib/utils";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";

// Rows sit concentric with the card: their radius is the card's less its padding.
const CARD_RADIUS = 18;
const CARD_PAD = 10;
const ROW_RADIUS = CARD_RADIUS - CARD_PAD;

// 4:3, the shape of the third spotlight seat, sized so the window's type
// matches the pictures above it.
const CANVAS_W = 800;
const CANVAS_H = 600;

const TEXT = "text-[14px] leading-none";
const SMALL = "text-[12px] leading-none";
const MUTED = "text-[color:var(--mock-nav-rest)]";
const LIVE =
  "bg-[var(--mock-positive-bg)] text-[color:var(--mock-positive-fg)]";

const VERSIONS = [
  {
    title: "Due dates and overdue filter",
    meta: "Today, 7:38 AM, Priya Natarajan",
    live: true,
  },
  {
    title: "Kickoff step renamed",
    meta: "Yesterday, 4:12 PM, Priya Natarajan",
  },
  {
    title: "Fixed W-9 upload file types",
    meta: "Yesterday, 10:05 AM, Marcus Lee",
  },
  {
    title: "New documents-pending email",
    meta: "Sep 1, 2:47 PM, Priya Natarajan",
  },
];

function GroupLabel({ children }: { children: React.ReactNode }) {
  return <p className={cn("mt-5 px-3.5", MUTED, SMALL)}>{children}</p>;
}

/**
 * The App versioning picture: just the version history panel, floated on the
 * card like the chat pictures above it, with the live version on top.
 */
export function VersionHistoryMock() {
  return (
    <MockCanvas width={CANVAS_W} height={CANVAS_H} narrowZoom={1.3}>
      <div
        className="absolute left-1/2 top-1/2 w-[360px] -translate-x-1/2 -translate-y-1/2 bg-[var(--mock-raise)] text-[color:var(--mock-ink)]"
        style={{ borderRadius: CARD_RADIUS, padding: CARD_PAD }}
      >
        <p className={cn("px-3.5 pt-3", TEXT)}>Version history</p>

        <GroupLabel>Unpublished changes</GroupLabel>
        <div
          className="mt-2 bg-[var(--mock-well-2)] px-3.5 py-3.5"
          style={{ borderRadius: ROW_RADIUS }}
        >
          <span className={TEXT}>Draft</span>
        </div>

        <GroupLabel>Published versions</GroupLabel>
        <div className="mt-2 flex flex-col gap-1.5">
          {/* On a phone the panel is drawn larger, so it drops the oldest
              version to keep some room above and below it. */}
          {VERSIONS.map((v, i) => (
            <div
              key={v.title}
              className={cn(
                "flex items-start gap-2 bg-[var(--mock-well)] px-3.5 py-3",
                i === VERSIONS.length - 1 && "max-sm:hidden",
              )}
              style={{ borderRadius: ROW_RADIUS }}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={cn("truncate", TEXT)}>{v.title}</span>
                  {v.live ? (
                    <span
                      className={cn(
                        "shrink-0 rounded-[5px] px-1.5 py-[3px]",
                        LIVE,
                        SMALL,
                      )}
                    >
                      Live
                    </span>
                  ) : null}
                </div>
                <p className={cn("mt-2 truncate", MUTED, SMALL)}>{v.meta}</p>
              </div>
              <IconEllipsis
                className={cn("mt-px size-[14px] shrink-0", MUTED)}
              />
            </div>
          ))}
        </div>
      </div>
    </MockCanvas>
  );
}
