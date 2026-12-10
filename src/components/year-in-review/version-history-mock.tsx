import {
  IconBookBlank,
  IconClock,
  IconDots,
  IconGear,
  IconSearch,
} from "@/components/home/mock-icons";
import { WorkspaceSidebar } from "@/components/home/workspace-sidebar";
import {
  MOCK_MICRO,
  MOCK_PRIMARY,
  MOCK_SECONDARY,
} from "@/components/ui/mock-type";
import { cn } from "@/lib/utils";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";

const CANVAS_W = 1020;
// 4:3, the shape of the third spotlight seat.
const CANVAS_H = 765;

const LINE = "border-[var(--mock-line)]";
const ICON = "size-[12px] shrink-0";
const CONTROL = "flex h-[24px] items-center gap-1 rounded";
// The icon-only settings button.
const ICON_BUTTON =
  "flex size-[24px] items-center justify-center rounded border bg-[var(--mock-window)] border-[var(--mock-line)]";
// Both panels open on a header row of the same height, so the version
// history's title and the app's toolbar sit on one line.
const HEADER =
  "flex h-[44px] shrink-0 items-center border-b border-[var(--mock-line)] px-3";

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

const STATUS = {
  review: "bg-[var(--mock-warning-bg)] text-[color:var(--mock-warning-fg)]",
  new: "bg-[var(--mock-well-2)] text-[color:var(--mock-ink)]",
  complete: "bg-[var(--mock-positive-bg)] text-[color:var(--mock-positive-fg)]",
};

const TILE = {
  blue: "bg-[var(--mock-avatar-a-bg)] text-[color:var(--mock-avatar-a-fg)]",
  purple: "bg-[var(--mock-avatar-b-bg)] text-[color:var(--mock-avatar-b-fg)]",
  green: "bg-[var(--mock-avatar-c-bg)] text-[color:var(--mock-avatar-c-fg)]",
  amber: "bg-[var(--mock-warning-bg)] text-[color:var(--mock-warning-fg)]",
  red: "bg-[var(--mock-negative-bg)] text-[color:var(--mock-negative-fg)]",
};

const ROWS = [
  {
    initials: "AC",
    company: "Alderwood Co",
    status: "In progress",
    tone: STATUS.review,
    submitted: "",
    owner: "Priya N.",
    tile: TILE.amber,
  },
  {
    initials: "AM",
    company: "Ardent Media",
    status: "Submitted",
    tone: STATUS.complete,
    submitted: "Dec 8",
    owner: "Marcus L.",
    tile: TILE.purple,
  },
  {
    initials: "AC",
    company: "Ashford Consulting",
    status: "Not started",
    tone: STATUS.new,
    submitted: "",
    owner: "Dana W.",
    tile: TILE.red,
  },
  {
    initials: "AR",
    company: "Aspen Ridge",
    status: "Not started",
    tone: STATUS.new,
    submitted: "",
    owner: "Priya N.",
    tile: TILE.blue,
  },
  {
    initials: "BP",
    company: "Beaumont Partners",
    status: "Submitted",
    tone: STATUS.complete,
    submitted: "Dec 2",
    owner: "Marcus L.",
    tile: TILE.green,
  },
  {
    initials: "BL",
    company: "Bristow & Lane",
    status: "Not started",
    tone: STATUS.new,
    submitted: "",
    owner: "Dana W.",
    tile: TILE.purple,
  },
  {
    initials: "CH",
    company: "Cedar Hollow",
    status: "In progress",
    tone: STATUS.review,
    submitted: "",
    owner: "Priya N.",
    tile: TILE.amber,
  },
  {
    initials: "CW",
    company: "Coldwater Group",
    status: "Not started",
    tone: STATUS.new,
    submitted: "",
    owner: "Marcus L.",
    tile: TILE.blue,
  },
  {
    initials: "DE",
    company: "Dunmore & Ellis",
    status: "Submitted",
    tone: STATUS.complete,
    submitted: "Nov 28",
    owner: "Dana W.",
    tile: TILE.green,
  },
  {
    initials: "EH",
    company: "Elmhurst Advisory",
    status: "In progress",
    tone: STATUS.review,
    submitted: "",
    owner: "Priya N.",
    tile: TILE.purple,
  },
  {
    initials: "FL",
    company: "Fairhaven Labs",
    status: "Not started",
    tone: STATUS.new,
    submitted: "",
    owner: "Marcus L.",
    tile: TILE.blue,
  },
  {
    initials: "GS",
    company: "Granite Street",
    status: "Submitted",
    tone: STATUS.complete,
    submitted: "Nov 21",
    owner: "Dana W.",
    tile: TILE.amber,
  },
  {
    initials: "HM",
    company: "Harbor Mill",
    status: "Not started",
    tone: STATUS.new,
    submitted: "",
    owner: "Priya N.",
    tile: TILE.red,
  },
];

const TABLE_COLS = "grid grid-cols-[1fr_96px_80px_100px] items-center";

