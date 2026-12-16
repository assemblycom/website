"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useWaitlistDemo } from "./waitlist-demo";
import { WAITLIST_TILE } from "./waitlist-footer";

const WAITLIST_TAGS = ["Coming soon", "Waitlist"];

// ─────────────────────────────────────────────────────────────────────────
// SUBHEAD — the waitlist's one paragraph. Three phrases in it pick the scene
// the page's demo phone plays (see WaitlistDemoPhone): hover or focus one, or
// tap it on touch, and the phone jumps to that demo. Nothing opens or closes,
// so there is nothing to flicker.
// ─────────────────────────────────────────────────────────────────────────

const PHRASES = [
  "follow up with clients",
  "collect payments",
  "send contracts for signature",
];
/** The words in each phrase that can carry its icon tile, in order of
 *  preference. Where the text wraps, a tile can land right under the one on
 *  the line above; the paragraph then moves it to the next word (see
 *  pickIconWords), since any fixed word stacks at some width. The same goes
 *  for a tile that would start a line: it moves inside the text. */
const ICON_WORDS: string[][] = [
  [],
  ["payments", "collect"],
  ["contracts", "signature", "send"],
];
/** Tiles closer than this across consecutive lines read as a stack. */
const STACK_DISTANCE_PX = 48;
/** A tile this close to the paragraph's left edge starts a line. */
const LINE_START_PX = 4;
/** A stack reads worse than a tile at the start of a line. */
const STACK_COST = 10;

/** The inline tile an icon sits on, a step lighter than the page (solid, so
 *  the grid lines stop behind it) and centred on the capitals: an inline-block with no text aligns on its own bottom
 *  edge, 0.29em below the baseline. */
const ICON_TILE =
  "inline-block size-[1.1em] rounded-[0.26em] bg-[color-mix(in_srgb,var(--foreground)_14%,var(--background))] p-[0.27em] align-[-0.2em]";

/** A word with an icon tile in front, bound together so the line cannot break
 *  between them. Without `icon` the tile stays empty, a placeholder. */
const WithIcon = ({
  icon,
  children,
}: {
  icon?: ReactNode;
  children: ReactNode;
}) => (
  <span data-icon-box className="whitespace-nowrap">
    <span aria-hidden className={ICON_TILE}>
      {icon}
    </span>
    {/* A non-breaking space, so the gap after the tile matches the
        ordinary space before it. */}
    {"\u00a0"}
    {children}
  </span>
);

/** The phrase with a tile bound to `word` only, so the rest can wrap. Every
 *  candidate word is marked so the paragraph can measure where it falls. */
function withIconOn(
  phrase: string,
  candidates: string[],
  word: string | undefined,
  icon: ReactNode,
) {
  if (!candidates.length) return phrase;
  const parts: ReactNode[] = [];
  for (const w of phrase.split(/(\s+)/)) {
    if (!candidates.includes(w)) {
      parts.push(w);
      continue;
    }
    parts.push(
      w === word ? (
        <WithIcon key={w} icon={icon}>
          <span data-icon-word={w}>{w}</span>
        </WithIcon>
      ) : (
        <span key={w} data-icon-word={w}>
          {w}
        </span>
      ),
    );
  }
  return <>{parts}</>;
}

/**
 * The words that carry the icon tiles: of every combination of candidates,
 * the one with the fewest tiles stacked on another (worst) or starting a line,
 * ties going to the earlier candidates. A tile sits where its box starts: the
 * word with its tile, or the bare word.
 */
function pickIconWords(p: HTMLElement): string[] {
  const lineHeight = parseFloat(getComputedStyle(p).lineHeight);
  const left = p.getBoundingClientRect().left;
  const box = (e: Element) =>
    (e.closest("[data-icon-box]") ?? e).getBoundingClientRect();
  const fixed = [...p.querySelectorAll("[data-fixed-tile]")].map(box);
  const at = (word: string) => {
    const e = p.querySelector(`[data-icon-word="${word}"]`);
    return e ? box(e) : undefined;
  };
  const stacked = (a: DOMRect, b: DOMRect) =>
    Math.round(Math.abs(a.top - b.top) / lineHeight) === 1 &&
    Math.abs(a.left - b.left) < STACK_DISTANCE_PX;
  const score = (words: string[]) => {
    const placed = [...fixed];
    let cost = 0;
    for (const w of words) {
      const r = w && at(w);
      if (!r) continue;
      if (placed.some((q) => stacked(r, q))) cost += STACK_COST;
      if (r.left - left < LINE_START_PX) cost += 1;
      placed.push(r);
    }
    return cost;
  };
  // Every combination, in order of preference.
  const combos = ICON_WORDS.reduce<string[][]>(
    (acc, words) =>
      acc.flatMap((c) => (words.length ? words : [""]).map((w) => [...c, w])),
    [[]],
  );
  let best = combos[0];
  let bestCost = score(best);
  for (const c of combos.slice(1)) {
    const cost = score(c);
    if (cost < bestCost) [best, bestCost] = [c, cost];
  }
  return best;
}

