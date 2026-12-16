import type { Metadata } from "next";
import Link from "next/link";
import { GRID_LINE, GridDivider, GridRails } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";
import { QUIET_BUTTON } from "@/components/ui/quiet-button";
import {
  Testimonials,
  type CustomerStory,
} from "@/components/home/testimonials";
import { FAQ, type FAQEntry } from "@/components/home/faq";
import { CTA, PRIMARY_CTA, SECONDARY_CTA } from "@/components/home/cta";
import { IconCard } from "@/components/enterprise/parts";
import { Glyph } from "@/components/security/glyph";
import { EnterpriseHeroVisual } from "@/components/enterprise/enterprise-hero-visual";
import { BuildBuyMap, Compass } from "@/components/enterprise/build-buy-map";
import { ManagedSecurityRow } from "@/components/enterprise/managed-security-row";
import { PortalStack } from "@/components/client-portal/portal-stack";
import {
  StackPicker,
  type StackTool,
} from "@/components/client-portal/stack-picker";
import { PhiCoverageTable } from "@/components/enterprise/phi-coverage-table";
import {
  PROGRAM_DRAWINGS,
  type ProgramDrawing,
} from "@/components/enterprise/program-drawings";
import { serializeJsonLd } from "@/lib/json-ld";
import { DEMO_URL, TRUST_CENTER_URL } from "@/lib/constants";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.enterprise);

/**
 * /enterprise (MAR-1085) — the landing page for owners of client-facing programs
 * weighing a portal that won't fit against an in-house build. Built from the
 * Notion design-and-copy brief: nine sections, final copy, mostly reusing
 * existing site components, with four new enterprise pieces (the hero shot, the
 * build-vs-buy org map, the managed-security icon row, the integrations grid,
 * and the single-column HIPAA table) under components/enterprise.
 *
 * Headings are one colour throughout. The primary CTA is Book a demo
 * throughout; the secondary is the Trust Center.
 */

/** Section 2's three cards — the map's legend, in the brief's words. */
const BUILD_BUY_CARDS: {
  icon: React.ReactNode;
  title: string;
  body: string;
}[] = [
  {
    icon: <Glyph name="globe" />,
    title: "Your platform",
    body: "One client experience in your brand, powered by Assembly's foundation.",
  },
  {
    icon: <Compass className="size-5" />,
    title: "Your solutions architect",
    body: "A forward-deployed teammate who scopes, builds, and ships with your input.",
  },
  {
    icon: <Glyph name="target" />,
    title: "Custom applications for your business",
    body: "The workflows only your business runs, built on the platform.",
  },
];

/** Section 5's stack: the brief's seven, developer routes first. */
const STACK_TOOLS: StackTool[] = [
  {
    initials: "API",
    name: "API",
    does: "Your own systems, in code",
    how: "Connect",
  },
  {
    initials: "MCP",
    name: "MCP connector",
    does: "Your AI tools, connected",
    how: "Connect",
  },
  {
    initials: "ZP",
    name: "Zapier",
    does: "Routing between tools",
    how: "Automate",
    logo: "zapier.svg",
  },
  {
    initials: "ST",
    name: "Stripe",
    does: "Payments and invoices",
    how: "Connect",
    logo: "stripe.svg",
  },
  {
    initials: "QB",
    name: "QuickBooks",
    does: "Ledger and reconciliation",
    how: "Connect",
    logo: "quickbooks.png",
  },
  {
    initials: "SL",
    name: "Slack",
    does: "Alerts and handoffs",
    how: "Automate",
    logo: "slack.png",
  },
  {
    initials: "CL",
    name: "Calendly",
    does: "Scheduling and reminders",
    how: "Embed",
    logo: "calendly.png",
  },
];

/** Section 4's three programs — what the client experience becomes per industry. */
const PROGRAMS: { title: string; drawing: ProgramDrawing; body: string }[] = [
  {
    title: "Client onboarding",
    drawing: "onboarding",
    body: "A guided onboarding flow that collects documents, signatures, and approvals in the right order.",
  },
  {
    title: "Partner program",
    drawing: "partner",
    body: "A partner review process with its own forms, status tracking, and support requests.",
  },
  {
    title: "Patient intake",
    drawing: "intake",
    body: "A patient intake flow and messaging experience designed around each visit.",
  },
];

