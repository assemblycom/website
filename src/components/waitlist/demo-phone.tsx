"use client";

import { useEffect, useState, type ReactNode } from "react";
import { PhoneShell } from "@/components/home/phone-shell";
import {
  MOCK_BODY,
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

const BUBBLE = `rounded-2xl px-3 py-1.5 ${MOCK_BODY}`;
const User = ({ children }: { children: ReactNode }) => (
  <div
    className={`${BUBBLE} max-w-[92%] self-end bg-[var(--mock-info-bg)] text-[var(--mock-info-fg)]`}
  >
    {children}
  </div>
);
const Bot = ({ children }: { children: ReactNode }) => (
  <div
    className={`${BUBBLE} max-w-[92%] self-start bg-[var(--v69-well)] text-[var(--v69-ink)]`}
  >
    {children}
  </div>
);
const Typing = () => (
  <div className="flex gap-1 self-start rounded-2xl bg-[var(--v69-well)] px-3 py-3">
    {[0, 150, 300].map((d) => (
      <i
        key={d}
        className="waitlist-dot size-[5px] rounded-full bg-foreground/40"
        style={{ animationDelay: `${d}ms` }}
      />
    ))}
  </div>
);
const Card = ({ title, children }: { title?: string; children: ReactNode }) => (
  <div className="rounded-2xl bg-[var(--v69-well)] p-2">
    {title && (
      <div
        className={`px-0.5 pb-1.5 ${MOCK_PRIMARY_STACKED} text-[var(--v69-ink)]`}
      >
        {title}
      </div>
    )}
    {children}
  </div>
);
const Inner = ({ children }: { children: ReactNode }) => (
  <div
    className={`rounded-xl bg-[var(--v69-card)] px-2.5 py-1.5 text-[var(--v69-ink)] ${MOCK_PRIMARY_STACKED}`}
  >
    {children}
  </div>
);
const Check = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M3 8.5l3.2 3.2L13 4.5" />
  </svg>
);
const Chip = ({ ok, children }: { ok?: boolean; children: ReactNode }) => (
  <span
    className={`waitlist-pop inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 ${MOCK_PRIMARY_STACKED} ${
      ok
        ? "bg-[var(--mock-positive-bg)] text-[var(--mock-positive-fg)]"
        : "bg-[var(--v69-chip)] text-[var(--v69-ink)] ring-1 ring-[var(--v69-chip-border)]"
    }`}
  >
    {ok && <Check />}
    {children}
  </span>
);

const TYPING: Block = { at: 2, until: 3, render: () => <Typing /> };

// (a) follows up: the prototype's flow. Shows an approval step (unconfirmed
// with product as the default, see the PR).
const FOLLOW_UP: Scene = {
  times: [300, 900, 1900, 3200, 6000, 6400],
  end: 9800,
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
        <Card title="Message draft">
          <Inner>
            <div className="border-b border-border py-1 text-muted-foreground">
              To: Dana Reyes
            </div>
            <div className="border-b border-border py-1 text-muted-foreground">
              Subject: Invoice #1042 is past due
            </div>
            <p className="pb-0.5 pt-1.5">
              Hi Dana, a quick nudge that invoice #1042 for $2,150 was due on
              the 12th.
            </p>
          </Inner>
          <div className="mt-2 flex min-h-7 items-center gap-1.5">
            {step < 6 ? (
              <>
                <span
                  className={`rounded-full bg-foreground px-3 py-1.5 text-background transition-[scale,opacity] duration-150 ${MOCK_PRIMARY_STACKED} ${
                    step >= 5 ? "scale-[0.93] opacity-85" : ""
                  }`}
                >
                  Approve &amp; send
                </span>
                <span
                  className={`rounded-full bg-[var(--v69-well-2)] px-3 py-1.5 text-[var(--v69-ink)] ${MOCK_PRIMARY_STACKED}`}
                >
                  Skip
                </span>
              </>
            ) : (
              <span
                className={`waitlist-pop flex items-center gap-1.5 text-[var(--v69-ink)] ${MOCK_PRIMARY_STACKED}`}
              >
                <Check />
                Sent to Dana Reyes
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
  times: [300, 900, 1900, 3200, 5800, 6800],
  end: 9800,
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
            <div className="text-[20px] leading-tight tracking-[-0.01em]">
              $2,150.00
            </div>
            <div
              className={`mt-0.5 text-muted-foreground ${MOCK_SECONDARY_STACKED}`}
            >
              Acme Corp &middot; due the 12th
            </div>
          </Inner>
          <div className="mt-2 flex min-h-7 items-center">
            {step < 5 ? <Chip>Awaiting payment</Chip> : <Chip ok>Paid</Chip>}
          </div>
        </Card>
      ),
    },
    { at: 6, render: () => <Bot>Payment received from Acme Corp.</Bot> },
  ],
};

