import type { Metadata } from "next";
import Link from "next/link";
import { GridDivider, GridRails } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";
import { VisualSlot } from "@/components/ui/visual-slot";
import { FAQ, type FAQEntry } from "@/components/home/faq";
import { PartnerApplyForm } from "@/components/partner-program/partner-apply-form";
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

const DEMO_LINK = "Looking for someone to build your Assembly? Book a demo";

/** Section 2 — three verticals, each a card with a UI mockup (V2). */
const BUILD_CARDS = [
  {
    title: "Financial professionals",
    body: "A client dashboard with stages, documents, and key dates.",
  },
  {
    title: "Accountants",
    body: "Onboarding and document collection built around each engagement.",
  },
  {
    title: "Healthcare practices",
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

/** Section 4 — what you earn. Text-only cards, then one supporting line. */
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
    body: "On top, 20% of what each client you bring pays Assembly in their first year.",
  },
];

/**
 * Section 6 — the verified-partners rail (V5). One card template filled from
 * this list; adding or removing a partner is a list edit, not a design change.
 *
 * Held per the brief: Alto Buro stays switched off (`active: false`) until
 * customer marketing clears the story and card. Logos and website URLs are
 * pending Marlon's sign-off, so the logo box falls back to a wordmark and the
 * "Visit website" link only renders once a `website` is set. Where the list
 * finally lives (for example a Contentful collection, like the template pages)
 * is the Web lead's call before build.
 */
