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
import { PlatformPair, type PlatformPairItem } from "@/components/comparison/platform-pair";
import {
  AssemblyFitVisual,
  ClaudeFitVisual,
  ClaudeHeroVisual,
  ImportAppVisual,
  ModelPlanVisual,
  RebuildArtifactVisual,
  WorkshopIdeaVisual,
} from "@/components/comparison/claude-visuals";
import { VisualSlot } from "@/components/ui/visual-slot";
import { DEMO_URL, SIGNUP_URL } from "@/lib/constants";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.vsClaude);

/**
 * /comparison/claude (MAR-1086) — for owners and operators of service businesses
 * who built, or started building, an app in Claude and now want clients to use
 * it. The argument: Assembly is where that app goes live for clients, whether
 * brought from Claude or built in Assembly with Claude models.
 *
 * Built from the Notion design-and-copy brief, plus an MCP section: eight sections,
 * reusing the Lovable comparison page's components (the shared split hero, checklist,
 * plan mockup, FAQ, CTA band) with Claude-specific labels. Nothing is net new on
 * the product side. Claude's mark appears once, at the top of the hero chat.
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

/** Section 2 — where each tool fits. Two cards, the brief's words. */
const WHERE_EACH_FITS: [PlatformPairItem, PlatformPairItem] = [
  {
    title: "Claude",
    body: "Explore ideas, build apps quickly, create tools for your internal team.",
    window: <ClaudeFitVisual />,
  },
  {
    title: "Assembly",
    body: "Run production apps that your clients can access, with your brand in front of them.",
    window: <AssemblyFitVisual />,
  },
];

/** Section 3 — bring it from Claude. Three rail cards, each with its own screen. */
const BRING_CARDS: { title: string; body: string; visual: React.ReactNode }[] = [
  {
    title: "Import an app",
    body: "Built it in Claude Code? Bring it in, and Assembly rebuilds it on the platform.",
    visual: <ImportAppVisual />,
  },
  {
    title: "Rebuild an artifact",
    body: "Embed a Claude artifact, or rebuild it in the AI app builder before it touches client data.",
    visual: <RebuildArtifactVisual />,
  },
  {
    title: "Workshop your idea",
    body: "Shape the prompt in Claude, then paste it into Assembly and build.",
    visual: <WorkshopIdeaVisual />,
  },
];

/**
 * TODO(design): Ana to replace with the finished visual before the page ships.
 * The brief for it is printed in the placeholder so it can be read on a preview.
 */
const MCP_VISUAL = {
  label: "Claude chat with Assembly connected",
  description:
    "A Claude chat with the Assembly plugin connected. The user asks Claude which of their clients in Assembly have open invoices.",
};

/**
 * Section 6 — the comparison, as the tick-and-cross checklist the other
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

/** Section 7 — the FAQ, in the brief's order. */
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
        sub="Assembly allows you to present white-labeled Claude artifacts and apps securely to clients. Give clients a branded space to deliver value."
        primaryLabel="Get started free"
        visual={<ClaudeHeroVisual />}
      />

      <div className="relative">
        <GridRails />
        <GridDivider fullBleed />

        {/* 2. Where each fits — the page's fairness up front. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead heading="Two good tools, two different jobs" />
            {/* Both products in one panel; pointing at a side brings its
                window forward. Assembly leads, since it is the page's product. */}
            <PlatformPair items={WHERE_EACH_FITS} initialFront={1} />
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
              body="Start where you already work. Assembly rebuilds your apps and artifacts so each client can securely access only their own data."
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
                    {card.visual}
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
              body="Describe the app, approve the plan, and it ships inside your client experience. Use Claude models directly inside Assembly."
            />
            <div className="mt-10">
              <ModelPlanVisual />
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 5. MCP — Assembly from inside Claude. Placeholder art. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              heading="Work wherever you want"
              body="Connect Assembly to Claude via MCP for comprehensive client management."
            />
            <div className="relative mt-10 h-[320px] lg:aspect-[5/2] lg:h-auto">
              <VisualSlot
                fill
                label={MCP_VISUAL.label}
                description={MCP_VISUAL.description}
              />
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-sm">
                <p>{MCP_VISUAL.label}</p>
                <p className="mt-2 max-w-md text-pretty text-muted-foreground">
                  {MCP_VISUAL.description}
                </p>
              </div>
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 6. Comparison — what a client-facing app needs. */}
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
        {/* 7. FAQ. */}
        <FAQ
          heading="Questions about building client apps with Claude"
          items={CLAUDE_FAQS}
          variant="divided"
          dottedRules
          compactQuestions
        />
        <GridDivider fullBleed />
      </div>

      {/* 8. Final CTA — the closing band. */}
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
