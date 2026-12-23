import Link from "next/link";
import { QUIET_BUTTON } from "@/components/ui/quiet-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CheckIcon } from "@/components/ui/check-icon";
import { DOTTED_RULE } from "@/components/ui/dotted-rule";
import { Reveal } from "@/components/ui/reveal";
import { SIGNUP_URL, DEMO_URL, DEMO_CTA_LABEL } from "@/lib/constants";

/**
 * A teaser, not a matrix: the full plan comparison is /pricing, and this
 * section exists only to take cost anxiety off the table, which appears in
 * roughly half of sales calls. Each tier carries three perks rather than its
 * whole feature list, so the four cards stay scannable.
 *
 * Names, prices, and perks are the live /pricing figures. Build credits are
 * deliberately left out: this page never explains them, so naming them raises
 * a question it cannot answer.
 */
type Tier = {
  name: string;
  price: string;
  cadence: string;
  perksLabel: string;
  perks: string[];
  cta: string;
  href: string;
  /** Takes the filled button rather than the outlined one. */
  recommended?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "Free",
    price: "$0",
    // Lowercase, like the "per month" the other three carry: these all sit
    // after a slash as the terms the figure is quoted on, not as labels in
    // their own right, and a capital here made the Free card the only one
    // that read as starting a new sentence beside its price.
    cadence: "free forever",
    perksLabel: "Includes:",
    perks: ["5 active contacts", "3 apps"],
    cta: "Get started",
    href: SIGNUP_URL,
  },
  {
    name: "Starter",
    price: "$39",
    cadence: "per month",
    perksLabel: "Everything in Free, plus:",
    perks: ["50 active contacts", "API and MCP access"],
    cta: "Get started",
    href: SIGNUP_URL,
  },
  {
    name: "Professional",
    price: "$149",
    cadence: "per month",
    perksLabel: "Everything in Starter, plus:",
    perks: ["Custom domain", "Automation builder", "3 internal users"],
    cta: "Get started",
    href: SIGNUP_URL,
    recommended: true,
  },
  {
    name: "Advanced",
    price: "$399",
    cadence: "per month",
    perksLabel: "Everything in Professional, plus:",
    perks: ["Unlimited contacts", "Full white-labeling", "HIPAA BAA"],
    cta: DEMO_CTA_LABEL,
    href: DEMO_URL,
  },
];

/**
 * One shape, two copies of it. Every page runs the same priced cards; a page
 * whose plan set differs passes its own `tiers`, and the grid takes a column
 * per card so four and five both sit in one row.
 *
 * A rows-and-lines variant lived here briefly for the accounting page and is
 * gone: pricing is one object on this site, and a second treatment of it on a
 * vertical page makes the same plans look like different plans.
 */
