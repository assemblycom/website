import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { GridDivider, GridRails } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";
import { VisualSlot } from "@/components/ui/visual-slot";
import { FAQ, type FAQEntry } from "@/components/home/faq";
import {
  AccountantEngagementsVisual,
  FinancialClientsVisual,
  HealthcarePatientsVisual,
} from "@/components/partner-program/build-card-visuals";
import { PartnerApplyForm } from "@/components/partner-program/partner-apply-form";
import { PartnerHeroVisual } from "@/components/partner-program/partner-hero-visual";
import { PartnerEarnTour } from "@/components/partner-program/partner-earn-visuals";
import { PartnerStepsVisual } from "@/components/partner-program/partner-steps-visual";
import { serializeJsonLd } from "@/lib/json-ld";
import { DEMO_URL } from "@/lib/constants";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.partnerProgram);

/**
 * /partner-program — the Assembly Partners landing page (MAR-1087).
 *
 * FIRST PASS (v1), structure only. Every product shot (V1–V5) is a titled
 * VisualSlot holding its proportions until the frames are made; the sections,
 * final copy, the application form, and the verified-partners rail are the
 * structure this PR lands. Items the brief marks undecided or pending sign-off
 * are held, not invented — see the notes at each one.
 *
 * Two-tone headings, per the brief: the text before the slash is the primary
 * tone and the text after it the secondary (muted) tone, on one line.
 *
 * Slug: the Linear issue names /partner-program as the target; the Notion brief
 * says /partners. Built at /partner-program per the issue, with /experts and
 * /experts-program redirected here (src/lib/redirects.ts). Confirm before launch.
 */

const DEMO_LINK = "Book a demo";

/** Section 2 — three verticals, each a card with a UI mockup (V2). */
const BUILD_CARDS: { title: string; body: string; Visual?: () => ReactNode }[] =
  [
    {
      title: "Financial professionals",
      Visual: FinancialClientsVisual,
      body: "A client dashboard with stages, documents, and key dates.",
    },
    {
      title: "Accountants",
      Visual: AccountantEngagementsVisual,
      body: "Onboarding and document collection built around each engagement.",
    },
    {
      title: "Healthcare practices",
      Visual: HealthcarePatientsVisual,
      body: "Intake forms and secure messaging for every patient.",
    },
  ];

/** Section 3 — the four steps, in the brief's wording. */
const HOW_IT_WORKS = [
  {
    name: "Set up",
    body: "Create a workspace for each client and manage them all from your account.",
  },
  {
    name: "Build",
    body: "Use templates, the AI app builder, or the API to build what they need.",
  },
  {
    name: "Hand off",
    body: "Transfer ownership to your client, who pays Assembly's flat fee.",
  },
  {
    name: "Maintain",
    body: "Stay on for upkeep and new apps, billed by you.",
  },
];

/** Section 4 — what you earn. The legend under the cycling visual. */
const EARN_CARDS = [
  {
    title: "Custom builds",
    body: "Price each project your way, from setup to custom apps.",
  },
  {
    title: "Monthly retainers",
    body: "Add your own recurring fee for upkeep and new requests.",
  },
  {
    title: "20% from Assembly",
    body: "Assembly gives you 20% of what each client you bring pays in the first year.",
  },
];

/**
 * Section 6 — the verified-partners rail (V5). One card template filled from
 * this list; adding or removing a partner is a list edit, not a design change.
 *
 * A partner without a logo falls back to a muted tile, and the "Visit
 * website" link only renders once a `website` is set. Where the list
 * finally lives (for example a Contentful collection, like the template pages)
 * is the Web lead's call before build.
 */