// (c) sends contracts to sign. No approval step shown.
const CONTRACTS: Scene = {
  times: [300, 900, 1900, 3200, 5800, 6800],
  end: 9800,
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
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-7 shrink-0 place-items-center rounded-[5px] border border-border bg-[var(--v69-box)]">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-muted-foreground"
                  aria-hidden
                >
                  <path d="M4 1.5h5l3 3v10H4z" />
                  <path d="M6 8h4M6 10.5h4" />
                </svg>
              </span>
              <div>
                <div>Services agreement</div>
                <div
                  className={`text-muted-foreground ${MOCK_SECONDARY_STACKED}`}
                >
                  Acme Corp &middot; 2 pages
                </div>
              </div>
            </div>
          </Inner>
          <div className="mt-2 flex min-h-7 items-center">
            {step < 5 ? (
              <Chip>Awaiting signature</Chip>
            ) : (
              <Chip ok>Signed</Chip>
            )}
          </div>
        </Card>
      ),
    },
    { at: 6, render: () => <Bot>Signed by Dana Reyes.</Bot> },
  ],
};

export const DEMO_SCENES: Scene[] = [FOLLOW_UP, PAYMENTS, CONTRACTS];

function useStep(scene: Scene) {
  const [step, setStep] = useState(0);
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
        ids.push(window.setTimeout(run, scene.end));
      };
      run();
    }
    return () => ids.forEach(window.clearTimeout);
  }, [scene]);
  return step;
}

export function DemoPhone({ sceneIndex }: { sceneIndex: number }) {
  const scene = DEMO_SCENES[sceneIndex];
  const step = useStep(scene);
  return (
    <div className="waitlist-demo">
      <PhoneShell melt={false} sideButtons={false} bezelBg="bg-muted">
        <div className="flex items-center justify-between px-3 pb-1.5 pt-1">
          <span
            className={`inline-flex items-center gap-2 rounded-full border border-border bg-[var(--v69-box)] py-1 pl-1 pr-3 text-[var(--v69-ink)] ${MOCK_BODY}`}
          >
            <span className="grid size-6 place-items-center rounded-full bg-foreground text-background">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
              </svg>
            </span>
            BrandMages
          </span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden px-3 pt-1">
          {scene.blocks
            .filter((b) => step >= b.at && step < (b.until ?? Infinity))
            .map((b, i) => (
              <div
                key={`${sceneIndex}-${b.at}-${i}`}
                className="waitlist-pop flex flex-col"
              >
                {b.render(step)}
              </div>
            ))}
        </div>
        <div
          className={`mx-3 mb-3 mt-1.5 flex items-center gap-2.5 rounded-full border border-border bg-[var(--v69-box)] px-3.5 py-2.5 text-muted-foreground ${MOCK_BODY}`}
        >
          <span aria-hidden>+</span>
          <span className="flex-1">Ask BrandMages</span>
        </div>
      </PhoneShell>
    </div>
  );
}
