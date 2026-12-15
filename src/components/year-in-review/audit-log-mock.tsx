import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { cn } from "@/lib/utils";

// 5:4, the shape of a month's figure in the article column.
const CANVAS_W = 640;
const CANVAS_H = 512;

const MUTED = "text-[color:var(--mock-nav-rest)]";

// Initials avatars in the product's own fallback tones (the design system's
// Avatar palette), one per person so the same actor keeps the same color.
// In dark the pale fills glare, so the same hues become a deep tinted fill
// with brighter initials.
const AVATAR_TONES: Record<string, React.CSSProperties> = {
  // teal
  PN: tone("#eaf5f4", "#2b9188", "#1d3f3c", "#6fd1c6"),
  // violet
  ML: tone("#f0eaff", "#7f69b5", "#332a4d", "#b8a6f0"),
  // amber
  DW: tone("#f7f1e4", "#a4751f", "#40331a", "#e0b25c"),
};

function tone(bg: string, fg: string, darkBg: string, darkFg: string) {
  return {
    "--av-bg": bg,
    "--av-fg": fg,
    "--av-bg-dark": darkBg,
    "--av-fg-dark": darkFg,
  } as React.CSSProperties;
}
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

// The product's own filter glyphs for these two chips, filled with the text
// colour so they follow light and dark.
function IconCircleUser({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path d="M15.8789 15.6094C15.1328 13.7852 13.3398 12.5 11.25 12.5H8.75C6.66016 12.5 4.86719 13.7852 4.12109 15.6094C2.73047 14.1523 1.875 12.1758 1.875 10C1.875 5.51172 5.51172 1.875 10 1.875C14.4883 1.875 18.125 5.51172 18.125 10C18.125 12.1758 17.2695 14.1484 15.8789 15.6094ZM14.3125 16.8867C13.0625 17.6719 11.5859 18.125 10 18.125C8.41406 18.125 6.9375 17.6719 5.68359 16.8867C5.96875 15.4531 7.23438 14.375 8.75 14.375H11.25C12.7656 14.375 14.0312 15.4531 14.3164 16.8867H14.3125ZM10 20C12.6522 20 15.1957 18.9464 17.0711 17.0711C18.9464 15.1957 20 12.6522 20 10C20 7.34784 18.9464 4.8043 17.0711 2.92893C15.1957 1.05357 12.6522 0 10 0C7.34784 0 4.8043 1.05357 2.92893 2.92893C1.05357 4.8043 0 7.34784 0 10C0 12.6522 1.05357 15.1957 2.92893 17.0711C4.8043 18.9464 7.34784 20 10 20ZM10 9.375C9.5856 9.375 9.18817 9.21038 8.89515 8.91735C8.60212 8.62433 8.4375 8.2269 8.4375 7.8125C8.4375 7.3981 8.60212 7.00067 8.89515 6.70765C9.18817 6.41462 9.5856 6.25 10 6.25C10.4144 6.25 10.8118 6.41462 11.1049 6.70765C11.3979 7.00067 11.5625 7.3981 11.5625 7.8125C11.5625 8.2269 11.3979 8.62433 11.1049 8.91735C10.8118 9.21038 10.4144 9.375 10 9.375ZM6.5625 7.8125C6.5625 8.72418 6.92466 9.59852 7.56932 10.2432C8.21398 10.8878 9.08832 11.25 10 11.25C10.9117 11.25 11.786 10.8878 12.4307 10.2432C13.0753 9.59852 13.4375 8.72418 13.4375 7.8125C13.4375 6.90082 13.0753 6.02648 12.4307 5.38182C11.786 4.73716 10.9117 4.375 10 4.375C9.08832 4.375 8.21398 4.73716 7.56932 5.38182C6.92466 6.02648 6.5625 6.90082 6.5625 7.8125Z" />
    </svg>
  );
}

function IconBoltLightning({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 15 20" fill="currentColor" className={className}>
      <path d="M3.01598 1.875L2.01598 9.375H8.13316C8.42223 9.375 8.69567 9.50781 8.87145 9.73438C9.04723 9.96094 9.11363 10.2578 9.04332 10.5391L8.14488 14.125L12.6175 7.49609H6.88316C6.57457 7.49609 6.28551 7.34375 6.10973 7.08984C5.93395 6.83594 5.89879 6.50781 6.00816 6.22266L7.69957 1.875H3.01598ZM1.19566 1.35547C1.29723 0.578125 1.96129 0 2.74254 0H8.1566C9.25426 0 10.0121 1.10547 9.61363 2.12891L8.25426 5.625H13.2074C14.4613 5.625 15.2035 7.02344 14.5043 8.0625L6.72301 19.5859C6.4691 19.9648 5.98082 20.1016 5.56285 19.918C5.14488 19.7344 4.92613 19.2773 5.03551 18.8359L6.93004 11.25H1.6566C0.715196 11.25 -0.0113665 10.418 0.113634 9.48047L1.19566 1.35547Z" />
    </svg>
  );
}

function Filter({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <span className="flex items-center gap-1.5 rounded-[8px] bg-[var(--mock-well-2)] px-2.5 py-2 text-[13px] leading-none">
      <Icon className={cn("size-[13px]", MUTED)} />
      {children}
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
        <div className="mt-6 flex gap-2">
          <Filter icon={IconCircleUser}>User</Filter>
          <Filter icon={IconBoltLightning}>Event</Filter>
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
              <span
                className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[var(--av-bg)] text-[11px] text-[color:var(--av-fg)] dark-ui:bg-[var(--av-bg-dark)] dark-ui:text-[color:var(--av-fg-dark)]"
                style={AVATAR_TONES[row.initials]}
              >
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
