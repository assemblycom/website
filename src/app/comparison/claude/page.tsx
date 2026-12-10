import type { Metadata } from "next";
import { GridDivider, GridRails } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";
import { FAQ, type FAQEntry } from "@/components/home/faq";
import { CTA } from "@/components/home/cta";
import { FeatureMatrix } from "@/components/comparison/feature-matrix";
import type { ComparisonRow } from "@/lib/comparisons";
import {
  ArtifactMock,
  ClaudeHeroVisual,
  ImportAppMock,
  ModelPlanVisual,
  PromptMock,
  TwoTone,
} from "@/components/comparison/claude-visuals";
import { DEMO_URL, SIGNUP_URL } from "@/lib/constants";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.vsClaude);

/**
 * /comparison/claude (MAR-1086) — for owners and operators of service businesses
 * who built, or started building, an app in Claude and now want clients to use
 * it. The argument: Assembly is where that app goes live for clients, whether
 * brought from Claude or built in Assembly with Claude models.
 *
 * Built from the Notion design-and-copy brief: seven sections, final copy,
 * reusing the Lovable comparison page's components (split hero, feature matrix,
 * plan mockup, FAQ, CTA band) with Claude-specific labels. Nothing is net new on
 * the product side. Claude is named only in text, never by its logo.
 *
 * Two-tone headings carry the brief's " / " convention (see TwoTone): the text
 * after the slash is the muted tone. The primary CTA is Get started free; the
 * secondary is Book a demo.
 *
 * One claim is pending: the artifact embed path in "Bring it from Claude" card 2
 * needs Product's sign-off before the page ships. The Claude facts in the
 * comparison and FAQ were verified 2026-12-04 and should be re-checked the week
 * the page ships, with the table caption date updated to match.
 */

// The hero's buttons, inline rather than from the CTA band's exported class so
// the page carries no dependency on constants added elsewhere.
const HERO_PRIMARY =
  "w-full rounded-full border border-transparent bg-foreground px-5 py-3 text-center text-sm text-background transition-opacity hover:opacity-90 sm:w-auto sm:py-2.5";
const HERO_SECONDARY =
  "w-full rounded-full border border-foreground/20 bg-transparent px-5 py-3 text-center text-sm text-foreground transition-colors hover:bg-foreground/5 sm:w-auto sm:py-2.5 [[data-theme=dark]_&]:border-white/25";

/** Section 2 — where each tool fits. Two cards, the brief's words. */
const WHERE_EACH_FITS: { tool: string; body: string }[] = [
  {
    tool: "Claude",
    body: "Explore ideas, prototype fast, and build tools for you and your team.",
  },
  {
    tool: "Assembly",
    body: "Run apps your clients sign in to, with your brand and your contacts and companies behind them.",
  },
];

/** Section 3 — bring it from Claude. Three feature cards with UI mockups. */
const BRING_CARDS: { title: string; body: string; mock: React.ReactNode }[] = [
  {
    title: "Import an app",
    body: "Built it in Claude Code? Bring it in, and Assembly rebuilds it on the platform.",
    mock: <ImportAppMock />,
  },
  {
    title: "Rebuild an artifact",
    body: "Embed a Claude artifact, or rebuild it in the AI app builder before it touches client data.",
    mock: <ArtifactMock />,
  },
  {
    title: "Workshop your idea",
    body: "Shape the prompt in Claude, then paste it into Assembly and build.",
    mock: <PromptMock />,
  },
];

/** Section 5 — the comparison table, Assembly against Claude artifacts. */
const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: "Who can open it",
    assembly: "Your clients, signed in to your brand",
    competitor: "People in your organization, or anyone with a public link",
  },
  {
    label: "Apps that use live data or AI",
    assembly: "Shared with clients behind sign-in",
    competitor: "Can't be shared with anyone who has the link",
  },
  {
    label: "Data each viewer sees",
    assembly: "Only their own company's",
    competitor: "Each viewer uses their own app connections",
  },
  {
    label: "Client records",
    assembly: "A CRM of contacts and companies behind every app",
    competitor: "Connect your own",
  },
  {
    label: "Payments, contracts, and files",
    assembly: "30+ ready-made apps",
    competitor: "Build or connect your own",
  },
];

/** Section 6 — the FAQ, in the brief's order. */
const CLAUDE_FAQS: FAQEntry[] = [
  {
    question: "Can I use Claude and Assembly together?",
    answer:
      "Yes. Prototype in Claude, then bring the app into Assembly, or build in Assembly and choose a Claude model to do the building.",
  },
  {
    question: "Do my clients need a Claude account?",
    answer:
      "No. Clients sign in to your client experience with Google, an email link, or a password.",
  },
  {
    question: "How do I publish a Claude artifact for clients?",
    answer:
      "Rebuild it in Assembly. It then runs behind your client sign-in, with each client seeing only their own data.",
  },
  {
    question: "Can the AI app builder use Claude models?",
    answer:
      "Yes. Choose the model that builds your app, including Claude Opus 5.5 and Claude Sonnet 5.5, or let Auto pick.",
  },
  {
    question: "Who keeps the app secure?",
    answer:
      "Assembly. Login is platform infrastructure, so no app generates its own, and each app gets its own database.",
  },
  {
    question: "Is our data used to train AI models?",
    answer:
      "No. Assembly never uses your workspace data or your clients' data to train any AI models.",
  },
  {
    question: "When is Claude the better fit?",
    answer:
      "For tools only you and your team use, quick experiments, and public pages. Assembly is for apps behind a client sign-in.",
  },
];

