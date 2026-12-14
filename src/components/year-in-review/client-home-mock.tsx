import {
  IconChecks,
  IconChevronDown,
  IconClipboard,
  IconPenFilled,
} from "@/components/home/mock-icons";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { cn } from "@/lib/utils";

// 4:5, the shape of a month's featured launch card.
const CANVAS_W = 640;
const CANVAS_H = 800;

const BANNER = "/year-in-review/client-home-banner.webp";

const MUTED = "text-[color:var(--mock-nav-rest)]";

const ACTIONS = [
  { icon: IconClipboard, verb: "Submit", noun: "forms" },
  { icon: IconPenFilled, verb: "Sign", noun: "contracts" },
  { icon: IconChecks, verb: "Complete", noun: "tasks" },
];

/** A dynamic field as the editor draws it: its tag in a quiet chip. */
function Field({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-[6px] bg-[var(--mock-raise)] px-1.5 py-0.5 text-[color:var(--mock-nav-rest)]">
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
        <div className="flex items-center gap-1.5 px-6 pt-5 text-[15px] leading-none">
          Client Home
          <IconChevronDown className={cn("size-[11px]", MUTED)} />
        </div>
        <div className="mx-6 mt-4 flex w-fit rounded-[10px] bg-[var(--mock-well-2)] p-1 text-[13px] leading-none">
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
          <div
            className="mt-6 h-[150px] rounded-[10px] bg-[var(--mock-well-3)] bg-cover bg-center"
            style={{ backgroundImage: `url(${BANNER})` }}
          />
          <div className="mt-5 rounded-[12px] bg-[var(--mock-raise)] p-4">
            <p className="text-[14px] leading-none">Your actions</p>
            <div className="mt-4 flex flex-col gap-2">
              {ACTIONS.map(({ icon: Icon, verb, noun }) => (
                <div
                  key={noun}
                  className="flex items-center gap-2.5 rounded-[8px] bg-[var(--mock-well)] px-3.5 py-3 text-[14px] leading-none"
                >
                  <Icon className={cn("size-[16px]", MUTED)} />
                  {verb} <Field>{"{{N}}"}</Field> {noun}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MockCanvas>
  );
}
