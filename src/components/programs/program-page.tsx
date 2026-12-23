import Image from "next/image";
import type { ReactNode } from "react";
import { GRAIN } from "@/components/comparison/brand-panel";
import { FAQ, type FAQEntry } from "@/components/home/faq";
import { GridDivider, GridRails } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";

/**
 * The affiliate program page, laid out in the partner page's language: a
 * centred hero, who it's for as photo cards, the steps in an outlined box
 * beside a visual, the questions, then a closing call to apply. Kept as a
 * component with the copy passed in so a second program can reuse the shape.
 */

const PRIMARY_BUTTON =
  "inline-block w-full whitespace-nowrap rounded-full border border-transparent bg-foreground px-4 py-3 sm:py-1.5 text-center text-sm text-background transition-opacity hover:opacity-90 sm:w-auto [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900";

const SECONDARY_BUTTON =
  "inline-block w-full whitespace-nowrap rounded-full border border-foreground/20 bg-transparent px-4 py-3 sm:py-1.5 text-center text-sm text-foreground transition-colors hover:bg-foreground/5 sm:w-auto";

export interface ProgramCategory {
  title: string;
  description: string;
  /** A photo for the card, under /public. */
  image: string;
}

export interface ProgramStep {
  title: string;
  description: string;
}

export interface ProgramAction {
  label: string;
  href: string;
  /** Off-site (PartnerStack, the old marketing site) — opens in a new tab. */
  external?: boolean;
}

function ActionLink({ action }: { action: ProgramAction }) {
  return (
    <a
      href={action.href}
      {...(action.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={PRIMARY_BUTTON}
    >
      {action.label}
    </a>
  );
}

export function ProgramPage({
  title,
  lede,
  action,
  categoriesHeading,
  categoriesLede,
  categories,
  stepsHeading,
  stepsLede,
  steps,
  stepsVisual,
  closingHeading,
  closingLede,
  closingSecondary,
  faqHeading,
  faqs,
}: {
  title: string;
  lede: string;
  action: ProgramAction;
  categoriesHeading: string;
  categoriesLede?: string;
  categories: ProgramCategory[];
  stepsHeading: string;
  stepsLede?: string;
  steps: ProgramStep[];
  stepsVisual?: ReactNode;
  /** Pass a fragment with a <br /> to set the break. */
  closingHeading: ReactNode;
  closingLede: ReactNode;
  /** The outline action beside Apply in the close. */
  closingSecondary?: { label: string; href: string };
  faqHeading?: string;
  faqs: FAQEntry[];
}) {
  return (
    <>
      {/* Centred lede, the shape the Security and Brand pages open with. */}
      <section className="px-6 pb-16 pt-24 text-center md:pb-24 md:pt-32">
        <div className="mx-auto max-w-3xl">
          <h1 className="type-display text-balance">{title}</h1>
          <p className="type-lead mx-auto mt-6 max-w-2xl text-pretty text-muted-foreground">
            {lede}
          </p>
          <div className="mx-auto mt-8 flex max-w-xs justify-center sm:max-w-none">
            <ActionLink action={action} />
          </div>
        </div>
      </section>

      <div className="relative">
        <GridRails />
        <GridDivider fullBleed />

        {/* Who it's for: heading and a line over four cards. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <h2 className="type-h2 max-w-2xl text-balance">
                {categoriesHeading}
              </h2>
              {categoriesLede ? (
                <p className="text-muted-foreground md:mt-2 md:max-w-xl">
                  {categoriesLede}
                </p>
              ) : null}
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-14 md:gap-5 lg:grid-cols-4">
              {categories.map((category) => (
                <div key={category.title} className="flex flex-col">
                  <div className="relative aspect-square overflow-hidden rounded-3xl bg-[var(--surface)]">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                      quality={90}
                      className="object-cover"
                    />
                    {/* The site's shared grain, kept faint, so photos from
                        different shoots sit together as one set. */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay"
                      style={{ backgroundImage: GRAIN }}
                    />
                  </div>
                  <h3 className="mt-5 text-base leading-snug">
                    {category.title}
                  </h3>
                  {/* Capped and balanced where cards sit side by side, so every
                      description sets as two even lines and the row stays
                      level; a phone's single column runs full width. */}
                  <p className="mt-2 text-sm sm:max-w-[29ch] sm:text-balance leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* How it works: the partner page's outlined box, steps as a ruled list
            on the left and the visual bleeding to the box's edges on the right. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <h2 className="type-h2 max-w-2xl text-balance">{stepsHeading}</h2>
              {stepsLede ? (
                <p className="text-muted-foreground md:mt-2 md:max-w-xl">
                  {stepsLede}
                </p>
              ) : null}
            </div>
            <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-border md:mt-14 md:grid-cols-2 md:items-stretch [[data-theme=dark]_&]:border-white/15">
              <ol className="flex flex-col p-6 md:p-8 md:pr-10">
                {steps.map((step) => (
                  <li
                    key={step.title}
                    className="border-t border-foreground/10 py-5 first:border-t-0 first:pt-0 last:pb-0"
                  >
                    <h3 className="text-base leading-snug">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
              {/* Picture first on phones, beside the steps from md. */}
              {stepsVisual ? (
                <div className="order-first flex md:order-none">
                  {stepsVisual}
                </div>
              ) : null}
            </div>
          </Reveal>
        </section>
        <GridDivider fullBleed />
      </div>

      <div className="relative">
        <GridRails />
        <FAQ
          heading={faqHeading}
          items={faqs}
          variant="divided"
          dottedRules
          compactQuestions
          // A phone has no hover, so the rows drop the inset that gives the
          // hover plate its air: questions run the full width and line up
          // with the heading.
          listClassName="max-sm:[&_button]:gap-4 max-sm:[&_button]:px-0 max-sm:[&_.pl-3]:px-0"
        />
        <GridDivider />
        {/* The close, centred. Built here rather than with the shared CTA so
            the heading, line and buttons sit as one tight group. */}
        <section className="px-6 py-16 text-center md:py-24">
          <h2 className="type-h2 text-balance">{closingHeading}</h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
            {closingLede}
          </p>
          <div className="mx-auto mt-8 flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <ActionLink action={action} />
            {closingSecondary ? (
              <a href={closingSecondary.href} className={SECONDARY_BUTTON}>
                {closingSecondary.label}
              </a>
            ) : null}
          </div>
        </section>
        <GridDivider fullBleed />
      </div>
    </>
  );
}
