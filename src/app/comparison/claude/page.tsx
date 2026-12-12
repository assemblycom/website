import type { Metadata } from "next";
import { GridDivider, GridRails } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";
import { CardRail, RailCard } from "@/components/ui/card-rail";
import { FAQ, type FAQEntry } from "@/components/home/faq";
import { CTA } from "@/components/home/cta";
import {
  CompareChecklist,
  type ChecklistRow,
} from "@/components/comparison/compare-checklist";
import { SplitHero } from "@/components/comparison/vs-page";
import { DeepDiveCard } from "@/components/comparison/deep-dive-cards";
import {
  ClaudeHeroVisual,
  ModelPlanVisual,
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
 * reusing the Lovable comparison page's components (the shared split hero, checklist,
 * plan mockup, FAQ, CTA band) with Claude-specific labels. Nothing is net new on
 * the product side. Claude is named only in text, never by its logo.
 *
 * Every heading is one colour; the brief's " / " two-tone headings are not a
 * site style (see CLAUDE.md). The primary CTA is Get started free; the
 * secondary is Book a demo.
 *
 * One claim is pending: the artifact embed path in "Bring it from Claude" card 2
 * needs Product's sign-off before the page ships. The Claude facts in the
 * comparison and FAQ were verified 2026-12-04 and should be re-checked the week
 * the page ships, with the table caption date updated to match.
 */

// The pictures are blank screens until they are designed: a white window
// that runs off its card's foot.
const BLANK_SCREEN = "rounded-t-2xl bg-background";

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

/** Section 3 — bring it from Claude. Three rail cards; the pictures are blank screens for now. */
const BRING_CARDS: { title: string; body: string }[] = [
  {
    title: "Import an app",
    body: "Built it in Claude Code? Bring it in, and Assembly rebuilds it on the platform.",
  },
  {
    title: "Rebuild an artifact",
    body: "Embed a Claude artifact, or rebuild it in the AI app builder before it touches client data.",
  },
  {
    title: "Workshop your idea",
    body: "Shape the prompt in Claude, then paste it into Assembly and build.",
  },
];

/**
 * Section 5 — the comparison, as the tick-and-cross checklist the other
 * comparison pages run. Each row restates one of the brief's comparison lines
 * as a yes or no, kept to the Lovable table's length so it holds on a phone. The Claude side was checked Dec 4, 2026; re-check it the week
 * the page ships.
 */
const COMPARISON_CHECKLIST: ChecklistRow[] = [
  { label: "Branded client sign-in", assembly: true, competitor: false },
  {
    label: "Share live-data and AI apps",
    assembly: true,
    competitor: false,
  },
  {
    label: "Per-client data access",
    assembly: true,
    competitor: false,
  },
  {
    label: "Built-in client CRM",
    assembly: true,
    competitor: false,
  },
  {
    label: "Payments, contracts, and files",
    assembly: { yes: true, note: "30+ apps" },
    competitor: false,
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

/**
 * The section header the custom sections share: /client-portal's split
 * header, title left and copy right, one colour. `centered` is for a
 * heading with no copy beside it.
 */
function SectionHead({
  heading,
  body,
  centered = false,
}: {
  heading: string;
  body?: string;
  centered?: boolean;
}) {
  if (centered) {
    return (
      <h2 className="type-h2 mx-auto max-w-[18ch] text-balance text-center">
        {heading}
      </h2>
    );
  }
  return (
    <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
      <h2 className="type-h2 max-w-[18ch] text-balance">{heading}</h2>
      {body ? (
        <p className="max-w-xl text-muted-foreground md:mt-2">{body}</p>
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

      {/* 1. Hero — the comparison pages' shared split hero. */}
      <SplitHero
        h1="Build with Claude. Deliver with Assembly"
        sub="Bring your Claude app into Assembly and present it securely to clients. They sign in to your brand and see only their own data."
        primaryLabel="Get started free"
        visual={<ClaudeHeroVisual />}
      />

      <div className="relative">
        <GridRails />
        <GridDivider fullBleed />

        {/* 2. Where each fits — two cards, the page's fairness up front. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead heading="Two good tools, two different jobs" centered />
            {/* The comparison pages' deep-dive card, two across. */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {WHERE_EACH_FITS.map((card) => (
                <DeepDiveCard
                  key={card.tool}
                  dive={{
                    heading: card.tool,
                    body: card.body,
                    visual: {
                      label: card.tool,
                      description: `Where ${card.tool} fits`,
                      art: (
                        <div aria-hidden className={`h-full ${BLANK_SCREEN}`} />
                      ),
                    },
                  }}
                />
              ))}
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 3. Bring it from Claude — the split header /client-portal runs,
            over the site's card rail: a --surface panel per card with the
            copy under it, the same shape the Lovable page's better-fit row
            uses. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              heading="Bring what you built in Claude"
              body="Start where you already work. Assembly rebuilds your app so it uses your clients' identity, permissions, and security."
            />
            <div className="mt-12">
              <CardRail label="Bring what you built in Claude">
                {BRING_CARDS.map((card) => (
                  <RailCard
                    key={card.title}
                    name={card.title}
                    caption={card.body}
                    short
                  >
                    {/* A blank screen for now, until the pictures are
                        designed: pinned near the top and running off the
                        panel's foot. */}
                    <div
                      aria-hidden
                      className={`absolute inset-x-6 -bottom-px top-8 sm:inset-x-8 sm:top-10 ${BLANK_SCREEN}`}
                    />
                  </RailCard>
                ))}
              </CardRail>
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 4. Build it in Assembly — the plan mockup with a model chip. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              heading="Or start in Assembly with Claude models"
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
              heading="What a client‑facing app needs"
              body="Claude shares artifacts inside your organization or by public link. Assembly gives each client their own sign-in."
            />
            <CompareChecklist
              rows={COMPARISON_CHECKLIST}
              competitor="Claude"
              caption="Assembly compared with Claude artifacts"
              fullWidth
            />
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
            Your Claude app,
            <br />
            ready for your clients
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
