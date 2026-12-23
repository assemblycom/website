import { CardRail, RailCard } from "@/components/ui/card-rail";
import { CTA } from "@/components/home/cta";
import { Accordion, FAQ, type FAQEntry } from "@/components/home/faq";
import { Testimonials } from "@/components/home/testimonials";
import { DeepDiveCards } from "@/components/comparison/deep-dive-cards";
import { FeatureMatrix } from "@/components/comparison/feature-matrix";
import {
  CompareChecklist,
  type ChecklistRow,
} from "@/components/comparison/compare-checklist";
import { GridDivider, GridRails } from "@/components/ui/grid-lines";
import { PillarsTabs } from "@/components/comparison/pillars-tabs";
import { PortalPricing } from "@/components/client-portal/portal-pricing";
import { Reveal } from "@/components/ui/reveal";
import { VisualSlot } from "@/components/ui/visual-slot";
import { DEMO_URL, SIGNUP_URL } from "@/lib/constants";
import type { ComparisonRow } from "@/lib/comparisons";

interface Visual {
  label: string;
  description: string;
  /** The built artwork. Until a visual has one, its slot shows the brief. */
  art?: React.ReactNode;
  /** See PillarsTabs: the art runs to the panel's padding. */
  wide?: boolean;
}

export interface VsPage {
  /** The competitor, as it is written everywhere on the page. */
  competitor: string;
  hero: {
    h1: string;
    /**
     * The brief's recommended subheader, and the hero's only lead paragraph.
     * The briefs also carry a body that restates it, which read as two stacked
     * paragraphs saying the same thing; the wedge it makes is what the whole
     * page below argues anyway.
     */
    sub: string;
    visual: Visual;
  };
  glance: {
    heading: string;
    sub: string;
    rows: ComparisonRow[];
    /**
     * Draws the comparison as a tick-and-cross checklist instead of the
     * matrix of short answers. When set, `rows` is not rendered.
     */
    checklist?: ChecklistRow[];
  };
  pillarsHeading: string;
  pillars: {
    heading: string;
    /** Shown on the pillars control in place of `heading`. The headings are
     *  written as claims and are too long for a cell; same job `shortQuestion`
     *  does on an FAQ row. */
    tabLabel?: string;
    body: string;
    visual: Visual;
    /** The pillar drawn as a rail card, for `pillarsStyle: "cards"`. */
    card?: React.ReactNode;
  }[];
  /**
   * "tabs" (default) is one tabbed panel; "cards" is a rail of three cards with
   * the copy under each, the shape the better-fit cards used to have.
   */
  pillarsStyle?: "tabs" | "cards";
  /** The deep dives' section heading. Same job `pillarsHeading` does above. */
  deepDivesHeading: string;
  deepDives: {
    heading: string;
    body: string;
    visual: Visual;
  }[];
  betterFit: {
    heading: string;
    sub: string;
    /** `visual` fills the card's panel; it stays empty without one. */
    items: { title: string; body: string; visual?: React.ReactNode }[];
    /**
     * "cards" (default) is a rail of picture cards; "list" is the security
     * section's shape, heading on the left and rows on the right, for a page
     * that wants this aside to read as text rather than another pitch.
     */
    style?: "cards" | "list";
  };
  /** Only the Lovable page runs pricing as its own section. */
  pricing?: {
    heading: string;
    /** One paragraph. PortalPricing takes a single lead under its heading. */
    body: string;
  };
  /** Left out to go straight from the argument to the customer story. */
  proof?: {
    heading: string;
    sub: string;
  };
  faqs: FAQEntry[];
  cta: {
    heading: React.ReactNode;
  };
}

const RAIL = "mx-auto max-w-[1200px] px-6 md:px-10";

/**
 * The shape both hand-built comparison pages take.
 *
 * Separate from `comparison-body.tsx`, which renders the CMS pages: those are
 * read as articles in a single narrow column, while these two are designed
 * landing pages with pillars, deep dives and their own CTA. What they do share
 * is the capability matrix, which both import from `feature-matrix.tsx`.
 *
 * Every claim that is true only as of research day, or that legal still has to
 * clear, travels on the section that makes it rather than in a doc somewhere,
 * so a page cannot quietly outrun what was verified.
 */