function VersionPanel() {
  return (
    <div className={cn("flex w-[340px] shrink-0 flex-col border-r", LINE)}>
      <div className={HEADER}>
        <span className={MOCK_PRIMARY}>Version history</span>
      </div>
      <div className="flex flex-col px-3 pt-1">
        <p
          className={cn(
            "mt-4 px-0.5 text-[color:var(--mock-nav-rest)]",
            MOCK_SECONDARY,
          )}
        >
          Unpublished changes
        </p>
        <div className="mt-2 rounded border border-[var(--mock-well-3)] bg-[var(--mock-well-2)] px-2.5 py-2.5">
          <span className={MOCK_PRIMARY}>Draft</span>
        </div>

        <p
          className={cn(
            "mt-4 px-0.5 text-[color:var(--mock-nav-rest)]",
            MOCK_SECONDARY,
          )}
        >
          Published versions
        </p>
        <div className="mt-2 flex flex-col gap-1.5">
          {VERSIONS.map((v) => (
            <div
              key={v.title}
              className={cn(
                "flex items-start gap-2 rounded border bg-[var(--mock-window)] px-2.5 py-2",
                LINE,
              )}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className={cn("truncate", MOCK_PRIMARY)}>
                    {v.title}
                  </span>
                  {v.live ? (
                    <span
                      className={cn(
                        "shrink-0 rounded px-1.5 py-[3px]",
                        STATUS.complete,
                        MOCK_SECONDARY,
                      )}
                    >
                      Live
                    </span>
                  ) : null}
                </div>
                <p
                  className={cn(
                    "mt-1.5 truncate text-[color:var(--mock-nav-rest)]",
                    MOCK_SECONDARY,
                  )}
                >
                  {v.meta}
                </p>
              </div>
              <IconDots
                className={cn(ICON, "text-[color:var(--mock-nav-rest)]")}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AppPreview() {
  return (
    <div className="flex min-w-0 flex-1 flex-col bg-[var(--mock-well)]">
      {/* Every control in the bar is one height, one text size and one
          radius, so they line up as a set. */}
      <div
        className={cn(
          HEADER,
          "gap-3 whitespace-nowrap bg-[var(--mock-window)] pr-[92px] [&>*]:shrink-0",
          MOCK_PRIMARY,
        )}
      >
        <div className={cn(CONTROL, "gap-0 bg-[var(--mock-well-2)] p-[2px]")}>
          <span className="flex h-full items-center rounded-[2px] bg-[var(--mock-window)] px-2">
            Team view
          </span>
          <span className="flex h-full items-center px-2 text-[color:var(--mock-nav-rest)]">
            Client view
          </span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {/* Active: this is the button that opened the version history. */}
          <span
            className={cn(
              CONTROL,
              "bg-[var(--mock-well-2)] px-2 text-[color:var(--mock-ink)]",
            )}
          >
            <IconClock className="size-[11px]" />
            Published 30m ago
          </span>
          <span className={ICON_BUTTON}>
            <IconGear className="size-[11px]" />
          </span>
        </div>
      </div>

      {/* Taller than the frame on purpose, so the app card runs off the foot
          the way the page under it would. Its right edge sits on the frame's,
          so it drops that border. */}
      <div
        className={cn(
          "ml-3 mt-3 h-[720px] rounded-tl border border-r-0 bg-[var(--mock-window)] px-4 pt-5",
          LINE,
        )}
      >
        <p className={MOCK_PRIMARY}>Welcome to Client intake</p>
        <p
          className={cn(
            "mt-1.5 text-[color:var(--mock-nav-rest)]",
            MOCK_SECONDARY,
          )}
        >
          Collect what you need from new clients before kickoff.
        </p>

        <div className={cn("mt-6 flex items-center", MOCK_SECONDARY)}>
          <span
            className={cn(
              "flex h-[24px] w-[150px] items-center gap-1.5 rounded border px-2 text-[color:var(--mock-nav-rest)]",
              LINE,
            )}
          >
            <IconSearch className="size-[11px]" />
            Search companies
          </span>
        </div>

        <div className={cn("mr-4 mt-3 rounded border", LINE)}>
          <div
            className={cn(
              TABLE_COLS,
              "border-b bg-[var(--mock-well)] px-2.5 py-2 text-[color:var(--mock-nav-rest)]",
              LINE,
              MOCK_SECONDARY,
            )}
          >
            <span>Company</span>
            <span>Status</span>
            <span>Submitted</span>
            <span>Owner</span>
          </div>
          {ROWS.map((r, i) => (
            <div
              key={r.company}
              className={cn(
                TABLE_COLS,
                "px-2.5 py-[7px]",
                i > 0 && "border-t",
                LINE,
                MOCK_PRIMARY,
              )}
            >
              <span className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex size-[20px] items-center justify-center rounded",
                    r.tile,
                    MOCK_MICRO,
                  )}
                >
                  {r.initials}
                </span>
                {r.company}
              </span>
              <span>
                <span
                  className={cn(
                    "rounded px-1.5 py-[3px]",
                    r.tone,
                    MOCK_SECONDARY,
                  )}
                >
                  {r.status}
                </span>
              </span>
              <span className="text-[color:var(--mock-nav-rest)]">
                {r.submitted || "–"}
              </span>
              <span className="text-[color:var(--mock-nav-rest)]">
                {r.owner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * The App versioning picture: the app open with its version history beside
 * it, held off the card's top and left and running off its right and foot.
 */
export function VersionHistoryMock() {
  return (
    <MockCanvas width={CANVAS_W} height={CANVAS_H} className="mock-foot-fade">
      <div
        className={cn(
          "mock-lit-edge absolute bottom-0 left-[52px] right-[-80px] top-[44px] flex overflow-hidden rounded-tl bg-[var(--mock-window)] text-[color:var(--mock-ink)]",
        )}
      >
        <WorkspaceSidebar
          active="Client intake"
          apps={[{ icon: <IconBookBlank />, label: "Client intake" }]}
          className="flex w-[168px] light-ui:!bg-[var(--mock-well-2)]"
        />
        <VersionPanel />
        <AppPreview />
      </div>
    </MockCanvas>
  );
}
