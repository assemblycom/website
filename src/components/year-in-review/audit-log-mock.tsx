import {
  IconBolt,
  IconChevronDown,
  IconPerson,
} from "@/components/home/mock-icons";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { cn } from "@/lib/utils";

// 4:5, the shape of a month's featured launch card.
const CANVAS_W = 640;
const CANVAS_H = 800;

const MUTED = "text-[color:var(--mock-nav-rest)]";
const COLUMNS = "grid grid-cols-[200px_76px_170px_140px] items-center gap-4";

// The team from the other pictures, at a made-up firm; the addresses come from
// the range kept for examples, so none of it points at anyone real.
const ROWS = [
  { name: "Priya Natarajan", initials: "PN", event: "Session started" },
  { name: "Marcus Lee", initials: "ML", event: "Invoice sent" },
  { name: "Priya Natarajan", initials: "PN", event: "Contract sent" },
  { name: "Dana Whitfield", initials: "DW", event: "Client created" },
  { name: "Marcus Lee", initials: "ML", event: "Form shared" },
  { name: "Priya Natarajan", initials: "PN", event: "Session ended" },
  { name: "Dana Whitfield", initials: "DW", event: "File uploaded" },
  { name: "Marcus Lee", initials: "ML", event: "Task completed" },
].map((row, i) => ({
  ...row,
  email: `${row.name.split(" ")[0].toLowerCase()}@harbormill.com`,
  ip: `203.0.113.${[24, 61, 24, 108, 61, 24, 108, 61][i]}`,
}));

function Filter({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <span className="flex items-center gap-1.5 rounded-[8px] bg-[var(--mock-raise)] px-2.5 py-2 text-[13px] leading-none">
      <Icon className="size-[13px]" />
      {children}
      <IconChevronDown className={cn("size-[9px]", MUTED)} />
    </span>
  );
}

/**
 * The Audit log picture: the workspace's log of who did what and when,
 * cropped off the card's right and bottom edges like a screenshot.
 */
export function AuditLogMock() {
  return (
    <MockCanvas width={CANVAS_W} height={CANVAS_H}>
      <div className="absolute left-[56px] top-[72px] h-[800px] w-[720px] rounded-[18px] bg-[var(--mock-window)] px-7 pt-7 text-[color:var(--mock-ink)]">
        <p className="text-[24px] leading-none">Audit log</p>
        <p className={cn("mt-3 text-[14px] leading-none", MUTED)}>
          Track changes and activity from the past 12 months.
        </p>
        <div className="mt-6 flex gap-2 border-t border-[var(--mock-line)] pt-5">
          <Filter icon={IconPerson}>User</Filter>
          <Filter icon={IconBolt}>Event</Filter>
        </div>

        <div
          className={cn(
            COLUMNS,
            "mt-6 border-b border-[var(--mock-line)] px-3 pb-3 text-[13px] leading-none",
            MUTED,
          )}
        >
          <span>Actor</span>
          <span>Source</span>
          <span>Event</span>
          <span>IP Address</span>
        </div>
        {ROWS.map((row, i) => (
          <div
            key={i}
            className={cn(
              COLUMNS,
              "border-b border-[var(--mock-line)] px-3 py-3.5 text-[14px] leading-none",
            )}
          >
            <span className="flex items-center gap-3">
              <span className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[var(--mock-well-3)] text-[11px]">
                {row.initials}
              </span>
              <span className="min-w-0">
                <span className="block text-[13px]">{row.name}</span>
                <span className={cn("mt-1.5 block text-[12px]", MUTED)}>
                  {row.email}
                </span>
              </span>
            </span>
            <span className={MUTED}>Web</span>
            <span>{row.event}</span>
            <span>{row.ip}</span>
          </div>
        ))}
      </div>
    </MockCanvas>
  );
}