// Built from the same entries the accordion renders, so a crawler reads the
// questions on the page.
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CLAUDE_FAQS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

/** The section header the custom sections share. */
function SectionHead({ heading, body }: { heading: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      <TwoTone>{heading}</TwoTone>
      {body ? (
        <p className="mt-4 max-w-2xl text-balance text-muted-foreground">
          {body}
        </p>
      ) : null}
    </div>
  );
}

export default function ClaudeComparisonPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />

      {/* 1. Hero — split, copy left and the Claude-to-client view on the right. */}
      <section className="pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-x-16">
            <div>
              <p className="type-eyebrow text-muted-foreground">
                Claude app builder vs. Assembly
              </p>
              <h1 className="type-display mt-4 max-w-[18ch] text-balance">
                Building in Claude?{" "}
                <span className="text-muted-foreground">
                  Go live for clients in Assembly
                </span>
              </h1>
              <p className="type-lead mt-6 max-w-[34rem] text-pretty text-muted-foreground">
                Bring your Claude app into Assembly and present it securely to
                clients. They sign in to your brand and see only their own data.
              </p>
              <div className="mt-8 flex w-full max-w-xs flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
                <a href={SIGNUP_URL} className={HERO_PRIMARY}>
                  Get started free
                </a>
                <a href={DEMO_URL} className={HERO_SECONDARY}>
                  Book a demo
                </a>
              </div>
            </div>
            <div className="lg:h-full">
              <ClaudeHeroVisual />
            </div>
          </div>
        </div>
      </section>

      <div className="relative">
        <GridRails />
        <GridDivider fullBleed />

        {/* 2. Where each fits — two cards, the page's fairness up front. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead heading="Two good tools, / two different jobs" />
            <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {WHERE_EACH_FITS.map((card) => (
                <li
                  key={card.tool}
                  className="rounded-xl border border-border bg-muted/30 p-6"
                >
                  <h3 className="text-[15px] font-medium text-foreground">
                    {card.tool}
                  </h3>
                  <p className="mt-2 text-pretty text-muted-foreground">
                    {card.body}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
        <GridDivider />

        {/* 3. Bring it from Claude — three feature cards with UI mockups. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              heading="Bring what you built in Claude"
              body="Start where you already work. Assembly rebuilds your app so it uses your clients' identity, permissions, and security."
            />
            <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              {BRING_CARDS.map((card) => (
                <li
                  key={card.title}
                  className="flex flex-col rounded-xl border border-border bg-muted/30 p-5"
                >
                  <div className="rounded-xl bg-background p-4">{card.mock}</div>
                  <h3 className="mt-5 text-[15px] font-medium text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-pretty text-muted-foreground">
                    {card.body}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
        <GridDivider />

        {/* 4. Build it in Assembly — the plan mockup with a model chip. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              heading="Or start in Assembly, / with Claude models"
              body="Describe the app, approve the plan, and it ships inside your client experience. Choose the model that builds it, including Claude Opus 5.5 and Claude Sonnet 5.5."
            />
            <div className="mt-10">
              <ModelPlanVisual />
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 5. Comparison — what a client-facing app needs. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              heading="What a client-facing app needs"
              body="Claude shares artifacts inside your organization or by public link. Assembly gives each client their own sign-in."
            />
            <div className="mt-10">
              <FeatureMatrix
                rows={COMPARISON_ROWS}
                competitor="Claude artifacts"
                caption="Claude details checked Dec 4, 2026."
              />
            </div>
          </Reveal>
        </section>
        <GridDivider />
      </div>

      <div className="relative">
        <GridRails />
        {/* 6. FAQ. */}
        <FAQ
          heading="Questions about building client apps with Claude"
          items={CLAUDE_FAQS}
          variant="divided"
          dottedRules
          compactQuestions
        />
        <GridDivider fullBleed />
      </div>

      {/* 7. Final CTA — the closing band. */}
      <CTA
        heading={
          <>
            Your Claude app,{" "}
            <span className="text-muted-foreground">ready for your clients</span>
          </>
        }
        subheading="Bring what you've built, or start fresh in Assembly."
        composer={false}
        planChips={false}
        primaryCta={{ label: "Get started free", href: SIGNUP_URL }}
        secondaryCta={{ label: "Book a demo", href: DEMO_URL }}
      />
    </>
  );
}