const PARTNERS: {
  name: string;
  line: string;
  website: string | null;
  /** Square logo under /public; a muted tile stands in until one is supplied. */
  logo: string | null;
  /** A one-colour black logo, drawn light grey on the dark tile. */
  logoMonochrome?: boolean;
  active: boolean;
}[] = [
  {
    name: "Alto Buro",
    line: "Branded dashboards and custom apps for financial professionals.",
    website: "https://altoburo.com",
    logo: "/images/customers/alto-buro-logo-mask.png",
    logoMonochrome: true,
    active: true,
  },
  {
    name: "G&H Automation",
    line: "Sets up and runs client experiences and automations for businesses.",
    website: "https://www.gnhautomation.com",
    logo: "/images/partners/gh-automation-mark.png",
    active: true,
  },
  {
    name: "Copper City Marketing",
    line: "Digital marketing agency for SEO, search ads, and social media.",
    website: "https://coppercitymarketing.com",
    logo: "/images/partners/copper-city.svg",
    active: true,
  },
  {
    name: "Outside",
    line: "Design and technology studio in Nepal that builds custom apps on Assembly.",
    website: "https://outside.studio",
    logo: "/images/partners/outside.svg",
    logoMonochrome: true,
    active: true,
  },
];

/** Section 8 — FAQ, in the brief's order and wording. */
const PARTNER_FAQS: FAQEntry[] = [
  {
    question: "Do I need to code?",
    answer:
      "No. Templates and the AI app builder cover most projects. The API is there when you want to write code.",
  },
  {
    question: "Who pays for Assembly, me or my client?",
    answer:
      "Usually your client pays Assembly's flat fee once you hand off the workspace. You bill them separately for your work.",
  },
  {
    question: "Can I manage several client workspaces?",
    answer:
      "Yes. Create and manage a workspace for each client from your account.",
  },
  {
    question: "Can I hand a workspace over to my client?",
    answer:
      "Yes. Transfer ownership when you hand off, and stay on as a team member for upkeep.",
  },
  {
    question: "How do I earn the 20%?",
    answer:
      "When a client you bring moves to a paid plan, you earn 20% of what they pay Assembly in their first year, including later upgrades.",
  },
  {
    question: "Who can apply?",
    answer:
      "Consultants, developers, and agencies who have helped at least one business run on Assembly.",
  },
  {
    question: "How is this different from the affiliate program?",
    shortQuestion: "How is this different from affiliates?",
    answer:
      "Affiliates share Assembly with an audience. Partners build Assembly for clients. Have an audience instead? See the affiliate program.",
    links: [
      { label: "See the affiliate program", href: "/affiliates-program" },
    ],
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PARTNER_FAQS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function PartnerProgramPage() {
  const partners = PARTNERS.filter((partner) => partner.active);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(FAQ_SCHEMA) }}
      />

      {/* 1. Hero (W1 split). Eyebrow, two-tone headline, lead, Apply, demo link,
          then the hero shot (V1). */}
      <section className="pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          {/* Centred while stacked and left-aligned once split, like the homepage
              hero. */}
          <div className="grid gap-8 text-center lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-x-16 lg:text-left">
            <div className="lg:col-start-1 lg:row-start-1">
              <h1 className="type-display mx-auto max-w-[20ch] text-balance lg:mx-0 lg:max-w-[30ch]">
                Build for the businesses you serve
              </h1>
            </div>
            <p className="type-lead mx-auto max-w-[34rem] text-balance text-muted-foreground lg:mx-0 lg:text-pretty lg:col-start-2 lg:row-start-1 lg:pt-2">
              Set up and build Assembly for your clients, charge for the work,
              and keep it running. Assembly hosts and secures every app, so you
              never run servers.
            </p>
            <div className="lg:col-start-1 lg:row-start-2">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
                <a
                  href="#apply"
                  className="w-full whitespace-nowrap rounded-full border border-transparent bg-foreground px-4 py-3 sm:py-1.5 text-center text-sm text-background transition-opacity hover:opacity-90 sm:w-auto [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900"
                >
                  Apply
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 md:mt-16">
            <PartnerHeroVisual />
          </div>
        </div>
      </section>

      <div className="relative">
        <GridRails />
        <GridDivider fullBleed />

        {/* 2. What you can build (W13). Three cards with UI mockups (V2). */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <h2 className="type-h2 max-w-2xl text-balance">
                Work you can sell
                <br />
                to every client
              </h2>
              <p className="max-w-xl text-muted-foreground md:mt-2">
                Branded client experiences, custom apps built with the AI app
                builder or the API, and the integrations that tie them together.
              </p>
            </div>
            <div className="mt-12 grid gap-4 md:mt-14 md:gap-5 lg:grid-cols-3">
              {BUILD_CARDS.map((card) => (
                <div
                  key={card.title}
                  // One column until lg, where a full-width card would stretch
                  // the mock past the size it's drawn for; from md the text
                  // sits beside it, with the picture on the right so mocks
                  // that bleed still run off the card's edge.
                  className="group flex flex-col overflow-hidden rounded-3xl bg-[var(--surface)] p-6 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:items-center md:gap-10 md:p-8 lg:flex lg:items-stretch lg:gap-0"
                >
                  <div className="min-w-0 md:order-2 lg:order-none">
                    {card.Visual ? (
                      <card.Visual />
                    ) : (
                      <VisualSlot
                        label={`V2 — ${card.title}`}
                        description={`UI mockup for ${card.title.toLowerCase()}: ${card.body}`}
                        ratio="4 / 3"
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="mt-6 text-base leading-snug md:mt-0 lg:mt-6">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {card.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 3. How it works (W18). Four list rows, visual on the right (V3),
            then one resources line. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <div>
                <h2 className="type-h2 max-w-2xl text-balance">
                  White-labeled for each client, then handed off
                </h2>
                {/* Section CTA sits under the title. Support link held: the Web
                    lead decides it before build. */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/docs/getting-started/welcome"
                    className="rounded-full border border-transparent bg-foreground px-4 py-1.5 text-sm text-background transition-opacity hover:opacity-90 [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900"
                  >
                    Docs
                  </Link>
                  <Link
                    href="/docs/api-reference/introduction"
                    className="rounded-full border border-foreground/[0.03] bg-foreground/[0.05] px-4 py-1.5 text-sm text-foreground transition-colors hover:bg-foreground/[0.08] [[data-theme=dark]_&]:border-white/25 [[data-theme=dark]_&]:hover:bg-white/5 [[data-theme=dark]_&]:bg-transparent"
                  >
                    API reference
                  </Link>
                </div>
              </div>
              <p className="max-w-xl text-muted-foreground md:mt-2">
                Every client gets a client experience in their own brand, on
                their own domain. Assembly stays in the background.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-border md:mt-14 md:grid-cols-2 md:items-stretch [[data-theme=dark]_&]:border-white/15">
              <ol className="flex flex-col p-6 md:p-8 md:pr-10">
                {HOW_IT_WORKS.map((row) => (
                  <li
                    key={row.name}
                    className="border-t border-foreground/10 py-5 first:border-t-0 first:pt-0 last:pb-0"
                  >
                    <h3 className="text-base leading-snug">{row.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {row.body}
                    </p>
                  </li>
                ))}
              </ol>
              {/* Picture first on phones, beside the steps from md. */}
              <div className="order-first flex md:order-none">
                <PartnerStepsVisual />
              </div>
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 4. What you earn (W13). One visual that cycles through the three cards. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <h2 className="type-h2 max-w-2xl text-balance">
                Charge for the work,
                <br />
                earn on top
              </h2>
              <p className="max-w-xl text-muted-foreground md:mt-2">
                You set the price for clients. Assembly gives you a first-year
                revenue sharing commission for each client you bring in.
                Partners also get a free sandbox workspace and early access to
                new features.
              </p>
            </div>
            <div className="mt-12 md:mt-14">
              <PartnerEarnTour cards={EARN_CARDS} />
            </div>
          </Reveal>
        </section>
        <GridDivider />
      </div>

      <div className="relative">
        <GridRails />

        {/* 6. Verified partners (W4 rail, V5). One card template, filled from the
            list. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <div>
                <h2 className="type-h2 max-w-2xl text-balance">
                  Verified partners building on Assembly
                </h2>
                <div className="mt-6">
                  <a
                    href={DEMO_URL}
                    className="inline-block rounded-full border border-transparent bg-foreground px-4 py-1.5 text-center text-sm text-background transition-opacity hover:opacity-90 [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900"
                  >
                    {DEMO_LINK}
                  </a>
                </div>
              </div>
              <p className="max-w-xl text-muted-foreground md:mt-2">
                Agencies and developers we&rsquo;ve reviewed, already setting up
                and building Assembly for their clients.
              </p>
            </div>
            {partners.length > 0 ? (
              // A box on phones, like the steps above it; open rows between
              // rules from md.
              <ul className="mt-12 overflow-hidden rounded-2xl border border-border md:-mx-4 md:mt-14 md:rounded-none md:border-x-0 md:border-b-0 [[data-theme=dark]_&]:border-white/15">
                {partners.map((partner) => (
                  <li
                    key={partner.name}
                    className="group relative grid grid-cols-1 gap-4 border-b border-border px-5 py-6 transition-colors hover:bg-muted md:px-4 [[data-theme=dark]_&]:hover:bg-white/[0.06] last:border-b-0 md:grid-cols-[minmax(0,280px)_minmax(0,1fr)_auto] md:last:border-b md:items-center md:gap-12 [[data-theme=dark]_&]:border-white/15"
                  >
                    {/* Logo (or its placeholder) + name. The tile is white in
                        light mode and the placeholder's grey in dark, so logos
                        are kept on transparent grounds. */}
                    <div className="flex items-center gap-4">
                      {partner.logo ? (
                        <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-black/[0.06] [[data-theme=dark]_&]:bg-white/10 [[data-theme=dark]_&]:ring-white/10">
                          <Image
                            src={partner.logo}
                            alt={`${partner.name} logo`}
                            width={36}
                            height={36}
                            className={`object-contain ${
                              partner.logoMonochrome
                                ? "[[data-theme=dark]_&]:opacity-85 [[data-theme=dark]_&]:invert"
                                : ""
                            }`}
                          />
                        </span>
                      ) : (
                        <span className="size-12 shrink-0 rounded-lg bg-muted [[data-theme=dark]_&]:bg-white/10" />
                      )}
                      <div className="min-w-0">
                        {/* The name's link is stretched over the whole row, so
                            the card itself opens the partner's site. */}
                        {partner.website ? (
                          <a
                            href={partner.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-base text-foreground after:absolute after:inset-0"
                          >
                            {partner.name}
                          </a>
                        ) : (
                          <span className="block text-base text-foreground">
                            {partner.name}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {partner.line}
                    </p>
                    <span className="hidden items-center justify-self-start rounded-sm bg-muted px-2.5 py-1 text-xs uppercase leading-none tracking-[0.06em] whitespace-nowrap text-muted-foreground transition-colors [font-family:var(--font-diatype-mono),ui-monospace,monospace] group-hover:bg-background md:inline-flex md:justify-self-end [[data-theme=dark]_&]:bg-white/[0.06]">
                      Verified partner
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
          </Reveal>
        </section>
        <GridDivider />
      </div>

      <div className="relative">
        <GridRails />

        {/* 7. Apply (N2 form on a W11-style band). The close of the page. */}
        <section id="apply" className="scroll-mt-24">
          <div className="mx-auto max-w-[640px] px-6 py-16 md:py-24">
            <Reveal>
              <h2 className="type-h2 text-balance">
                Apply to become an Assembly partner
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Tell us what you build. We reply within a week. You&rsquo;ll
                need at least one business on Assembly to join.
              </p>
              <div className="mt-10">
                <PartnerApplyForm />
              </div>
            </Reveal>
          </div>
        </section>
        <GridDivider fullBleed />
      </div>

      <div className="relative">
        <GridRails />
        {/* 8. FAQ (W10 accordion). */}
        <FAQ
          heading="What partners ask before applying"
          items={PARTNER_FAQS}
          variant="divided"
          dottedRules
          compactQuestions
          // A phone has no hover, so the rows drop the inset that gives the
          // hover plate its air: questions run the full width and line up
          // with the heading.
          listClassName="max-sm:[&_button]:gap-4 max-sm:[&_button]:px-0 max-sm:[&_.pl-3]:px-0"
        />
        <GridDivider fullBleed />
      </div>
    </>
  );
}