/** Assembly's mark alone (from the app tile), in the text colour. */
const AssemblyMark = () => (
  <svg viewBox="22 22 170 170" fill="currentColor" className="block size-full">
    <path d="M191.339 144.473V172.909C191.339 182.964 183.166 191.121 173.084 191.121H27.8735C23.4026 191.121 21.1615 185.726 24.3237 182.572L58.3615 148.629C61.0294 145.968 64.6523 144.473 68.4267 144.473H191.35H191.339Z" />
    <path d="M191.341 80.2397V108.67C191.341 118.726 183.168 126.882 173.081 126.882H80.1621L122.765 84.3965C125.433 81.7355 129.051 80.2397 132.825 80.2397H191.346H191.341Z" />
    <path d="M191.341 28.0889V44.4413C191.341 54.497 183.169 62.6536 173.081 62.6536H144.564L182.77 24.5484C185.932 21.3944 191.341 23.6296 191.341 28.0889Z" />
  </svg>
);

/** The frosted sheet over an icon's coloured shape, as in the icon files:
 *  white at 80%, so it reads light with the colour blurred through. */
const GLASS_FILL = "white";
const GLASS_OPACITY = 0.8;

/**
 * A two-part icon: a coloured shape behind a sheet of frosted glass. SVG has
 * no backdrop blur, so the glass is drawn as a blurred copy of the coloured
 * shape, cut to the front shape, under the glass fill. `blur` is in the
 * icon's own units, taken from its Figma background blur.
 */
function GlassIcon({
  viewBox,
  back,
  front,
  color,
  blur,
}: {
  viewBox: string;
  back: string;
  front: string;
  color: string;
  blur: number;
}) {
  const id = useId();
  return (
    <svg viewBox={viewBox} fill="none" className="block size-full">
      <defs>
        <clipPath id={`${id}-front`}>
          <path d={front} />
        </clipPath>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>
      <path d={back} fill={color} />
      <g clipPath={`url(#${id}-front)`}>
        <path d={back} fill={color} filter={`url(#${id}-blur)`} />
      </g>
      <path d={front} fill={GLASS_FILL} fillOpacity={GLASS_OPACITY} />
    </svg>
  );
}

/** Two cards, for payments. */
const PaymentsIcon = () => (
  <GlassIcon
    viewBox="0 0 218 139"
    back="M169.487 0C179.985 0.000211714 190.697 8.2203 193.413 18.3601L212.841 90.864C215.558 101.004 209.251 109.224 198.754 109.224H72.2262C61.7286 109.224 51.0158 101.004 48.2988 90.864L28.8715 18.3601C26.1545 8.22017 32.462 0 42.9597 0H169.487Z"
    front="M169.254 47.629C166.892 38.8171 157.583 31.6729 148.46 31.6719L16.5184 31.6604C7.39552 31.6597 1.91418 38.8026 4.2752 47.6146L24.316 122.408C26.6772 131.22 35.987 138.365 45.1101 138.366L177.052 138.377C186.174 138.378 191.656 131.234 189.294 122.422L169.254 47.629ZM155.191 93.8902C155.841 96.3163 154.332 98.2829 151.82 98.2827L127.994 98.2807C125.482 98.2804 122.918 96.3135 122.268 93.8874L117.516 76.1517C116.866 73.7254 118.376 71.759 120.888 71.7592L144.714 71.7613C147.226 71.7616 149.789 73.7283 150.439 76.1546L155.191 93.8902Z"
    color="#5BE4C2"
    blur={9}
  />
);

