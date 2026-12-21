import type { Metadata } from "next";
import Link from "next/link";
import { GRID_LINE, GridDivider, GridRails } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";
import {
  Testimonials,
  type CustomerStory,
} from "@/components/home/testimonials";
import { FAQ, type FAQEntry } from "@/components/home/faq";
import { CTA } from "@/components/home/cta";
import {
  CARD_BODY,
  CARD_TITLE,
  PAGE_PRIMARY,
  PAGE_SECONDARY,
  WINDOW_TRAY_DARK,
} from "@/components/enterprise/parts";
import { EnterpriseHeroVisual } from "@/components/enterprise/enterprise-hero-visual";
import { BuildBuyMap } from "@/components/enterprise/build-buy-map";
import { BuildBuyCards } from "@/components/enterprise/build-buy-cards";
import { ManagedSecurityRow } from "@/components/enterprise/managed-security-row";
import { PortalStack } from "@/components/client-portal/portal-stack";
import {
  ApiIcon,
  IntegrationGrid,
  McpIcon,
  type IntegrationTool,
} from "@/components/enterprise/integration-grid";
import { PhiCoverageTable } from "@/components/enterprise/phi-coverage-table";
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

/** Section 5's stack: the brief's seven, developer routes first. */
const STACK_TOOLS: IntegrationTool[] = [
  {
    initials: "API",
    name: "API",
    icon: <ApiIcon />,
    does: "Your own systems, in code",
    how: "Connect",
  },
  {
    initials: "MCP",
    name: "MCP connector",
    shortName: "MCP",
    icon: <McpIcon />,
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
const PROGRAMS: { title: string; body: string }[] = [
  {
    title: "Client onboarding",
    body: "A guided onboarding flow that collects documents, signatures, and approvals in the right order.",
  },
  {
    title: "Partner program",
    body: "A partner review process with its own forms, status tracking, and support requests.",
  },
  {
    title: "Patient intake",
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
    // Phones read heading, body, then the link; wide screens keep the link
    // under the heading and the body in the right column.
    <div className="grid gap-4 lg:grid-cols-2 lg:items-start lg:gap-x-16">
      {/* 20ch only beside the body. Stacked, the heading gets the body's
          width, or it breaks into a narrow three-line stack above a wider line. */}
      <h2 className="type-h2 max-w-[34rem] text-balance lg:col-start-1 lg:row-start-1 lg:max-w-[20ch]">
        {heading}
      </h2>
      <p className="max-w-[34rem] text-pretty text-muted-foreground lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-2">
        {body}
      </p>
      {action && <div className="lg:col-start-1 lg:row-start-2">{action}</div>}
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
                <a href={DEMO_URL} className={PAGE_PRIMARY}>
                  Book a demo
                </a>
                <a href={TRUST_CENTER_URL} className={PAGE_SECONDARY}>
                  Visit the Trust Center
                </a>
              </div>
            </div>
          </div>

          {/* The solutions pages' tray, drawn by the visual itself so its
              toggle can step above the tray on a phone. */}
          <div className="mt-12 md:mt-16">
            <EnterpriseHeroVisual />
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
            <div
              className={`mt-10 overflow-hidden rounded-3xl bg-[var(--surface)] ${WINDOW_TRAY_DARK}`}
            >
              {/* Copy on top, at the cards' own inset: the window runs off the tray's foot, so there is no foot to caption. */}
              <div className="px-6 pb-2 pt-6 md:px-8 md:pb-3 md:pt-8">
                <h3 className={CARD_TITLE}>
                  Ready on day one, built for you
                </h3>
                <p className={`max-w-xl ${CARD_BODY}`}>
                  The essentials come standard. Your solutions architect adds
                  the rest.
                </p>
              </div>
              <div className="px-4 md:px-12">
                <BuildBuyMap />
              </div>
            </div>
            <BuildBuyCards />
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
                <div className="mt-2">
                  <Link href="/templates" className={PAGE_PRIMARY}>
                    Browse all templates
                  </Link>
                </div>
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
              body="Shape every step around how your clients work with you. Your solutions architect builds it with you, and your team keeps building with AI."
            />
            {/* Open columns split by hairlines, one per program.
                The row runs out to the rails and ends on the section's own
                divider, so its rules meet the page grid. */}
            <ul
              className={`-mx-6 mt-10 grid grid-cols-1 border-t md:-mx-10 md:grid-cols-3 ${GRID_LINE}`}
            >
              {PROGRAMS.map((p) => (
                <li
                  key={p.title}
                  className={`px-6 py-10 md:px-10 md:py-12 [&:not(:first-child)]:border-t md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-t-0 ${GRID_LINE}`}
                >
                  <h3 className={CARD_TITLE}>{p.title}</h3>
                  <p className={CARD_BODY}>{p.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* 5. Integrations — the site's stack section, with the brief's tools.
            Its own band rules close the section above and open the one below. */}
        <PortalStack
          heading="Connect the systems you already run"
          body="Data flows securely into your systems via API or MCP."
          ways={[]}
          tinted={false}
          visual={<IntegrationGrid tools={STACK_TOOLS} />}
        />

        {/* 6. Customer proof — the site's featured-story block, as the other
            pages run it. */}
        <Testimonials story={CAPITAL_ONE} />
        <GridDivider />

        {/* 7. HIPAA — the single-column PHI coverage table. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SplitHead
              heading="Configure your client experience for HIPAA compliance"
              body="Get a signed BAA that also covers your custom apps. We keep AI and app building away from PHI."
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
