"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { StudioNav } from "@/components/home/studio-nav";
import { useTheme } from "@/components/theme/theme-provider";
import { APP_URL, DEMO_URL, SIGNUP_URL } from "@/lib/constants";
import { COPY_VARIANTS, FALLBACK_COPY } from "@/lib/hero-variants";
import { PRIMARY_CTA } from "@/components/home/hero-big";
import { SECONDARY_CTA } from "@/components/home/cta";
import { trackHeroCta } from "@/components/home/hero-experiment";
import { STATS } from "@/components/home/trust-ticker";
import { PROTO_HERO_BODY } from "@/components/proto/hero-copy";

// ─────────────────────────────────────────────────────────────────────────
// HERO (V3, PHOTO) — V2's message on a full-bleed photograph, after the
// biograph.com reference: the claim set low on the left, the figures across
// the foot on the right, and the picture doing the work the tile did.
//
// The copy, buttons and figures are the ones the site already ships —
// COPY_VARIANTS, PRIMARY_CTA/SECONDARY_CTA and the trust ticker's STATS — so
// V2 and V3 differ in arrangement only.
//
// THE HERO IS A DARK ISLAND (`data-theme="dark"`) whatever the site theme, so
// the shared buttons and tokens resolve to their dark forms over the photo
// instead of this file restating them in white.
//
// IT ZOOMS OUT ON SCROLL. The photograph starts full-bleed and pulls in to a
// rounded card as you scroll, after analogueagency.com: one CSS variable, --p
// (0 to 1), drives the inset and the radius, and the scroll handler only
// writes that number. It never pins the page, so the section below arrives on
// schedule. Reduced motion keeps the plain full-bleed hero: the handler
// returns before it writes --p, and p=0 is the full-bleed state.
//
// IT TAKES THE WHOLE FIRST SCREEN. It was capped at 820px so a tall display
// would not leave a band of empty picture between the nav and the type, and
// that cap put the logo reel below it in view on an ordinary laptop — the
// page opened on two things at once and the hero never had a moment of its
// own. The screen is the hero's; the reel is what you find when you scroll.
//
// The cost is the thing the cap was for: on a very tall display there is
// more photograph above the lockup than the composition wants. The
// photograph is the one element here that can carry that space.
//
// EXCEPT ON A WIDE DISPLAY, WHERE IT IS A CARD AT REST. From `wide` the hero
// stops being full-bleed at all: it sits inside the site's 1400px rail with
// the nav above it on the page's own ground, which is the width the rest of
// the page is set to and the width the photograph can actually fill. Its
// margins are tight, 16px at the sides and foot and just clear of the nav at
// the top, so it reads as the page's first card rather than a framed picture.
// ─────────────────────────────────────────────────────────────────────────

// The product pages' hero rail, as in V2.
const RAIL = "mx-auto max-w-[1400px] px-6 md:px-10";

/** The homepage photograph, which other pages can swap through the `photo` prop. */
const PHOTO = {
  src: "/images/mocks/hero-photo-window-desk.webp",
  alt: "A woman at her desk by a sunny window, thinking, with her laptop open",
};

/** How far up the foot's blur runs, unless a photograph sets its own. */
const DEFAULT_BAND = "h-[55%] md:h-[45%]";

/**
 * Where the default photograph sits. A narrow window crops the sides, so it
 * holds her and the laptop in frame and gives up the lamp first. Her head is
 * near the top edge, so it is anchored to the top, and on wide screens it
 * drops by the card's top inset, which would otherwise clip her hair.
 */
const DEFAULT_PHOTO_POSITION = "object-[62%_0%] wide:translate-y-[80px]";

/**
 * The foot's blur, built as stacked layers that each take over a little lower
 * and blur twice as hard. One blurred sheet shows a seam where it starts; a
 * ramp of them reads as the lens losing focus.
 */
const BLUR_STEPS_PX = [1, 2, 4, 8, 16];
const BLUR_RAMP = BLUR_STEPS_PX.map((blur, i) => {
  const from = (i / BLUR_STEPS_PX.length) * 100;
  const to = ((i + 1) / BLUR_STEPS_PX.length) * 100;
  const mask = `linear-gradient(to bottom, transparent ${from}%, black ${to}%)`;
  return {
    blur,
    style: {
      backdropFilter: `blur(${blur}px)`,
      WebkitBackdropFilter: `blur(${blur}px)`,
      maskImage: mask,
      WebkitMaskImage: mask,
    },
  };
});