/** Section 6 — the Capital One story, with the brief's stats and quote. */
const CAPITAL_ONE: CustomerStory = {
  quote:
    "What excites me is how our partner data collected in Assembly flows directly into our internal quality control processes.",
  name: "Phillip LaRue",
  firm: "Capital One",
  image: "/images/customers/capital-one-hero.jpg",
  stats: [
    { value: "1,100+", label: "hotel partners" },
    { value: "2x", label: "faster partner onboarding" },
    { value: "4 apps", label: "Messages, Forms, Contracts, Helpdesk" },
  ],
  intro: "Ready-made apps plus custom development, for 1,100+ hotel partners.",
  href: "/customers/capital-one-luxury-travel",
  linkLabel: "Read the full story",
};

/** Section 8 — the eleven FAQs, in the brief's order. */
const ENTERPRISE_FAQS: FAQEntry[] = [
  {
    question: "What comes with Enterprise?",
    answer:
      "An implementation service, a dedicated solutions architect who builds alongside your team, a dedicated success manager, and a sandbox workspace for building and testing before anything reaches clients.",
  },
  {
    question: "Who builds and maintains our custom apps?",
    answer:
      "Your solutions architect builds them with your team in a sandbox, then moves them to production. Assembly keeps sign-in, permissions, and security updates running for every app.",
  },
  {
    question: "Where is our data stored, and who processes it?",
    answer:
      "On enterprise cloud infrastructure in the United States, encrypted in transit and at rest. Subprocessors are listed in the Trust Center.",
  },
  {
    question: "Can one client company see another's data?",
    answer:
      "No. Who sees what is decided by contacts and companies in the CRM, and every request is checked against who is asking.",
  },
  {
    question: "Does the AI app builder write sign-in or permissions code?",
    shortQuestion: "Does the AI builder write sign-in code?",
    answer:
      "No. Login is platform infrastructure, so no app generates its own. The builder shows a plan your team approves before anything is built.",
  },
  {
    question: "Is our data used to train AI models?",
    answer:
      "No. Assembly never uses your workspace data or your clients' data to train any AI models.",
  },
  {
    question: "Does the HIPAA BAA cover custom apps?",
    answer:
      "On Enterprise, yes, when you build them in a sandbox with non-real data and move them to production. Building with the AI app builder in production and AI features are not covered.",
  },
  {
    question: "Do you support SSO and MFA?",
    answer:
      "Yes. MFA can be enforced for your team, your clients, or both. Single sign-on through an identity provider such as Okta or Microsoft Entra is set up with our team.",
  },
  {
    question: "Can we see and limit who accesses what?",
    answer:
      "Yes. The audit log records who did what and when, and you can limit each teammate to the companies they work with.",
  },
  {
    question: "How is the platform audited?",
    answer:
      "Assembly is SOC 2 Type II certified and monitored continuously via Secureframe. Reports are available on request in the Trust Center.",
  },
  {
    question: "What is Assembly not built for?",
    answer:
      "Public websites, public directories, and consumer apps. Assembly builds apps for people who sign in: your team and your clients, partners, and patients.",
  },
];

// Built from the same entries the accordion renders, so a crawler reads the
// questions on the page.
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ENTERPRISE_FAQS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

/**
 * The bento sections' header: heading on the left, its line on the right, in
 * one tone, the same split the hero opens with.
 */
function SplitHead({
  heading,
  body,
  action,
}: {
  heading: string;
  body: string;
  /** A link set under the heading. */
  action?: React.ReactNode;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:items-start lg:gap-x-16">
      <div>
        <h2 className="type-h2 max-w-[20ch] text-balance">{heading}</h2>
        {action}
      </div>
      <p className="max-w-[34rem] text-pretty text-lg text-muted-foreground lg:pt-2">
        {body}
      </p>
    </div>
  );
}

