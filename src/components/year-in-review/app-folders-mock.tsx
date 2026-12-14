import { IconEllipsis, IconFolder } from "@/components/home/mock-icons";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { cn } from "@/lib/utils";

// 4:5, the shape of a month's launch card, drawn small so its type reads at
// the card's own size.
const CANVAS_W = 320;
const CANVAS_H = 400;

const MUTED = "text-[color:var(--mock-nav-rest)]";

const APPS = [
  { name: "Support Requests", draft: true, access: "Visible to all clients" },
  { name: "QuickBooks Integration", access: "Internal-only" },
];

function More() {
  return <IconEllipsis className="size-[14px] shrink-0" />;
}

/**
 * The App folders picture: a folder in the apps list with two apps filed
 * under it. Who can see each app sits under its name, since the card is too
 * narrow to set it at the row's end the way the product does.
 */
export function AppFoldersMock() {
  return (
    <MockCanvas width={CANVAS_W} height={CANVAS_H}>
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 rounded-[18px] bg-[var(--mock-window)] p-2.5 text-[14px] leading-none text-[color:var(--mock-ink)]">
        <div className="flex items-center gap-3 rounded-[8px] bg-[var(--mock-well)] px-2.5 py-2.5">
          <span className="flex size-[30px] items-center justify-center rounded-[8px] bg-[var(--mock-raise)]">
            <IconFolder className="size-[16px]" />
          </span>
          <span className="flex-1">Folder</span>
          <More />
        </div>
        {/* The tree line ties each app to its folder, ending in a hook at the
            last one. */}
        <div className="relative ml-[25px] pl-[30px]">
          <span className="absolute bottom-[27px] left-0 top-0 w-[10px] rounded-bl-[4px] border-b border-l border-[var(--mock-line)]" />
          {APPS.map((app) => (
            <div key={app.name} className="flex items-center gap-2 py-3 pr-2.5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate">{app.name}</span>
                  {app.draft ? (
                    <span className="shrink-0 rounded-[5px] bg-[var(--mock-well-2)] px-1.5 py-1 text-[12px]">
                      Draft
                    </span>
                  ) : null}
                </div>
                <p className={cn("mt-1.5 text-[12px]", MUTED)}>{app.access}</p>
              </div>
              <More />
            </div>
          ))}
        </div>
      </div>
    </MockCanvas>
  );
}