/** One figure across the hero's foot: the value over its label. */
export interface HeroFigure {
  value: string;
  label: string;
  /**
   * The phone's label. Each column is only about 90px wide there and the
   * label cannot wrap (a wrapped label staggers the row's baseline), so a
   * two-word label needs a one-word form. Defaults to `label`.
   */
  short?: string;
}

// Three figures, as the reference has: clients managed is the one dropped,
// since businesses, apps and payments each speak to a different part of the
// product and clients overlaps with businesses. The short labels keep the
// noun, which is the part that does the work.
const SHORT_LABELS: Record<string, string> = {
  "Businesses powered": "Businesses",
  "Apps created": "Apps",
  "Payments processed": "Payments",
};
const SITE_FIGURES: HeroFigure[] = STATS.filter(
  (s) => s.label !== "Clients managed",
).map((s) => ({
  value: s.format(s.to),
  label: s.label,
  short: SHORT_LABELS[s.label],
}));

/**
 * Full-bleed below `wide`; from `wide`, a card whose sides line up with the
 * nav's logo and buttons (the nav's 1600px rail less its 40px padding, see
 * CARD_FROM). The type follows FRAME, the photograph is cut by CLIP, so the
 * photograph keeps its own size and is cropped rather than re-fitted. The two
 * must keep the same numbers.
 */
const MOVE =
  "[inset:calc(var(--p)*56px)_calc(var(--p)*24px)_calc(var(--p)*24px)] [border-radius:calc(var(--p)*20px)] md:[inset:calc(var(--p)*72px)_calc(var(--p)*40px)_calc(var(--p)*40px)] md:[border-radius:calc(var(--p)*24px)]";
const FRAME = `${MOVE} wide:[inset:80px_calc(max(0px,(100%_-_1600px)*0.5)_+_40px)_16px] wide:[border-radius:24px]`;
const CLIP =
  "wide:[clip-path:inset(80px_calc(max(0px,(100%_-_1600px)*0.5)_+_40px)_16px_round_24px)]";

/**
 * The width at which the hero stops being full-bleed and becomes a card.
 *
 * A wide display was the one place the full-bleed photograph worked against
 * itself: the picture is 1333px wide, so past that it is stretched, and the
 * extra width lands on the two sides of the frame where nothing sits — a
 * metre of wall on the left and a plant on the right, with the lockup and the
 * figures marooned in the middle. Held to the site's own 1400px rail it is a
 * rectangle on the page like every other block, cropped to the part of the
 * shot that has the subject in it. Below this width the hero is full-bleed.
 *
 * `wide` (90rem) and not a `min-[1440px]:` variant: Tailwind sorts arbitrary
 * breakpoints ahead of the named ones, so `md:`'s own inset came after this
 * one and won at every width above it — the card silently did nothing.
 */
const CARD_FROM = "(min-width: 90rem)"; // `wide`, the site's own breakpoint

/**
 * Scroll, as a fraction of the viewport height, over which the photo pulls in:
 * most of the move is done by the time the card leaves the top of the screen.
 */
const SHRINK_VH = 0.45;

/** The scrolled nav's height, and the card's top and bottom insets (FRAME). */
const NAV_SCROLLED_PX = 56;
const CARD_TOP_PX = 80;
const CARD_FOOT_PX = 16;

/**
 * The words and buttons the photograph carries. Every prop defaults to the
 * homepage's, so the experiment arm renders it bare; another page (the
 * accounting solution page) reuses the format by passing its own copy.
 */
