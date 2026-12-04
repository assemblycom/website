"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  MOCK_PRIMARY_STACKED,
  MOCK_SECONDARY_STACKED,
} from "@/components/ui/mock-type";

// ─────────────────────────────────────────────────────────────────────────
// DEMO PHONE — the looping mini demos shown when a phrase in the waitlist
// subhead is hovered, focused or tapped. RECREATED BY HAND in the style of the
// Assistant prototype, not recorded from it; the names, amounts and invoice are
// made up. Built on the site's PhoneShell and mock tokens so it reads like the
// phones elsewhere on the site.
//
// Each scene is a list of blocks with the step they appear at (and optionally
// the step they leave at). A timer walks the steps; reduced-motion shows the
// final state with no motion.
// ─────────────────────────────────────────────────────────────────────────

type Block = {
  at: number;
  until?: number;
  render: (step: number) => ReactNode;
};
type Scene = { times: number[]; end: number; blocks: Block[] };

// The Assistant's own dark palette, matched to the product.
const INK = "text-[#f2f2f4]";
const MUTED = "text-[#9b9ca3]";
const BOT_BG = "bg-[#2a2a2e]";
const LINE = "border-white/[0.08]";
const RAISED = "bg-[#232327]";
/** Pills on a card: a step above the card so they read, the document tile's fill. */
const CARD_PILL = "bg-[#35353b]";

// A step under the site's mock body size: at this phone's scale the body
// size read as large type.
const CHAT_TEXT = "text-[11.5px] leading-[1.4]";
const BUBBLE = `rounded-[16px] px-3 py-[7px] ${CHAT_TEXT}`;
// Your own messages in navy, the assistant's in grey.
const User = ({ children }: { children: ReactNode }) => (
  <div className={`${BUBBLE} max-w-[82%] self-end bg-[#1d2a3a] text-[#c9d7ea]`}>
    {children}
  </div>
);
const Bot = ({ children }: { children: ReactNode }) => (
  <div className={`${BUBBLE} max-w-[86%] self-start ${BOT_BG} ${INK}`}>
    {children}
  </div>
);
const Typing = () => (
  <div className={`flex gap-1 self-start rounded-[18px] ${BOT_BG} px-3 py-3`}>
    {[0, 200, 400].map((d) => (
      <i
        key={d}
        className="waitlist-dot size-[5px] rounded-full bg-foreground/40"
        style={{ animationDelay: `${d}ms` }}
      />
    ))}
  </div>
);
/** The Assembly icon set's edit and copy glyphs. */
const PEN_PATH =
  "M1.42224 13.8203C1.5824 13.25 1.88318 12.7305 2.30505 12.3086L13.7894 0.824219C14.3129 0.296875 15.0316 0 15.7816 0C16.5316 0 17.2504 0.296875 17.7777 0.828125L19.1722 2.22266C19.7035 2.75 20.0004 3.46875 20.0004 4.21875C20.0004 4.96875 19.7035 5.6875 19.1722 6.21484L7.68787 17.6992C7.2699 18.1172 6.74646 18.4219 6.17615 18.582L1.18787 19.9648C0.863648 20.0547 0.512086 19.9648 0.273805 19.7227C0.0355235 19.4805 -0.0582265 19.1328 0.0316172 18.8086L1.42224 13.8203ZM15.1097 2.15234L13.0433 4.21875L15.7816 6.95703L17.848 4.89062C18.0277 4.71094 18.1254 4.47266 18.1254 4.21875C18.1254 3.96484 18.0238 3.72656 17.848 3.54687L16.4535 2.15234C16.2738 1.97656 16.0316 1.875 15.7816 1.875C15.5316 1.875 15.2894 1.97656 15.1097 2.15234ZM11.7191 5.54297L3.62927 13.6367C3.43787 13.8281 3.30115 14.0625 3.22693 14.3242L2.28552 17.7187L5.68005 16.7773C5.93787 16.707 6.17615 16.5664 6.36755 16.375L14.4574 8.28125L11.7191 5.54297Z";
