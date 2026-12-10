"use client";

import { useEffect, useRef, useState } from "react";
import {
  IconBrandMark,
  IconCheck,
  IconChevronDown,
} from "@/components/home/mock-icons";
import { MockCanvas } from "@/components/year-in-review/mock-canvas";
import { cn } from "@/lib/utils";

// A smaller canvas than the other pictures, so the chat reads large in the
// lead seat.
const CANVAS_W = 880;
const CANVAS_H = 495;

const APP_NAME = "Onboarding";
// The question tags Assembly, the way a person points Claude at a connector.
const QUESTION_LEAD = "Which clients in ";
const QUESTION_TAIL = " are still missing onboarding documents?";

const ANSWER = [
  { client: "Ashford Consulting", missing: "W-9" },
  { client: "Aspen Ridge", missing: "Photo ID" },
  { client: "Coldwater Group", missing: "Engagement letter" },
];

// A question is sent, Claude thinks, reads the Onboarding app through
// Assembly, then answers. It plays once and rests on the answer.
const STEPS = [
  { step: "start", ms: 900 },
  { step: "ask", ms: 1300 },
  { step: "think", ms: 2200 },
  { step: "read", ms: 2600 },
  { step: "answer", ms: 6500 },
] as const;
type Step = (typeof STEPS)[number]["step"];

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const TEXT = "text-[14px] leading-[1.45]";
const SMALL = "text-[12px] leading-none";
// The assistant speaks in white bubbles on the gray card, the person in gray
// ones, as a messaging thread would.
const ASSISTANT_BUBBLE = "rounded-[18px] bg-[var(--mock-raise)] p-3.5";

const THINK_CSS = `
@keyframes agent-think { 0%, 80%, 100% { opacity: 0.25; } 40% { opacity: 1; } }
.agent-think > span { animation: agent-think 1.2s ease-in-out infinite; }
.agent-think > span:nth-child(2) { animation-delay: 0.15s; }
.agent-think > span:nth-child(3) { animation-delay: 0.3s; }
`;

/**
 * Plays the story once, the first time the picture is on screen, then rests on
 * the answer. `play` starts it again from the top; `stop` skips to the end.
 */
function useStory() {
  const ref = useRef<HTMLDivElement>(null);
  const last = STEPS.length - 1;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || started) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      setStill(reduced);
      setStarted(true);
      setPlaying(!reduced);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      const next = index + 1;
      setIndex(next);
      if (next >= last) setPlaying(false);
    }, STEPS[index].ms);
    return () => clearTimeout(timer);
  }, [index, playing, last]);

  const at = still ? last : index;
  const position = (s: Step) => STEPS.findIndex((x) => x.step === s);
  return {
    ref,
    reached: (s: Step) => at >= position(s),
    is: (s: Step) => at === position(s),
    still,
    playing,
    play: () => {
      setIndex(0);
      setPlaying(true);
    },
    stop: () => {
      setPlaying(false);
      setIndex(last);
    },
  };
}

/**
 * A message arriving: it takes no room until shown, then grows in from below,
 * so the thread above it slides up the way a chat scrolls.
 */