export default function EnterprisePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(FAQ_SCHEMA) }}
      />

      {/* 1. Hero. The solutions pages' split header and hero tray. */}
      <section className="pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-x-16">
            <h1 className="type-display max-w-[30ch] text-balance lg:col-start-1 lg:row-start-1">
              Every client relationship, on one platform
            </h1>
            <p className="type-lead max-w-[34rem] text-pretty text-muted-foreground lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-2">
              Your clients get one branded place to work with you. Your
              solutions architect builds it around your process.
            </p>
            <div className="lg:col-start-1 lg:row-start-2">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a href={DEMO_URL} className={PRIMARY_CTA}>
                  Book a demo
                </a>
                <a href={TRUST_CENTER_URL} className={SECONDARY_CTA}>
                  Visit the Trust Center
                </a>
              </div>
            </div>
          </div>

          {/* The solutions pages' tray at their height (304px, 439px from md):
              the shot is anchored at the top and runs past the window's foot. */}
          <div className="mt-12 overflow-hidden rounded-3xl bg-[var(--surface)] p-6 pb-0 md:mt-16 md:p-12 md:pb-0">
            <div className="relative mx-auto h-[280px] max-w-[1040px] overflow-hidden rounded-t-xl md:h-[391px]">
              <div className="absolute inset-x-0 top-0 md:h-[460px]">
                <EnterpriseHeroVisual />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative">
        <GridRails />
        <GridDivider fullBleed />

        {/* 2. Build vs. buy — the org map and its three-card legend. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SplitHead
              heading="Stop choosing between build versus buy"
              body="The platform comes ready. Your solutions architect builds what's unique to your business."
            />
            <div className="mt-10 rounded-3xl bg-[var(--surface)] p-4 md:p-10">
              <BuildBuyMap />
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {BUILD_BUY_CARDS.map((card) => (
                <IconCard key={card.title} {...card} />
              ))}
            </ul>
          </Reveal>
        </section>
        <GridDivider />

        {/* 3. Included as standard — managed security cards. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SplitHead
              heading="Managed security and ready-made apps included"
              body="Sign-in, permissions, and hosting we run for you, plus templates for the standard work."
              action={
                <Link href="/templates" className={`mt-6 ${QUIET_BUTTON}`}>
                  Browse all templates
                </Link>
              }
            />
            <ManagedSecurityRow className="mt-10" />
          </Reveal>
        </section>
        <GridDivider />

        {/* 4. What you can customize — the three programs. */}
        <section className="mx-auto max-w-[1200px] px-6 pt-16 md:px-10 md:pt-24">
          <Reveal>
            <SplitHead
              heading="Make the whole client experience your own"
              body="From onboarding to messaging, shape every step around how your clients work with you. Your solutions architect builds it with you. Your team keeps building with the AI app builder."
            />
            {/* Open columns split by hairlines, a drawing over each program.
                The row runs out to the rails and ends on the section's own
                divider, so its rules meet the page grid. */}
            <ul
              className={`-mx-6 mt-10 grid grid-cols-1 border-t md:-mx-10 md:grid-cols-3 ${GRID_LINE}`}
            >
              {PROGRAMS.map((p) => {
                const Drawing = PROGRAM_DRAWINGS[p.drawing];
                return (
                  <li
                    key={p.title}
                    className={`px-6 py-10 md:px-10 md:py-12 [&:not(:first-child)]:border-t md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-t-0 ${GRID_LINE}`}
                  >
                    <div className="flex h-[140px] items-center justify-center">
                      <Drawing />
                    </div>
                    <h3 className="mt-10 text-lg text-foreground">{p.title}</h3>
                    <p className="mt-1.5 text-pretty text-muted-foreground">
                      {p.body}
                    </p>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </section>

        {/* 5. Integrations — the site's stack section, with the brief's tools.
            Its own band rules close the section above and open the one below. */}
        <PortalStack
          heading="Connect the systems you already run"
          body="Data flows securely into your systems via API or MCP."
          ways={[]}
          visual={<StackPicker tools={STACK_TOOLS} />}
        />

        {/* 6. Customer proof — the site's featured-story block, as the other
            pages run it, with the brief's line as its intro. */}
        <Testimonials story={CAPITAL_ONE} />
        <GridDivider />

        {/* 7. HIPAA — the single-column PHI coverage table. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SplitHead
              heading="Configure your client experience for HIPAA compliance"
              body="Get a signed BAA that also covers custom apps built in a dedicated sandbox. We keep AI away from PHI. With our Enterprise plan, you build custom apps away from it too."
            />
            <PhiCoverageTable />
          </Reveal>
        </section>
        <GridDivider />
      </div>

      <div className="relative">
        <GridRails />
        {/* 8. FAQ. */}
        <FAQ
          heading="Questions about an enterprise client portal"
          items={ENTERPRISE_FAQS}
          variant="divided"
          dottedRules
          compactQuestions
        />
        <GridDivider fullBleed />
      </div>

      {/* 9. Final CTA — the closing band with the three included-service chips. */}
      <CTA
        heading={
          <>
            Meet the team
            <br />
            that builds it with you
          </>
        }
        subheading={
          <>
            A dedicated solutions architect, a sandbox workspace,
            <br className="hidden sm:inline" /> and a direct line to our team.
          </>
        }
        composer={false}
        planChips={false}
        primaryCta={{ label: "Book a demo", href: DEMO_URL }}
        secondaryCta={{
          label: "Visit the Trust Center",
          href: TRUST_CENTER_URL,
        }}
      />
    </>
  );
}