/** A folder over a sheet, for contracts. */
const ContractsIcon = () => (
  <GlassIcon
    viewBox="0 0 58 41"
    back="M18.5303 0C17.0359 0.000195664 15.7275 1.00331 15.3389 2.44629L8.51953 27.7715C7.95436 29.8707 9.53503 31.9347 11.709 31.9365L46.8721 31.9658C48.3444 31.9669 49.6402 30.9933 50.0498 29.5791L57.3926 4.22559C58.0048 2.11152 56.4187 0.000195844 54.2178 0H18.5303Z"
    front="M9.01758 6.09668C7.8227 6.09679 6.92806 7.1925 7.16699 8.36328L7.41016 9.55566H3.30762C1.17004 9.55566 -0.405968 11.5543 0.0927734 13.6328L6.02734 38.3447C6.38442 39.8317 7.7149 40.8801 9.24414 40.8789L43.3223 40.8506C45.4371 40.8488 47.0067 38.8883 46.5459 36.8242L41.0352 12.1416C40.6978 10.6307 39.3566 9.55566 37.8086 9.55566H17.8193L17.4219 7.60742C17.2423 6.72824 16.4686 6.09682 15.5713 6.09668H9.01758Z"
    color="#7DA4FF"
    blur={2.6}
  />
);

/** The icon on each phrase's tile; an empty tile is a placeholder. */
const ICONS: ReactNode[] = [
  null,
  <PaymentsIcon key="p" />,
  <ContractsIcon key="c" />,
];

/** Set on <html> while the visitor is moving focus with Tab (see globals.css). */
const KEYBOARD_ATTR = "data-waitlist-keyboard";

export function WaitlistSubhead() {
  const { scene, play } = useWaitlistDemo();
  const para = useRef<HTMLParagraphElement>(null);
  const [iconWords, setIconWords] = useState(() =>
    ICON_WORDS.map((words) => words[0] ?? ""),
  );

  // The chips show a focus ring only after the keyboard moved focus: some
  // browsers count a click on a focusable span as focus-visible too.
  useEffect(() => {
    const html = document.documentElement;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") html.setAttribute(KEYBOARD_ATTR, "");
    };
    const onPointer = () => html.removeAttribute(KEYBOARD_ATTR);
    addEventListener("keydown", onKey, true);
    addEventListener("pointerdown", onPointer, true);
    return () => {
      removeEventListener("keydown", onKey, true);
      removeEventListener("pointerdown", onPointer, true);
      html.removeAttribute(KEYBOARD_ATTR);
    };
  }, []);

  // Re-pick on every width change; the font loading late changes it too.
  useEffect(() => {
    const p = para.current;
    if (!p) return;
    const pick = () =>
      setIconWords((prev) => {
        const next = pickIconWords(p);
        return next.join() === prev.join() ? prev : next;
      });
    // Only a new width re-picks: moving a tile changes the paragraph's
    // height, and re-picking on that would flip between two answers.
    let width = 0;
    const ro = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === width) return;
      width = entry.contentRect.width;
      pick();
    });
    ro.observe(p);
    document.fonts?.ready.then(pick);
    return () => ro.disconnect();
  }, []);

  const chip = (i: number) => (
    <span
      key={PHRASES[i]}
      role="button"
      tabIndex={0}
      aria-pressed={scene === i}
      className="waitlist-chip"
      onMouseEnter={() => play(i)}
      onFocus={() => play(i)}
      onClick={() => play(i)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          play(i);
        }
      }}
    >
      {withIconOn(PHRASES[i], ICON_WORDS[i], iconWords[i], ICONS[i])}
    </span>
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {WAITLIST_TAGS.map((tag) => (
          <span key={tag} className={`type-eyebrow ${WAITLIST_TILE}`}>
            {tag}
          </span>
        ))}
      </div>
      <p
        ref={para}
        className="type-h3 max-w-[38ch] text-pretty xl:max-w-none text-foreground/80 xl:text-[18px] xl:leading-[1.4] xl:tracking-[-0.01em]"
      >
        Wherever you work,{" "}
        <WithIcon icon={<AssemblyMark />}>
          <span data-fixed-tile>Assembly&rsquo;s</span>
        </WithIcon>{" "}
        assistant helps you manage client relationships and keep business
        moving. Use it in the mobile app or tag it in{" "}
        {/* Slack's own mark, unaltered. The tiles without an icon are
            placeholders for icons still to come. */}
        <WithIcon
          icon={
            <Image
              src="/images/logos/slack.png"
              alt=""
              width={96}
              height={96}
              className="block size-full object-contain"
            />
          }
        >
          <span data-fixed-tile>Slack</span>
        </WithIcon>{" "}
        to {chip(0)}, {chip(1)} and {chip(2)}, and more.
      </p>
    </div>
  );
}