export function VsComparisonPage({
  page,
  heroVisual,
}: {
  page: VsPage;
  /**
   * A built hero visual. When given, the hero splits: copy bottom-left, the
   * visual filling the right half. Without one, the centred hero and its
   * placeholder stay.
   */
  heroVisual?: React.ReactNode;
}) {
  return (
    <>
      {heroVisual ? (
        <SplitHero h1={page.hero.h1} sub={page.hero.sub} visual={heroVisual} />
      ) : (
        <section className="px-6 pb-16 pt-24 text-center md:pb-24 md:pt-32">
          <div className="mx-auto max-w-3xl">
            {/* The site's shared chip — mono, uppercase, rounded-md on the muted
              fill — the same one the stat chips and filter chips use, rather
              than a bare eyebrow line. */}
            <span className="inline-flex items-center rounded-md bg-[var(--surface-2)] px-3 py-1.5 font-mono text-xs uppercase tracking-wide text-muted-foreground [[data-theme=dark]_&]:bg-muted">
              Assembly vs {page.competitor}
            </span>
            <h1 className="type-display mt-4 text-balance">{page.hero.h1}</h1>
            {/* A narrower measure than the headline's, and balanced rather than
              pretty: at max-w-2xl the lead ran almost the full width of the
              h1 above it and dropped three words onto the second line, which
              read as an overflow instead of a pair of lines. */}
            <p className="type-lead mx-auto mt-6 max-w-lg text-balance text-muted-foreground">
              {page.hero.sub}
            </p>
            <div className="mx-auto mt-8 flex w-full max-w-xs flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center">
              <a
                href={SIGNUP_URL}
                className="w-full rounded-full border border-transparent bg-foreground px-4 py-3 text-center text-sm text-background transition-opacity hover:opacity-90 sm:w-auto sm:py-1.5 [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900"
              >
                Start building for free
              </a>
              <a
                href={DEMO_URL}
                className="w-full rounded-full border border-foreground/20 bg-transparent px-4 py-3 text-center text-sm text-foreground transition-colors hover:bg-foreground/5 sm:w-auto sm:py-1.5 [[data-theme=dark]_&]:border-white/25"
              >
                Book a demo
              </a>
            </div>
          </div>
          <div className="mx-auto mt-14 max-w-[1200px] px-0 md:px-4">
            <VisualSlot
              className="text-left"
              label={page.hero.visual.label}
              description={page.hero.visual.description}
            />
          </div>
        </section>
      )}

      <div className="relative">
        <GridRails />
        <GridDivider fullBleed />

        {/* At a glance. The competitor keeps genuine marks on the rows it
            earns — a table that strawmans the other side costs more
            credibility than it buys. */}
        <section className={`${RAIL} py-16 md:py-24`}>
          <Reveal>
            <h2 className="type-h2 text-balance text-center">
              {page.glance.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-balance text-center text-muted-foreground">
              {page.glance.sub}
            </p>
            {/* NO RULE between the heading and the table. There was one, bled
                to the rails, on the reasoning that it made the heading its
                own band — but the two sections below this one head their
                content with nothing, and the table already opens on a hairline
                of its own, so the rule was a second line a few pixels above
                the first and a full stop between a heading and the thing it
                introduces. */}
            {page.glance.checklist ? (
              <CompareChecklist
                rows={page.glance.checklist}
                competitor={page.competitor}
                caption={`Assembly compared with ${page.competitor}`}
              />
            ) : (
              <FeatureMatrix
                rows={page.glance.rows}
                competitor={page.competitor}
                caption={`Assembly compared with ${page.competitor}`}
                framed
              />
            )}
          </Reveal>
        </section>

        <GridDivider />

        {/* The three pillars as one tabbed panel — /ai-app-builder's
            how-it-works shape, on the same control. See PillarsTabs for why
            the contents rail that used to stand beside them went.

            Heading and control are ONE section with no rule between them. They
            were two, divided, which read as a title band and then a separate
            region that happened to follow it — and the rule put a full stop
            between a heading and the thing it introduces. Ranged left for the
            same reason /ai-app-builder ranges its how-it-works left: the
            control, the panel and all of the panel's copy start on that line,
            and a centred heading over them was the one thing that did not. */}
        <section className={`${RAIL} py-16 md:py-24`}>
          {/* Centred on a phone, like the deep dives below it: the page's two
              argument sections should open the same way. */}
          <h2
            className={`type-h2 text-balance ${
              page.pillarsStyle === "cards"
                ? "max-sm:mx-auto max-sm:max-w-[16ch] max-sm:text-center"
                : ""
            }`}
          >
            {page.pillarsHeading}
          </h2>
          <Reveal>
            <div className="mt-10 md:mt-12">
              {page.pillarsStyle === "cards" ? (
                <CardRail label={page.pillarsHeading}>
                  {page.pillars.map((pillar) => (
                    <RailCard
                      key={pillar.heading}
                      name={pillar.heading}
                      caption={pillar.body}
                      tallOnPhone
                    >
                      {pillar.card ?? null}
                    </RailCard>
                  ))}
                </CardRail>
              ) : (
                <PillarsTabs pillars={page.pillars} />
              )}
            </div>
          </Reveal>
        </section>

        <GridDivider />

        {/* From sm, heading ranged left and in the same section as the cards, matching
            the pillars above: these two are the page's two argument sections
            and a centred title over one of them would make them a pair that
            does not match. */}
        <section className={`${RAIL} py-16 md:py-24`}>
          {/* Centred on a phone, held to two balanced lines: one long line
              ran edge to edge on a wide phone and read as a run-on. */}
          <h2 className="type-h2 text-balance max-sm:mx-auto max-sm:max-w-[16ch] max-sm:text-center">
            {page.deepDivesHeading}
          </h2>
          <Reveal>
            <div className="mt-10 md:mt-12">
              <DeepDiveCards dives={page.deepDives} />
            </div>
          </Reveal>
        </section>

        <GridDivider />

        {/* The honest boundary. Visually calmer than the pillars on purpose:
            it should read as a fair-minded aside, not another pitch. */}
        {/* The section carries its own bottom padding again. It used to hand
            that to the columns so the rules between them could run down to the
            section's rule; the cards have no rules to run. */}
        {page.betterFit.style === "list" ? (
          // The client portal page's security section, heading and sub on
          // the left and the rows that answer it on the right.
          <section className={`${RAIL} py-16 md:py-24`}>
            <Reveal>
              <div className="grid gap-10 md:grid-cols-2 md:gap-16">
                <div className="md:self-start">
                  <h2 className="type-h2 text-balance">
                    {page.betterFit.heading}
                  </h2>
                  <p className="mt-5 max-w-md text-pretty text-muted-foreground">
                    {page.betterFit.sub}
                  </p>
                </div>
                <div>
                  <Accordion
                    items={page.betterFit.items.map((item) => ({
                      question: item.title,
                      answer: item.body,
                    }))}
                    twoColumn={false}
                    variant="divided"
                    dottedRules
                    flushTop={false}
                    justifyAnswers
                  />
                </div>
              </div>
            </Reveal>
          </section>
        ) : (
          <section className={`${RAIL} py-16 md:py-24`}>
            <Reveal>
              {/* Ranged left on a phone, like every other section heading at
                  that width; centred from sm, where the three cards sit in a
                  row under it. */}
              <h2 className="type-h2 text-balance sm:text-center">
                {page.betterFit.heading}
              </h2>
              <p className="mt-4 max-w-2xl text-balance text-muted-foreground sm:mx-auto sm:text-center">
                {page.betterFit.sub}
              </p>
              {/* The site's card rail, which is what /client-portal runs for
                  its build steps — so on a phone these three step sideways with
                  arrows under them instead of stacking into three full-width
                  panels and a screen and a half of scrolling. RailCard's default
                  shape is already this one: a square --surface panel with the
                  copy under it, which is why there is no bespoke card here any
                  more. A panel is empty until its item has a visual.
  
                  From lg the rail fits all three and its arrows go quiet on
                  their own, so the desktop row is unchanged. */}
              <div className="mt-12">
                <CardRail label={page.betterFit.heading}>
                  {page.betterFit.items.map((item) => (
                    <RailCard
                      key={item.title}
                      name={item.title}
                      caption={item.body}
                    >
                      {item.visual ?? null}
                    </RailCard>
                  ))}
                </CardRail>
              </div>
            </Reveal>
          </section>
        )}

        {page.pricing && (
          <>
            <GridDivider />
            {/* /client-portal's pricing block, rendered as-is: the same four
                outlined cards, the same tiers, the same quiet button under the
                copy. Pricing is one object on this site, and a comparison page
                that drew its own version of it would be a second — which is
                what the first two attempts here were, one of them a hand-built
                card that came out nothing like the rest of the site.

                It brings its own section, padding and 1200px rail, matching
                the RAIL this page uses elsewhere. */}
            <PortalPricing
              heading={page.pricing.heading}
              body={page.pricing.body}
            />
          </>
        )}

        <GridDivider />

        {page.proof && (
          <>
            {/* Tinted, as /client-portal tints its stack section: the one
                band on the page that is a claim from a customer rather than
                from us. */}
            <section
              className={`${RAIL} bg-[var(--surface)]/50 py-16 md:py-24`}
            >
              <h2 className="type-h2 text-balance text-center">
                {page.proof.heading}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-balance text-center text-muted-foreground">
                {page.proof.sub}
              </p>
            </section>

            <GridDivider />
          </>
        )}
        {/* The site's featured-story component, carrying its default (AdvertAI):
            an agency shipping to 200+ clients is the outcome a visitor stalled
            in a code-generation tool is trying to picture, and the quote is
            already public. */}
        <Testimonials />

        <GridDivider />
      </div>

      <div className="relative pb-10 md:pb-16">
        <GridRails />
        {/* The divided list, matching the other hand-built pages in this family
            (/ai-app-builder, /client-portal and the two vertical pages). The
            two-column card grid is the CMS pages' FAQ; these pages read as one
            set, so they take one FAQ. */}
        <FAQ
          heading="Frequently asked questions"
          items={page.faqs}
          variant="divided"
          dottedRules
          compactQuestions
        />
      </div>

      <div className="border-t border-border [[data-theme=dark]_&]:border-[#383838]" />

      {/* The short lead, the one /pricing, /templates, /customers and the
          embeds page already close on — not a third version of this sentence.
          The CTA's own default is the long form, which the homepage and the
          builder and portal pages still use. */}
      <CTA
        heading={page.cta.heading}
        subheading={
          <>
            Stop stitching together tools that were never meant to fit.
            {/* One sentence per line from sm up. The CTA's own default breaks
                at md, which left every width between 640 and 768 wrapping the
                pair into three ragged lines — 400px, then 192, then 72. The
                first sentence fits a 640px column on its own, so the break
                can start there. Below sm it wraps naturally. */}
            <br className="hidden sm:inline" /> Run and build everything in one
            place.
          </>
        }
      />
    </>
  );
}

/**
 * The hero as two halves: the claim set low on the left so it reads last,
 * after the eye has taken in the product on the right. Stacked, the copy leads
 * and the visual follows.
 */
export function SplitHero({
  h1,
  sub,
  visual,
  primaryLabel = "Start building for free",
}: {
  h1: string;
  sub: string;
  visual: React.ReactNode;
  primaryLabel?: string;
}) {
  return (
    // The site's hero container, so the copy starts on the same line as the
    // nav and the other product heroes.
    <section className="mx-auto grid max-w-[1400px] lg:min-h-[min(760px,calc(100svh-120px))] lg:grid-cols-2">
      <div className="flex flex-col justify-end px-6 pb-12 pt-24 md:px-10 md:pb-16 lg:pt-16">
        {/* No "Assembly vs <competitor>" line above the h1. The headline
            already names the competitor ("The client-facing alternative to
            Lovable"), the nav crumb and the page title both say it again, and
            a small grey restatement directly above it read as a label on the
            headline rather than as context for it. The centred hero below
            keeps its chip — that one carries a page with no other framing. */}
        <h1 className="type-display max-w-[17ch] text-balance">{h1}</h1>
        <p className="type-lead mt-6 max-w-lg text-pretty text-muted-foreground">
          {sub}
        </p>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={SIGNUP_URL}
            className="w-full rounded-full border border-transparent bg-foreground px-4 py-3 text-center text-sm text-background transition-opacity hover:opacity-90 sm:w-auto sm:py-1.5 [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900"
          >
            {primaryLabel}
          </a>
          <a
            href={DEMO_URL}
            className="w-full rounded-full border border-foreground/20 bg-transparent px-4 py-3 text-center text-sm text-foreground transition-colors hover:bg-foreground/5 sm:w-auto sm:py-1.5 [[data-theme=dark]_&]:border-white/25"
          >
            Book a demo
          </a>
        </div>
      </div>
      {/* Inset on the page's own gutter and rounded, so the panel reads as a
          surface set on the page rather than half the page painted. */}
      <div className="flex px-6 pb-6 md:px-10 md:pb-10 lg:pl-0 lg:pt-6">
        <div className="w-full overflow-hidden rounded-[28px] lg:min-h-[560px]">
          {visual}
        </div>
      </div>
    </section>
  );
}