const CLONE_PATH =
  "M11.25 18.125H2.5C2.15625 18.125 1.875 17.8438 1.875 17.5V8.75C1.875 8.40625 2.15625 8.125 2.5 8.125H4.375V6.25H2.5C1.12109 6.25 0 7.37109 0 8.75V17.5C0 18.8789 1.12109 20 2.5 20H11.25C12.6289 20 13.75 18.8789 13.75 17.5V15.625H11.875V17.5C11.875 17.8438 11.5938 18.125 11.25 18.125ZM8.75 11.875C8.40625 11.875 8.125 11.5938 8.125 11.25V2.5C8.125 2.15625 8.40625 1.875 8.75 1.875H17.5C17.8438 1.875 18.125 2.15625 18.125 2.5V11.25C18.125 11.5938 17.8438 11.875 17.5 11.875H8.75ZM6.25 11.25C6.25 12.6289 7.37109 13.75 8.75 13.75H17.5C18.8789 13.75 20 12.6289 20 11.25V2.5C20 1.12109 18.8789 0 17.5 0H8.75C7.37109 0 6.25 1.12109 6.25 2.5V11.25Z";
const TOOL_ICON = {
  width: 10,
  height: 10,
  viewBox: "0 0 20 20",
  fill: "currentColor",
  "aria-hidden": true,
};
const CardTools = () => (
  <span className={`flex items-center gap-3.5 ${MUTED}`}>
    <svg {...TOOL_ICON}>
      <path d={PEN_PATH} />
    </svg>
    <svg {...TOOL_ICON}>
      <path d={CLONE_PATH} />
    </svg>
  </span>
);
const Card = ({
  title,
  tools,
  children,
}: {
  title?: string;
  /** Edit and copy, for a card holding something you can change. */
  tools?: boolean;
  children: ReactNode;
}) => (
  <div className={`rounded-[18px] border ${LINE} ${RAISED} p-2 pb-3`}>
    {title && (
      <div
        className={`flex items-center justify-between px-1.5 pb-2 pt-1 ${MOCK_PRIMARY_STACKED} ${INK}`}
      >
        {title}
        {tools && <CardTools />}
      </div>
    )}
    {children}
  </div>
);
const Inner = ({ children }: { children: ReactNode }) => (
  <div
    className={`rounded-xl bg-[#2a2a2f] px-2.5 py-1 ${INK} ${MOCK_PRIMARY_STACKED}`}
  >
    {children}
  </div>
);
// Every status, done or waiting, is the same quiet pill, like the draft's.
const Chip = ({ children }: { children: ReactNode }) => (
  <span
    className={`waitlist-pop inline-flex items-center rounded-full ${CARD_PILL} px-3 py-1.5 ${INK} ${MOCK_PRIMARY_STACKED}`}
  >
    {children}
  </span>
);

const TYPING: Block = { at: 2, until: 3, render: () => <Typing /> };

// (a) follows up: the prototype's flow. Shows an approval step (unconfirmed
// with product as the default, see the PR).
const FOLLOW_UP: Scene = {
  times: [400, 1300, 2900, 4300, 7200, 7700],
  end: 11200,
  blocks: [
    { at: 1, render: () => <User>Follow up on unpaid invoices</User> },
    TYPING,
    {
      at: 3,
      render: () => (
        <Bot>
          One invoice needs you. Acme Corp is 6 days late on invoice #1042. They
          usually pay within a day of a nudge, so I drafted one.
        </Bot>
      ),
    },
    {
      at: 4,
      render: (step) => (
        <Card title="Message draft" tools>
          <Inner>
            <div className={`border-b ${LINE} py-1.5 ${MUTED}`}>
              To: Dana Reyes
            </div>
            <div className={`border-b ${LINE} py-1.5 ${MUTED}`}>
              Subject: Invoice #1042 is past due
            </div>
            <div className="space-y-1.5 pb-1.5 pt-2.5">
              <p>Hi Dana,</p>
              <p>
                A quick nudge that invoice #1042 for $2,150 was due on the 12th.
              </p>
            </div>
          </Inner>
          <div className="mt-2.5 flex min-h-7 items-center px-1.5 gap-1.5">
            {/* A light press, then the button simply is its sent state, the
                way a real tap lands, and Skip goes. */}
            <span
              className={`rounded-full px-3 py-1.5 ${MOCK_PRIMARY_STACKED} ${
                step >= 6 ? `${CARD_PILL} ${INK}` : "bg-[#f2f2f4] text-[#111]"
              } ${step === 5 ? "waitlist-press" : ""}`}
            >
              {step >= 6 ? "Sent to Dana Reyes" : <>Approve &amp; send</>}
            </span>
            {step < 6 && (
              <span
                className={`rounded-full ${CARD_PILL} px-3 py-1.5 ${INK} ${MOCK_PRIMARY_STACKED}`}
              >
                Skip
              </span>
            )}
          </div>
        </Card>
      ),
    },
  ],
};