const PARTNERS: {
  name: string;
  line: string;
  website: string | null;
  active: boolean;
}[] = [
  {
    name: "Alto Buro",
    line: "Branded dashboards and custom apps for financial professionals, built and maintained on Assembly.",
    website: null,
    active: false,
  },
  {
    name: "G&H Automation",
    line: "Sets up and runs client experiences and automations for businesses.",
    website: null,
    active: true,
  },
  {
    name: "Copper City Marketing",
    line: "Digital marketing agency for SEO, search ads, and social media.",
    website: null,
    active: true,
  },
  {
    name: "Outside",
    line: "Design and technology studio in Nepal that builds custom apps on Assembly.",
    website: null,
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
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-x-16">
            <div className="lg:col-start-1 lg:row-start-1">
              <p className="mb-4 text-sm text-muted-foreground">
                Assembly partners
              </p>
              <h1 className="type-display max-w-[30ch] text-balance">
                Build client experiences{" "}
                <span className="text-muted-foreground">
                  for the businesses you serve
                </span>
              </h1>
            </div>
            <p className="type-lead max-w-[34rem] text-pretty text-muted-foreground lg:col-start-2 lg:row-start-1 lg:pt-2">
              Set up and build Assembly for your clients, charge for the work,
              and keep it running. Assembly hosts and secures every app, so you
              never run servers.
            </p>
            <div className="lg:col-start-1 lg:row-start-2">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#apply"
                  className="w-full rounded-lg bg-foreground px-5 py-3 text-center text-sm text-background transition-opacity hover:opacity-90 sm:w-auto sm:py-2.5"
                >
                  Apply
                </a>
                <a
                  href={DEMO_URL}
                  className="text-sm text-muted-foreground underline decoration-1 underline-offset-2 transition-colors hover:text-foreground"
                >
                  {DEMO_LINK}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 md:mt-16">
            <VisualSlot
              label="V1 — hero"
              description="A workspace switcher for partner Tallgrass Studio listing three client workspaces, each with its own logo: Ledgerline Accounting and Advisory, Brandmages, Fieldstone Advisory. Behind it, Ledgerline's client experience at portal.ledgerline.com. Static. (Partner name Tallgrass Studio is pending Vivienne.)"
              ratio="16 / 10"
            />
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
                Work you can sell{" "}
                <span className="text-muted-foreground">to every client</span>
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
                  className="flex flex-col rounded-3xl bg-[var(--surface)] p-6 md:p-8"
                >
                  <VisualSlot
                    label={`V2 — ${card.title}`}
                    description={`UI mockup for ${card.title.toLowerCase()}: ${card.body}`}
                    ratio="4 / 3"
                  />
                  <h3 className="mt-6 text-base leading-snug">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {card.body}
                  </p>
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
              <h2 className="type-h2 max-w-2xl text-balance">
                White-labeled for each client,{" "}
                <span className="text-muted-foreground">then handed off</span>
              </h2>
              <p className="max-w-xl text-muted-foreground md:mt-2">
                Every client gets a client experience in their own brand, on
                their own domain. Assembly stays in the background.
              </p>
            </div>
            <div className="mt-12 grid gap-10 md:mt-14 md:grid-cols-2 md:items-start md:gap-12">
              <ol className="flex flex-col">
                {HOW_IT_WORKS.map((row, i) => (
                  <li
                    key={row.name}
                    className="flex gap-4 border-t border-foreground/10 py-5 first:border-t-0 first:pt-0"
                  >
                    <span className="mt-0.5 text-sm text-muted-foreground tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-base leading-snug">{row.name}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {row.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <VisualSlot
                label="V3 — handoff"
                description="A workspace settings row 'Owner: Tallgrass Studio' changing to 'Owner: Ledgerline Accounting and Advisory', with Tallgrass Studio listed below as a team member. Static."
                ratio="4 / 3"
              />
            </div>
            {/* Resources line. Support link held: the Web lead decides it before build. */}
            <p className="mt-10 text-sm text-muted-foreground md:mt-12">
              <Link
                href="/docs/getting-started/welcome"
                className="underline decoration-1 underline-offset-2 transition-colors hover:text-foreground"
              >
                Docs
              </Link>
              {" · "}
              <Link
                href="/docs/api-reference/introduction"
                className="underline decoration-1 underline-offset-2 transition-colors hover:text-foreground"
              >
                API reference
              </Link>
            </p>
          </Reveal>
        </section>
        <GridDivider />

        {/* 4. What you earn (W13, text only). Three cards, then a supporting line. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <h2 className="type-h2 max-w-2xl text-balance">
                Charge for the work.{" "}
                <span className="text-muted-foreground">Earn on top.</span>
              </h2>
              <p className="max-w-xl text-muted-foreground md:mt-2">
                You set the price for every build and every month of upkeep.
                Assembly adds 20% of what each client pays us in their first
                year.
              </p>
            </div>
            <div className="mt-12 grid gap-4 md:mt-14 md:gap-5 lg:grid-cols-3">
              {EARN_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col rounded-3xl bg-[var(--surface)] p-6 md:p-8"
                >
                  <h3 className="text-base leading-snug">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm text-muted-foreground">
              Partners also get a free sandbox workspace and early access to new
              features.
            </p>
          </Reveal>
        </section>
        <GridDivider />

        {/* 5. Partner story (W9). Held empty: the Alto Buro story, name, logo,
            and card need customer marketing's sign-off with Antonio's
            permission. Build the empty card; copy follows the story. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <VisualSlot
              label="V4 — partner story"
              description="Customer story card (no stat cards): 'How Alto Buro builds for financial professionals'. Held empty — pending customer marketing sign-off and Antonio's permission. Copy follows the story."
              ratio="16 / 9"
            />
          </Reveal>
        </section>
        <GridDivider />
      </div>

      <div className="relative">
        <GridRails />

        {/* 6. Verified partners (W4 rail, V5). One card template, filled from the
            list. Alto Buro is held off until sign-off, so the rail shows the
            cleared partners. */}
        <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="mx-auto max-w-[1200px]">
              <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
                <h2 className="type-h2 max-w-2xl text-balance">
                  Verified partners{" "}
                  <span className="text-muted-foreground">
                    building on Assembly
                  </span>
                </h2>
                <p className="max-w-xl text-muted-foreground md:mt-2">
                  Agencies and developers we&rsquo;ve reviewed, already setting
                  up and building Assembly for their clients.
                </p>
              </div>
            </div>
            {partners.length > 0 ? (
              <ul className="mt-12 grid gap-4 md:mt-14 md:gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {partners.map((partner) => (
                  <li
                    key={partner.name}
                    className="flex flex-col rounded-3xl bg-[var(--surface)] p-6"
                  >
                    <span className="self-start rounded-full border border-foreground/15 px-2.5 py-1 text-xs text-muted-foreground">
                      Verified partner
                    </span>
                    {/* Fixed logo box; a missing logo shows the name as a wordmark. */}
                    <div className="mt-5 flex h-16 w-40 items-center justify-start">
                      <span className="text-base text-foreground">
                        {partner.name}
                      </span>
                    </div>
                    <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {partner.line}
                    </p>
                    {partner.website ? (
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 text-sm text-foreground underline decoration-1 underline-offset-2 transition-colors hover:text-muted-foreground"
                      >
                        Visit website
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="mt-10 text-sm text-muted-foreground md:mt-12">
              <a
                href={DEMO_URL}
                className="underline decoration-1 underline-offset-2 transition-colors hover:text-foreground"
              >
                {DEMO_LINK}
              </a>
            </p>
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
                Apply to become{" "}
                <span className="text-muted-foreground">
                  an Assembly partner
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Tell us what you build. We reply within a week. You&rsquo;ll need
                at least one business on Assembly to join.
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
          heading={
            <>
              What partners ask{" "}
              <span className="text-muted-foreground">before applying</span>
            </>
          }
          items={PARTNER_FAQS}
          variant="divided"
          dottedRules
          compactQuestions
        />
        <GridDivider fullBleed />
      </div>
    </>
  );
}
