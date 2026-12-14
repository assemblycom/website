import { IconBrandMark, IconPlus } from "@/components/home/mock-icons";
import { IconArrowUp } from "@/components/home/build-step-visual";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { cn } from "@/lib/utils";

// 4:5, the shape of a month's featured launch card.
const CANVAS_W = 640;
const CANVAS_H = 800;

const MUTED = "text-[color:var(--mock-nav-rest)]";

// The three jobs the July launch named, as things a person would type.
const PROMPT = "Brief me on Aspen Ridge before my 2 PM call";
const SUGGESTIONS = [
  "Which clients brought up pricing this month?",
  "Message every client on the Premium tier",
];

/**
 * The Assembly MCP picture: a prompt in an AI assistant with Assembly added
 * as a connector, and two more of the things it can now be asked.
 */
export function AssemblyMcpMock() {
  return (
    <MockCanvas width={CANVAS_W} height={CANVAS_H}>
      <div className="absolute left-1/2 top-1/2 w-[480px] -translate-x-1/2 -translate-y-1/2 text-[color:var(--mock-ink)]">
        <div className="rounded-[18px] bg-[var(--mock-raise)] px-5 pb-4 pt-5">
          <p className="min-h-[56px] text-[17px] leading-[1.45]">{PROMPT}</p>
          <div className="mt-4 flex items-center gap-3">
            <IconPlus className="size-[18px]" />
            <span className="flex items-center gap-2 rounded-full bg-[var(--mock-well)] py-1.5 pl-1.5 pr-3 text-[13px] leading-none">
              <span className="flex size-[20px] items-center justify-center rounded-full bg-[var(--mock-ink)] text-[color:var(--mock-window)]">
                <IconBrandMark className="size-[9px]" />
              </span>
              Assembly
            </span>
            <span className="ml-auto flex size-[30px] items-center justify-center rounded-[9px] bg-[var(--mock-ink)] text-[color:var(--mock-window)]">
              <IconArrowUp className="size-[13px]" />
            </span>
          </div>
        </div>
        <div className="mt-3 flex flex-col items-start gap-2">
          {SUGGESTIONS.map((s) => (
            <span
              key={s}
              className={cn(
                "rounded-full bg-[var(--mock-window)] px-4 py-2.5 text-[14px] leading-none",
                MUTED,
              )}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </MockCanvas>
  );
}