// (b) collects payments. No approval step shown.
const PAYMENTS: Scene = {
  times: [400, 1300, 2900, 4300, 7000, 8200],
  end: 11200,
  blocks: [
    { at: 1, render: () => <User>Collect payment on invoice #1042</User> },
    TYPING,
    {
      at: 3,
      render: () => <Bot>Here&rsquo;s the payment link for invoice #1042.</Bot>,
    },
    {
      at: 4,
      render: (step) => (
        <Card title="Invoice #1042">
          <Inner>
            <div className="pt-1.5 text-[17px] leading-tight tracking-[-0.01em]">
              $2,150.00
            </div>
            <div className={`mt-0.5 pb-1.5 ${MUTED} ${MOCK_SECONDARY_STACKED}`}>
              Acme Corp, due the 12th
            </div>
          </Inner>
          <div className="mt-2.5 flex min-h-7 items-center px-1.5">
            {step < 5 ? <Chip>Awaiting payment</Chip> : <Chip>Paid</Chip>}
          </div>
        </Card>
      ),
    },
    { at: 6, render: () => <Bot>Payment received from Acme Corp.</Bot> },
  ],
};

// (c) sends contracts to sign. No approval step shown.
const CONTRACTS: Scene = {
  times: [400, 1300, 2900, 4300, 7000, 8200],
  end: 11200,
  blocks: [
    { at: 1, render: () => <User>Send Acme Corp a contract to sign</User> },
    TYPING,
    {
      at: 3,
      render: () => (
        <Bot>Here&rsquo;s the contract, ready for Acme Corp to sign.</Bot>
      ),
    },
    {
      at: 4,
      render: (step) => (
        <Card>
          <Inner>
            <div className="flex items-center gap-2.5 py-1.5">
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-[10px] ${CARD_PILL} ${MUTED}`}
              >
                <svg
                  width="12"
                  height="16"
                  viewBox="0 0 15 20"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M6.875 1.875H2.5C2.15625 1.875 1.875 2.15625 1.875 2.5V17.5C1.875 17.8438 2.15625 18.125 2.5 18.125H12.5C12.8438 18.125 13.125 17.8438 13.125 17.5V8.125H9.6875C8.13281 8.125 6.875 6.86719 6.875 5.3125V1.875ZM12.3477 6.25L8.75 2.65234V5.3125C8.75 5.83203 9.16797 6.25 9.6875 6.25H12.3477ZM0 2.5C0 1.12109 1.12109 0 2.5 0H7.71484C8.37891 0 9.01562 0.261719 9.48438 0.730469L14.2695 5.51953C14.7383 5.98828 15 6.625 15 7.28906V17.5C15 18.8789 13.8789 20 12.5 20H2.5C1.12109 20 0 18.8789 0 17.5V2.5Z" />
                </svg>
              </span>
              <div>
                <div>Services agreement</div>
                <div className={`${MUTED} ${MOCK_SECONDARY_STACKED}`}>
                  Acme Corp, 2 pages
                </div>
              </div>
            </div>
          </Inner>
          <div className="mt-2.5 flex min-h-7 items-center px-1.5">
            {step < 5 ? <Chip>Awaiting signature</Chip> : <Chip>Signed</Chip>}
          </div>
        </Card>
      ),
    },
    { at: 6, render: () => <Bot>Signed by Dana Reyes.</Bot> },
  ],
};

export const DEMO_SCENES: Scene[] = [FOLLOW_UP, PAYMENTS, CONTRACTS];

function useStep(scene: Scene, onDone?: () => void) {
  const [step, setStep] = useState(0);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    const ids: number[] = [];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Final frame, no motion.
      ids.push(window.setTimeout(() => setStep(scene.times.length), 0));
    } else {
      const run = () => {
        setStep(0);
        scene.times.forEach((t, i) =>
          ids.push(window.setTimeout(() => setStep(i + 1), t)),
        );
        // Hand over to the next scene when the caller rotates them, else loop.
        ids.push(
          window.setTimeout(
            () => (done.current ? done.current() : run()),
            scene.end,
          ),
        );
      };
      run();
    }
    return () => ids.forEach(window.clearTimeout);
  }, [scene]);
  return step;
}

// An iPhone 14 Pro drawn to scale (432 x 881). The artwork paints the whole
// face black and leaves the screen to the page, so the screen sits on top at
// the device's own 390 x 844, inside a 15-unit bezel with corners concentric
// to the body's. The status bar artwork (390 x 60) carries the island.
const FRAME_SRC = "/images/waitlist/device-frame.svg";
const SCREEN_INSET =
  "left-[4.861%] right-[4.861%] top-[2.043%] bottom-[2.157%]";
const SCREEN_RADIUS = "rounded-[12.56%/5.81%]";
const STATUS_BAR_SRC = "/images/waitlist/status-bar.svg";
/** The clock before the page knows the visitor's time: the classic 9:41. */
const PLACEHOLDER_TIME = "9:41";
const PLACEHOLDER_STAMP = "9:12 AM";
/** The thread's first message is this long before the clock. */
const THREAD_AGE_MS = 29 * 60 * 1000;
const MINUTE_MS = 60 * 1000;

/**
 * The visitor's own time, so the phone reads as now. Server and first paint
 * use the placeholder, which keeps hydration identical.
 */
function usePhoneClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    let timer = 0;
    const tick = () => {
      const d = new Date();
      setNow(d);
      timer = window.setTimeout(tick, MINUTE_MS - (d.getTime() % MINUTE_MS));
    };
    tick();
    return () => clearTimeout(timer);
  }, []);
  if (!now) return { time: PLACEHOLDER_TIME, stamp: PLACEHOLDER_STAMP };
  // The thread started earlier today; never before midnight, or "Today" lies.
  const midnight = new Date(now).setHours(0, 0, 0, 0);
  const started = new Date(Math.max(now.getTime() - THREAD_AGE_MS, midnight));
  const clock = (d: Date) =>
    d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return { time: clock(now).replace(/\s?[AP]M$/, ""), stamp: clock(started) };
}

/**
 * The demo drawn into a real device: the frame, then the screen on top of it,
 * opening on the status bar.
 */
function DeviceFrame({
  time,
  children,
}: {
  time: string;
  children: ReactNode;
}) {
  return (
    <div className="relative aspect-[432/881]">
      {/* The shadow on its own layer, so no filter re-rasterises the frame. */}
      <div
        aria-hidden
        className="absolute inset-[2%] rounded-[15%/7.3%] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.7)]"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector artwork */}
      <img
        src={FRAME_SRC}
        alt=""
        aria-hidden
        draggable={false}
        className="pointer-events-none absolute inset-0 size-full select-none"
      />
      <div
        className={`absolute ${SCREEN_INSET} ${SCREEN_RADIUS} isolate flex flex-col overflow-hidden bg-[#121214] ${INK}`}
      >
        <div className="relative shrink-0 [container-type:inline-size]">
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector artwork */}
          <img
            src={STATUS_BAR_SRC}
            alt=""
            aria-hidden
            draggable={false}
            className="pointer-events-none block w-full select-none"
          />
          {/* Where the artwork's own clock sat, sized to the 390-wide bar. */}
          <span
            aria-hidden
            className="absolute left-[13.7%] top-[7.9cqw] -translate-x-1/2 -translate-y-1/2 text-[4.4cqw] font-medium leading-none tabular-nums text-white"
          >
            {time}
          </span>
        </div>
        {children}
        <span
          aria-hidden
          className="mx-auto mb-[6px] mt-1 h-[4px] w-[96px] shrink-0 rounded-full bg-white/80"
        />
      </div>
    </div>
  );
}

// The Assistant's own icons, filled in the current colour.
const BARS_PATH =
  "M0 3.4375C0 2.91797 0.417969 2.5 0.9375 2.5H16.5625C17.082 2.5 17.5 2.91797 17.5 3.4375C17.5 3.95703 17.082 4.375 16.5625 4.375H0.9375C0.417969 4.375 0 3.95703 0 3.4375ZM0 10C0 9.48047 0.417969 9.0625 0.9375 9.0625H16.5625C17.082 9.0625 17.5 9.48047 17.5 10C17.5 10.5195 17.082 10.9375 16.5625 10.9375H0.9375C0.417969 10.9375 0 10.5195 0 10ZM17.5 16.5625C17.5 17.082 17.082 17.5 16.5625 17.5H0.9375C0.417969 17.5 0 17.082 0 16.5625C0 16.043 0.417969 15.625 0.9375 15.625H16.5625C17.082 15.625 17.5 16.043 17.5 16.5625Z";
const ELLIPSIS_PATH =
  "M17.5 10C17.5 10.2462 17.4515 10.49 17.3573 10.7175C17.263 10.945 17.1249 11.1517 16.9508 11.3258C16.7767 11.4999 16.57 11.638 16.3425 11.7323C16.115 11.8265 15.8712 11.875 15.625 11.875C15.3788 11.875 15.135 11.8265 14.9075 11.7323C14.68 11.638 14.4733 11.4999 14.2992 11.3258C14.1251 11.1517 13.987 10.945 13.8927 10.7175C13.7985 10.49 13.75 10.2462 13.75 10C13.75 9.75377 13.7985 9.50995 13.8927 9.28247C13.987 9.05498 14.1251 8.84828 14.2992 8.67417C14.4733 8.50006 14.68 8.36195 14.9075 8.26773C15.135 8.1735 15.3788 8.125 15.625 8.125C15.8712 8.125 16.115 8.1735 16.3425 8.26773C16.57 8.36195 16.7767 8.50006 16.9508 8.67417C17.1249 8.84828 17.263 9.05498 17.3573 9.28247C17.4515 9.50995 17.5 9.75377 17.5 10ZM10.625 10C10.625 10.2462 10.5765 10.49 10.4823 10.7175C10.388 10.945 10.2499 11.1517 10.0758 11.3258C9.90172 11.4999 9.69502 11.638 9.46753 11.7323C9.24005 11.8265 8.99623 11.875 8.75 11.875C8.50377 11.875 8.25995 11.8265 8.03247 11.7323C7.80498 11.638 7.59828 11.4999 7.42417 11.3258C7.25006 11.1517 7.11195 10.945 7.01773 10.7175C6.9235 10.49 6.875 10.2462 6.875 10C6.875 9.75377 6.9235 9.50995 7.01773 9.28247C7.11195 9.05498 7.25006 8.84828 7.42417 8.67417C7.59828 8.50006 7.80498 8.36195 8.03247 8.26773C8.25995 8.1735 8.50377 8.125 8.75 8.125C8.99623 8.125 9.24005 8.1735 9.46753 8.26773C9.69502 8.36195 9.90172 8.50006 10.0758 8.67417C10.2499 8.84828 10.388 9.05498 10.4823 9.28247C10.5765 9.50995 10.625 9.75377 10.625 10ZM1.875 11.875C1.37772 11.875 0.900805 11.6775 0.549175 11.3258C0.197544 10.9742 0 10.4973 0 10C0 9.50272 0.197544 9.02581 0.549175 8.67417C0.900805 8.32254 1.37772 8.125 1.875 8.125C2.37228 8.125 2.84919 8.32254 3.20083 8.67417C3.55246 9.02581 3.75 9.50272 3.75 10C3.75 10.4973 3.55246 10.9742 3.20083 11.3258C2.84919 11.6775 2.37228 11.875 1.875 11.875Z";
const PLUS_PATH =
  "M9.6875 2.1875C9.6875 1.66797 9.26953 1.25 8.75 1.25C8.23047 1.25 7.8125 1.66797 7.8125 2.1875V9.0625H0.9375C0.417969 9.0625 0 9.48047 0 10C0 10.5195 0.417969 10.9375 0.9375 10.9375H7.8125V17.8125C7.8125 18.332 8.23047 18.75 8.75 18.75C9.26953 18.75 9.6875 18.332 9.6875 17.8125V10.9375H16.5625C17.082 10.9375 17.5 10.5195 17.5 10C17.5 9.48047 17.082 9.0625 16.5625 9.0625H9.6875V2.1875Z";
const MIC_PATH =
  "M7.5 1.875C8.53516 1.875 9.375 2.71484 9.375 3.75V8.75C9.375 9.78516 8.53516 10.625 7.5 10.625C6.46484 10.625 5.625 9.78516 5.625 8.75V3.75C5.625 2.71484 6.46484 1.875 7.5 1.875ZM3.75 3.75V8.75C3.75 10.8203 5.42969 12.5 7.5 12.5C9.57031 12.5 11.25 10.8203 11.25 8.75V3.75C11.25 1.67969 9.57031 0 7.5 0C5.42969 0 3.75 1.67969 3.75 3.75ZM1.875 7.1875C1.875 6.66797 1.45703 6.25 0.9375 6.25C0.417969 6.25 0 6.66797 0 7.1875V8.75C0 12.5742 2.86328 15.7305 6.5625 16.1914V18.125H4.6875C4.16797 18.125 3.75 18.543 3.75 19.0625C3.75 19.582 4.16797 20 4.6875 20H10.3125C10.832 20 11.25 19.582 11.25 19.0625C11.25 18.543 10.832 18.125 10.3125 18.125H8.4375V16.1914C12.1367 15.7305 15 12.5742 15 8.75V7.1875C15 6.66797 14.582 6.25 14.0625 6.25C13.543 6.25 13.125 6.66797 13.125 7.1875V8.75C13.125 11.8555 10.6055 14.375 7.5 14.375C4.39453 14.375 1.875 11.8555 1.875 8.75V7.1875Z";

const Icon = ({
  d,
  viewBox = "0 0 17.5 20",
  className,
}: {
  d: string;
  viewBox?: string;
  className?: string;
}) => (
  <svg
    viewBox={viewBox}
    fill="currentColor"
    aria-hidden
    className={`h-[13px] w-auto ${className ?? ""}`}
  >
    <path d={d} />
  </svg>
);

// The assistant's avatar, drawn the way the Assistant draws it while it works:
// a 9 x 9 dot grid with rings rippling out from the centre, so the demo
// reads as an assistant at work. Held still under reduced motion.
const ORB_N = 9;
const ORB_STILL_T = 1.3;
const TAU = Math.PI * 2;
const falloff = (v: number, w: number) => Math.exp(-(v * v) / (w * w));
// Rings leave the centre one after another and fade as they spread out.
const ripple = (r: number, t: number) => {
  let v = 0;
  for (let k = 0; k < 2; k++) {
    const p = (t * 0.55 + k / 2) % 1;
    v = Math.max(v, falloff(r - p * 1.25, 0.15) * (1 - p));
  }
  return v;
};

function OrbGrid() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const draw = (now: number) => {
      const size = c.clientWidth;
      if (!size) return;
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      const w = Math.round(size * dpr);
      if (c.width !== w) {
        c.width = w;
        c.height = w;
      }
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const cell = w / ORB_N;
      const mid = (ORB_N - 1) / 2;
      const t = still ? ORB_STILL_T : now / 1000;
      ctx.clearRect(0, 0, w, w);
      ctx.fillStyle = "#fff";
      for (let row = 0; row < ORB_N; row++) {
        for (let col = 0; col < ORB_N; col++) {
          const x = (col - mid) / mid;
          const y = (row - mid) / mid;
          const r = Math.hypot(x, y);
          if (r > 1.05) continue;
          const v = ripple(r * 0.86, t);
          ctx.globalAlpha = 0.24 + 0.76 * v;
          ctx.beginPath();
          ctx.arc(
            (col + 0.5) * cell,
            (row + 0.5) * cell,
            cell * (0.2 + 0.1 * v),
            0,
            TAU,
          );
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };
    if (still) {
      draw(0);
      return;
    }
    const tick = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="absolute inset-[11%] size-[78%]"
    />
  );
}

const Orb = () => (
  <span className="relative size-[22px] shrink-0 rounded-full bg-[#2e2e33]">
    <OrbGrid />
  </span>
);

// How the phone moves between scenes, after the Assistant's own get-started
// screen: the old chat blurs away while a dot ripple fills the space, and the
// next scene starts as the ripple fades.
const SCENE_OUT_MS = 500;
const RIPPLE_HOLD_MS = 1400;
const RIPPLE_OUT_MS = 450;

type Layer = { id: number; scene: number; out: boolean };

function useSceneSwap(sceneIndex: number) {
  const [layers, setLayers] = useState<Layer[]>([]);
  const [ripple, setRipple] = useState<"in" | "out" | null>("in");
  const nextId = useRef(0);
  useEffect(() => {
    const arrive = () =>
      setLayers((ls) =>
        ls
          .filter((l) => !l.out)
          .concat({
            id: nextId.current++,
            scene: sceneIndex,
            out: false,
          }),
      );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => {
        setLayers([]);
        arrive();
        setRipple(null);
      }, 0);
      return () => window.clearTimeout(id);
    }
    const ids = [
      window.setTimeout(
        () => setLayers((ls) => ls.filter((l) => !l.out)),
        SCENE_OUT_MS,
      ),
      window.setTimeout(() => {
        arrive();
        setRipple("out");
      }, RIPPLE_HOLD_MS),
      window.setTimeout(() => setRipple(null), RIPPLE_HOLD_MS + RIPPLE_OUT_MS),
      window.setTimeout(() => {
        setLayers((ls) => ls.map((l) => ({ ...l, out: true })));
        setRipple("in");
      }, 0),
    ];
    return () => ids.forEach(window.clearTimeout);
  }, [sceneIndex]);
  return { layers, ripple };
}

// The ripple itself: a quiet field of dots with rings of brighter dots
// spreading out from the centre.
const RIPPLE_GAP = 9;
const RIPPLE_SPEED = 0.08;
const RIPPLE_WAVE = 40;
/** Brightness steps the dots are drawn in. */
const RIPPLE_LEVELS = 8;

function Ripple() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const t0 = performance.now();
    let raf = 0;
    const draw = (now: number) => {
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (c.width !== Math.round(w * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const front = (now - t0) * RIPPLE_SPEED;
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.hypot(cx, cy) * 1.1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#9b9ca3";
      // Dots are grouped by brightness and each group is filled in one call,
      // so a frame is a handful of fills rather than one per dot, which keeps
      // the ripple from stuttering on a phone.
      const levels = Array.from({ length: RIPPLE_LEVELS }, () => new Path2D());
      const ox = (w % RIPPLE_GAP) / 2 + RIPPLE_GAP / 2;
      const oy = (h % RIPPLE_GAP) / 2 + RIPPLE_GAP / 2;
      for (let y = oy; y < h; y += RIPPLE_GAP) {
        for (let x = ox; x < w; x += RIPPLE_GAP) {
          const d = Math.hypot(x - cx, y - cy);
          const behind = front - d;
          const env =
            behind > 0
              ? Math.min(1, behind / RIPPLE_WAVE) * Math.max(0, 1 - d / maxR)
              : 0;
          const ring = Math.pow(
            0.5 + 0.5 * Math.cos((behind / RIPPLE_WAVE) * Math.PI * 2),
            2,
          );
          const level = Math.round(env * ring * (RIPPLE_LEVELS - 1));
          const r = 0.8 + (0.6 * level) / (RIPPLE_LEVELS - 1);
          levels[level].moveTo(x + r, y);
          levels[level].arc(x, y, r, 0, Math.PI * 2);
        }
      }
      levels.forEach((path, level) => {
        ctx.globalAlpha = 0.14 + (0.6 * level) / (RIPPLE_LEVELS - 1);
        ctx.fill(path);
      });
      ctx.globalAlpha = 1;
    };
    const tick = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={canvas} className="absolute inset-0 size-full" />;
}

/** One scene's messages, playing in step. */
function SceneChat({
  sceneIndex,
  out,
  onDone,
}: {
  sceneIndex: number;
  out: boolean;
  onDone?: () => void;
}) {
  const scene = DEMO_SCENES[sceneIndex];
  // A leaving scene must not hand over again, or loop, as it blurs away.
  const step = useStep(scene, out ? NO_OP : onDone);
  return (
    <div
      className="waitlist-scene flex min-h-0 flex-col gap-1.5 px-3 pb-2 pt-3 [grid-area:1/1]"
      data-out={out ? "" : undefined}
    >
      {scene.blocks
        .filter((b) => step >= b.at && step < (b.until ?? Infinity))
        .map((b, i) => (
          <div key={`${b.at}-${i}`} className="waitlist-pop flex flex-col">
            {b.render(step)}
          </div>
        ))}
    </div>
  );
}

const NO_OP = () => {};

export function DemoPhone({
  sceneIndex,
  onDone,
}: {
  sceneIndex: number;
  /** Called when the scene has played through; without it the scene loops. */
  onDone?: () => void;
}) {
  const { layers, ripple } = useSceneSwap(sceneIndex);
  const { time, stamp } = usePhoneClock();
  return (
    <div className="waitlist-demo mx-auto w-full">
      <DeviceFrame time={time}>
        {/* The ripple fills the whole screen, behind the header and composer. */}
        {ripple && (
          <span
            className="waitlist-ripple absolute inset-0 -z-10"
            data-out={ripple === "out" ? "" : undefined}
          >
            <Ripple />
          </span>
        )}
        {/* The Assistant's header: menu, who you are talking to, more. */}
        <div className="flex shrink-0 items-center justify-between px-2.5 pb-1 pt-1">
          <span
            className={`grid size-[30px] place-items-center rounded-full ${RAISED} ${INK}`}
          >
            <Icon d={BARS_PATH} />
          </span>
          <span
            className={`mr-auto ml-1.5 flex items-center gap-1.5 rounded-full py-1 pl-1 pr-3 ${RAISED} ${INK} ${MOCK_PRIMARY_STACKED}`}
          >
            <Orb />
            BrandMages
          </span>
          <span
            className={`grid size-[30px] place-items-center rounded-full ${RAISED} ${INK}`}
          >
            <Icon d={ELLIPSIS_PATH} />
          </span>
        </div>
        <div
          className={`mt-5 shrink-0 text-center ${MUTED} ${MOCK_SECONDARY_STACKED}`}
        >
          Today {stamp}
        </div>
        <div className="relative grid min-h-0 flex-1 overflow-hidden">
          {layers.map((l) => (
            <SceneChat
              key={l.id}
              sceneIndex={l.scene}
              out={l.out}
              onDone={l.out ? undefined : onDone}
            />
          ))}
        </div>
        <div
          className={`mx-2.5 mb-1.5 flex shrink-0 items-center gap-2.5 rounded-full bg-[#232327] py-2.5 pl-3.5 pr-3 ${MUTED} ${CHAT_TEXT}`}
        >
          <Icon d={PLUS_PATH} />
          <span className="flex-1">Ask BrandMages</span>
          <Icon d={MIC_PATH} viewBox="0 0 15 20" />
        </div>
      </DeviceFrame>
    </div>
  );
}