export function HeroPhoto({
  lines: linesProp,
  body = PROTO_HERO_BODY,
  actions,
  figures = SITE_FIGURES,
  photo = PHOTO,
}: {
  /** The headline, one entry per line of the lockup. */
  lines?: string[];
  body?: ReactNode;
  /** The button pair. Defaults to the homepage's tracked pair. */
  actions?: ReactNode;
  /** The figures across the foot, right of the buttons; null for none. */
  figures?: HeroFigure[] | null;
  /** The photograph. Defaults to the homepage's. */
  photo?: { src: string; alt: string; position?: string; band?: string };
} = {}) {
  const { theme } = useTheme();
  const message = COPY_VARIANTS[FALLBACK_COPY];
  const lines = linesProp ?? message.big?.lines ?? [message.h1];
  // The nav is light-on-photo while the hero is full-bleed, and the card
  // leaves it sitting on the page's own background instead, where white type
  // would be invisible. False first so the server and the first client paint
  // agree; the layout effect corrects it before anything is drawn.
  const [carded, setCarded] = useState(false);

  useLayoutEffect(() => {
    const mq = window.matchMedia(CARD_FROM);
    const sync = () => setCarded(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // The scroll range in which the nav sits on the photograph, so it stays
  // clear over the picture instead of laying its solid strip across it.
  const heroRef = useRef<HTMLDivElement>(null);
  const [clearOver, setClearOver] = useState<[number, number]>();
  useLayoutEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const measure = () => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const bottom = top + el.offsetHeight;
      const from = carded ? top + CARD_TOP_PX - NAV_SCROLLED_PX : 0;
      const until = bottom - (carded ? CARD_FOOT_PX : 0) - NAV_SCROLLED_PX;
      setClearOver((prev) =>
        prev && prev[0] === from && prev[1] === until ? prev : [from, until],
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [carded]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(
        1,
        Math.max(0, window.scrollY / (window.innerHeight * SHRINK_VH)),
      );
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <StudioNav
        darkTop={theme === "dark"}
        lightAtRest={!carded}
        clearOver={clearOver}
        steadyHeight
        maxWidthClass="max-w-[1600px]"
        restPaddingClass="px-6 md:px-10"
      />

      {/* The hero's box. From `wide` the card sits inside it at fixed margins. */}
      <div
        ref={heroRef}
        style={{ "--p": 0 } as CSSProperties}
        // min-h-[780px] is the phone's floor, not a design number: the card
        // is absolute now, so it cannot grow with its own copy the way the
        // in-flow section did, and on a 667px-tall phone the headline, lead,
        // pair and figures come to more than the screen — the figures were
        // cropped by the card's own foot. The hero runs a little past the
        // fold there instead, which is what it did before.
        // A CEILING FROM `wide`. A full screen is the right size for the hero
        // on a laptop; on a large display it is 1200px of photograph with the
        // lockup in the bottom fifth of it and the figures a long way off to
        // the side — the copy stops holding its own against the frame, and
        // the page below never hints at itself. Capped, the photograph is a
        // deep band rather than a whole screen, the lockup sits nearer its
        // middle, and what follows comes into view. It is a max, so a short
        // wide window still takes 100svh and nothing is cropped.
        // The announcement band (48px) sits above, so the hero takes the
        // screen less the band and the figures land above the fold. The
        // phone header is 56px plus its 1px rule, so the hero rises 57px:
        // 56 left a 1px strip of page showing over the photo.
        className="relative -mt-[57px] h-[calc(100svh-3rem)] min-h-[640px] md:min-h-[600px] lg:-mt-16 wide:max-h-[820px]"
      >
        <section data-theme="dark" className="absolute inset-0">
          <div
            // Below `wide` the card's own edges move, so the photograph
            // re-fits as it pulls in; from `wide` it is cropped by CLIP.
            className={`absolute overflow-hidden bg-neutral-950 ${MOVE} wide:inset-0 wide:[border-radius:0] ${CLIP}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority
              sizes="100vw"
              // Served as the original file: any re-encode visibly grains a
              // full-bleed photograph, and these are already web-sized.
              unoptimized
              // The subject sits right of centre, which leaves the lower left
              // clear for the claim.
              className={`object-cover ${photo.position ?? DEFAULT_PHOTO_POSITION}`}
            />
            {/* Darkened top for the nav and heavily at the foot for the type; the
            photo stays readable in the middle band where nothing sits on it. */}
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0.08)_22%,rgba(0,0,0,0.12)_50%,rgba(0,0,0,0.7)_100%)]"
            />
            {/* The type sits over the foot of the photo, where the subject's hands
            and laptop compete with it, so that band blurs in. A phone stacks
            the type higher, so its band is taller. */}
            <div
              aria-hidden
              className={`absolute inset-x-0 bottom-0 ${photo.band ?? DEFAULT_BAND}`}
            >
              {BLUR_RAMP.map((layer) => (
                <div
                  key={layer.blur}
                  className="absolute inset-0"
                  style={layer.style}
                />
              ))}
            </div>
          </div>

          {/* The type follows the card's edges, so it keeps its margins from
              `wide`, where the photograph is a card. */}
          <div className={`absolute flex flex-col justify-end ${FRAME}`}>
            {/* On the card the rail's cap is dropped, so the type keeps the
                card's own 40px margin however wide the card grows. */}
            <div
              className={`relative w-full ${RAIL} pb-12 md:pb-16 wide:max-w-none`}
            >
              {/* Wide enough to hold the two-line lockup at display-xl's top
              size; the figures sit on the buttons' row below, as in the
              reference, rather than beside the headline where they squeeze
              each line into two. */}
              {/* A STEP DOWN FROM THE SHARED DISPLAY SIZE. `type-display-xl`
              runs to 84px, which is right on V1 where the lockup is the
              whole composition and has a screen to itself. Here it shares a
              card with a lead, a pair of buttons and three figures, and at
              84px against a 16px lead it was five times the size of
              everything under it — the headline read as the only thing in
              the hero. The same clamp with a 64px ceiling keeps the curve
              the rest of the site is set on and only lowers where it stops,
              so nothing changes below about 1290px. */}
              {/* WHITE, NOT `text-foreground`. The dark theme's foreground is
              #d9d9d9 — an off-white picked for reading long text on a dark
              UI ground, where pure white glares. Over a photograph it is not
              type on a surface, it is type on a picture, and the same grey
              reads as washed out rather than as soft. The lead under it is
              already white at 70%; this is the same ink at full strength. */}
              <h1 className="type-display-xl max-w-[60rem] text-balance text-white [font-size:clamp(2.5rem,calc(1.36rem_+_4.86vw),4rem)]">
                {lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
              <p className="type-lead mt-5 max-w-[34rem] text-pretty text-white/70">
                {body}
              </p>

              {/* Top-aligned at lg: aligned on their feet, the taller figures
                  pushed the buttons down and opened the gap under the lead
                  past the mt-8 every other width gets. */}
              <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
                {/* THE PAIR IS THE SITE'S OWN MOBILE PAIR. PRIMARY_CTA and
                  SECONDARY_CTA carry `w-full sm:w-auto` themselves — full
                  width stacked on a phone, sized to their labels from sm —
                  and every other hero on the site closes that way. This row
                  briefly overrode it to sit the buttons on the copy's left
                  line, which made this the one hero whose buttons were a
                  different shape from the rest of the site's. The override is
                  gone: the row stacks and goes inline at `sm`, which is the
                  breakpoint the controls are written for. */}
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                  {actions ?? (
                    <>
                      <a
                        href={SIGNUP_URL}
                        className={`unauth-only ${PRIMARY_CTA}`}
                        onClick={() => trackHeroCta("photo-primary")}
                      >
                        Get started
                      </a>
                      <a href={APP_URL} className={`auth-only ${PRIMARY_CTA}`}>
                        Open Assembly
                      </a>
                      <Link
                        href={DEMO_URL}
                        // The same frosted tint as the nav's Book a demo, so the
                        // two over-photo secondaries read as one button.
                        className={`${SECONDARY_CTA} border-white/20! bg-white/10! backdrop-blur-md hover:bg-white/15!`}
                        onClick={() => trackHeroCta("photo-demo")}
                      >
                        Book a demo
                      </Link>
                    </>
                  )}
                </div>

                {/* The figures, value over label, divided by hairlines as in the
                reference. One row at every width; on a phone the labels may
                wrap rather than the row breaking. */}
                {/* SIZED TO ITSELF AND RANGED LEFT until the row splits at lg.
                  Stacked under the buttons the figures were a flex child at
                  full width, so three equal columns spread across the whole
                  measure and the row sat under a left-ranged pair with its
                  own thirds landing nowhere near them. `self-start` shrinks
                  it to its content, which puts the first figure on the
                  copy's left line. */}
                {/* ACROSS THE MEASURE ON A PHONE, ranged left once the hero is
                  wide enough to range anything. Sized to its own content the
                  row came to about half the screen and sat in the middle of
                  it, under two buttons that each span the whole measure — a
                  third object with a third width, where the hero only has
                  two. At full width the three figures are equal thirds that
                  end on the same lines the buttons do, so the foot of the
                  hero is one block. It takes the copy's left line back at sm,
                  where the buttons shrink to their labels and that line
                  exists again. */}
                {figures?.length ? (
                  <dl className="grid w-full shrink-0 grid-cols-3 sm:w-auto sm:self-start lg:self-auto">
                    {figures.map((stat) => (
                      <div
                        key={stat.label}
                        className="flex flex-col-reverse gap-1 border-l border-white/15 px-3 text-center first:border-l-0 first:pl-0 last:pr-0 sm:px-5"
                      >
                        <dt className="whitespace-nowrap text-sm text-white/60">
                          <span className="sm:hidden">
                            {stat.short ?? stat.label}
                          </span>
                          <span className="hidden sm:inline">{stat.label}</span>
                        </dt>
                        <dd className="type-h4 text-white">{stat.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