function Message({
  show,
  align = "left",
  children,
}: {
  show: boolean;
  align?: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows] duration-700",
        EASE,
        show ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          className={cn(
            "flex pt-2.5 transition-[opacity,transform] duration-700",
            EASE,
            align === "right"
              ? "origin-bottom-right justify-end"
              : "origin-bottom-left justify-start",
            show
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-3 scale-[0.97] opacity-0",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

const STAGGER_MS = 220;

/** Lets the parts of a reply land one after another instead of all at once. */
function Stagger({
  show,
  order,
  children,
}: {
  show: boolean;
  order: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "transition-[opacity,transform] duration-700",
        EASE,
        show ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
      )}
      style={{
        transitionDelay: show ? `${300 + order * STAGGER_MS}ms` : "0ms",
      }}
    >
      {children}
    </div>
  );
}

function Sent({
  show,
  children,
}: {
  show: boolean;
  children: React.ReactNode;
}) {
  return (
    <Message show={show} align="right">
      <p
        className={cn(
          "max-w-[250px] rounded-[18px] bg-[var(--mock-well-3)] px-4 py-3",
          TEXT,
        )}
      >
        {children}
      </p>
    </Message>
  );
}

function Thinking({ show, still }: { show: boolean; still: boolean }) {
  return (
    <Message show={show}>
      <span
        className={cn(
          "flex gap-1 rounded-full bg-[var(--mock-raise)] px-3.5 py-3",
          !still && "agent-think",
        )}
      >
        <span className="size-[5px] rounded-full bg-[var(--mock-ink)]" />
        <span className="size-[5px] rounded-full bg-[var(--mock-ink)]" />
        <span className="size-[5px] rounded-full bg-[var(--mock-ink)]" />
      </span>
    </Message>
  );
}

/**
 * A chat thread on the gray card, pinned near the foot so new messages push
 * the older ones up and off the top.
 */
function ChatPanel({
  panelRef,
  children,
}: {
  panelRef: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
}) {
  return (
    <>
      <MockCanvas width={CANVAS_W} height={CANVAS_H}>
        <style>{THINK_CSS}</style>
        <div
          ref={panelRef}
          className="absolute inset-x-0 bottom-[48px] top-0 flex flex-col justify-end overflow-hidden text-[color:var(--mock-ink)] [mask-image:linear-gradient(to_bottom,transparent,#000_10%)]"
        >
          <div className="mx-auto w-[340px]">{children}</div>
        </div>
      </MockCanvas>
    </>
  );
}

/**
 * Claude's tool step as a card: the app it is reading, how long it took, and
 * a status line that turns from a spinner into a filled check when done.
 */
function ReadStatus({ done }: { done: boolean }) {
  return (
    <div className="w-[300px] rounded-[16px] bg-[var(--mock-raise)] px-3.5 py-3">
      <div className="flex items-center gap-2.5">
        <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[var(--mock-ink)] text-[color:var(--mock-window)]">
          <IconBrandMark className="size-[10px]" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] leading-none">
            {done ? "Read" : "Reading"} {APP_NAME}
          </span>
          <span className="mt-1.5 block text-[11px] leading-none text-[color:var(--mock-nav-rest)]">
            Assembly
          </span>
        </span>
        <span className="text-[11px] leading-none text-[color:var(--mock-nav-rest)]">
          {done ? "4s" : ""}
        </span>
        <IconChevronDown className="size-[10px] text-[color:var(--mock-nav-rest)]" />
      </div>
      <div className="mt-3 flex items-center gap-2 text-[12px] leading-none">
        {done ? (
          <span className="flex size-[16px] items-center justify-center rounded-full bg-[var(--mock-info-fg)] text-white">
            <IconCheck className="size-[9px]" />
          </span>
        ) : (
          <span className="size-[16px] animate-spin rounded-full border-[1.5px] border-[var(--mock-line)] border-t-[var(--mock-ink)]" />
        )}
        {done ? "Found 8 clients" : "Reading clients"}
      </div>
    </div>
  );
}

/**
 * The AI agents picture: a question to Claude, which reads the firm's
 * Onboarding app through Assembly and answers from its data.
 */
export function AgentAppDataMock() {
  const { ref, reached, is, still, playing, play, stop } = useStory();
  const answered = reached("answer");
  return (
    <>
      <ChatPanel panelRef={ref}>
        <Sent show={reached("ask")}>
          {QUESTION_LEAD}
          <span className="text-[color:var(--mock-info-fg)]">@Assembly</span>
          {QUESTION_TAIL}
        </Sent>
        <Thinking show={is("think")} still={still} />
        <Message show={reached("read")}>
          <ReadStatus done={answered} />
        </Message>
        <Message show={answered}>
          <div className={cn(ASSISTANT_BUBBLE, "w-[300px]", TEXT)}>
            <Stagger show={answered} order={0}>
              <p>Three clients are still missing documents:</p>
            </Stagger>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {ANSWER.map((r, i) => (
                <Stagger key={r.client} show={answered} order={i + 1}>
                  <li
                    className={cn(
                      "flex items-center justify-between rounded-[8px] bg-[var(--mock-well)] px-2.5 py-2",
                      SMALL,
                    )}
                  >
                    <span>{r.client}</span>
                    <span className="text-[color:var(--mock-nav-rest)]">
                      {r.missing}
                    </span>
                  </li>
                </Stagger>
              ))}
            </ul>
            <Stagger show={answered} order={ANSWER.length + 1}>
              <p className="mt-2.5">Want me to send each of them a reminder?</p>
            </Stagger>
          </div>
        </Message>
      </ChatPanel>
      {still ? null : (
        <button
          type="button"
          onClick={playing ? stop : play}
          aria-label={playing ? "Stop the animation" : "Play the animation"}
          className="absolute bottom-4 right-4 flex size-8 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-muted md:bottom-5 md:right-5"
        >
          {playing ? (
            <span className="size-[9px] rounded-[1.5px] bg-current" />
          ) : (
            <svg viewBox="0 0 12 12" aria-hidden className="ml-px size-[11px]">
              <path d="M3 1.8v8.4L10 6z" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </>
  );
}