export function PortalPricing({
  heading = "Start free and build as you grow",
  eyebrow,
  body = "The free plan never expires and includes real, publishable apps. Paid plans add your own domain, more clients, and more apps. Monthly prices shown are billed annually.",
  link = { label: "See full pricing", href: "/pricing" },
  tiers = TIERS,
  aside,
}: {
  /** A mono caps label over the heading, as the homepage sections carry. */
  eyebrow?: string;
  heading?: string;
  body?: string;
  link?: { label: string; href: string };
  tiers?: Tier[];
  /**
   * A plan that is not a priced card — no figure, no perk list, just a name, a
   * line and a way to start the conversation. It sits as one row under the
   * grid rather than as a fifth column: a fifth card costs the other four a
   * fifth of their width each, and at that width the perk labels wrap and the
   * shorter cards are mostly empty. It is also honest about the object, since
   * what this plan offers is a conversation rather than a price.
   */
  aside?: { name: string; line: string; cta: { label: string; href: string } };
} = {}) {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
      <Reveal>
        {/* RANGED LEFT ON A PHONE, centred from sm.
        
            Centred, this lead sets to three or four lines at 375px, and every
            one of them starts at a different x — the eye has to find the
            beginning of each line instead of returning to one edge. That is
            the cost of centring a paragraph at a narrow measure, and it is
            paid on the one screen where reading is hardest.
        
            From sm the measure is wide enough that the lead is one or two
            lines, where centring costs nothing and the section keeps the
            centred head it shares with the rest of the page.
        
            The max-widths go with it: `mx-auto` on a measure narrower than
            the column is what does the centring, so it only applies where the
            text is centred. Same pattern the hero uses for the same reason. */}
        <div className="text-left sm:text-center">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 className="type-h2 max-w-3xl text-balance sm:mx-auto">
            {heading}
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-muted-foreground sm:mx-auto sm:text-balance">
            {body}
          </p>
          <Link href={link.href} className={`mt-6 ${QUIET_BUTTON}`}>
            {link.label}
          </Link>
        </div>

        {/* Four outlined cards rather than one tiled grid: the perk lists run
            to different lengths, and separate surfaces let each one end where
            it ends instead of stretching the whole row to the longest.

            Each one carries /pricing's own aurora wash, from the shared values
            in plan-wash.ts — the four cards here and the table there are the
            same object and were being drawn two different ways, which in dark
            left this block as flat outlines on the near-black while the table
            had a lit top edge. The three ordinary plans take the neutral wash;
            Every card takes the same hairline, the recommended one included.
            Its tinted top edge (.plan-edge-brand, dark only) is gone too: a
            blue-lit border on one of four otherwise identical outlines was the
            only colour in the block, and it read as the card being in a state
            rather than as the plan being the suggested one. What marks the
            recommended plan is its filled button. /pricing still runs the
            class and plan-wash.ts is untouched, so that page is unchanged. */}
        <div className="mt-12 grid gap-4 min-[560px]:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              // bg-card, the ground every other pricing card on the site
              // already stands on. These had none at all — a hairline around
              // nothing — so in dark they were the page showing through four
              // outlines rather than four objects sitting on it. /pricing's
              // table has always used it; this block simply never got it.
              //
              // The token, so each theme answers for itself: dark lifts to
              // #151515 off a #0a0a0a page, which is the step that makes a card
              // a card. In light --card is #ffffff on a white page, so nothing
              // moves there — correct, because on white the hairline already
              // draws the box and a tint would be a second way of saying it.
              // Dark now takes --surface, the panels' grey, and drops the
              // outline: on a filled card the hairline was a second edge.
              className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-6 [[data-theme=dark]_&]:border-transparent [[data-theme=dark]_&]:bg-[var(--surface)]"
            >
              {/* No wash. Every card carried a grey one fading out by 120px,
                  which at this block's card height sat behind the plan name
                  and the price and read as the top of the card being a shade
                  dirtier than the rest of it rather than as a mark on it. A
                  flat card and a hairline is the whole object; what separates
                  the recommended plan is the filled button, which is the thing
                  the reader is being pointed at anyway.

                  /pricing's own table is untouched and still runs both washes
                  — the shared values in plan-wash.ts stay as they are. */}
              <h3 className="text-lg">{tier.name}</h3>
              {/* THE CADENCE RIDES THE PRICE rather than sitting on its own
                  line under it. A figure and the terms it is quoted on are one
                  statement — "$29 / per month" is how a price is written — and
                  on its own line the cadence took a third step down the card
                  for something that cannot be read without the number above it
                  anyway.

                  items-baseline, so the small grey sits ON the price's
                  baseline rather than being centred against a 30px line box
                  and floating half a cap height high. flex-wrap is the
                  backstop: every cadence here fits beside its price even in a
                  phone's full-measure card, but a longer one would drop to its
                  own line instead of pushing the card open. */}
              <p className="mt-2 flex flex-wrap items-baseline gap-x-1.5 text-3xl leading-none">
                {tier.price}
                <span className="text-xs text-muted-foreground">
                  / {tier.cadence}
                </span>
              </p>

              {/* TIGHTER ON A PHONE. Stacked one-up, each card runs the full
                  measure and these steps are read as vertical air rather than
                  as separation — four cards of it is a lot of scrolling past
                  nothing. The steps still rank the same way, they are just
                  one notch down until there are columns to breathe into. */}
              {/* The /pricing cards' dotted rule, parting name and price
                  from the list. */}
              <div aria-hidden className={`mt-5 h-px sm:mt-6 ${DOTTED_RULE}`} />
              <p className="mt-5 text-sm text-muted-foreground sm:mt-6">
                {tier.perksLabel}
              </p>
              <ul className="mb-6 mt-3 space-y-2 text-sm sm:mb-8">
                {tier.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2">
                    <span className="mt-0.5">
                      <CheckIcon />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>

              {/* mt-auto floors the button, so the four line up across the row
                  however long each perk list runs. */}
              {/* The unrecommended plans take the site's standard secondary,
                  transparent over the card. The recommended one keeps the
                  filled button: inside the frame it is the one solid mark
                  against a white card, where an outline would have gone soft. */}
              <a
                href={tier.href}
                className={`mt-auto rounded-full px-4 py-1.5 text-center text-sm ${
                  tier.recommended
                    ? "border border-transparent bg-foreground text-background transition-opacity hover:opacity-90 [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900"
                    : "border border-foreground/20 bg-transparent text-foreground transition-colors hover:bg-foreground/5 [[data-theme=dark]_&]:border-white/25"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        {aside ? (
          // Same ground as the four cards above it. It is the fifth plan in
          // everything but position, so a plain outline here while they sat on
          // a card would have made it look like a footnote about them rather
          // than one of them.
          <div className="mt-4 flex flex-col items-start gap-4 rounded-2xl border border-border bg-card p-6 text-left sm:flex-row sm:items-center sm:justify-between [[data-theme=dark]_&]:border-transparent [[data-theme=dark]_&]:bg-[var(--surface)]">
            <div>
              <h3 className="text-lg">{aside.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{aside.line}</p>
            </div>
            <a
              href={aside.cta.href}
              className="w-full shrink-0 rounded-full border border-foreground/20 bg-transparent px-4 py-1.5 text-center text-sm text-foreground transition-colors hover:bg-foreground/5 sm:w-auto [[data-theme=dark]_&]:border-white/25"
            >
              {aside.cta.label}
            </a>
          </div>
        ) : null}
      </Reveal>
    </section>
  );
}
