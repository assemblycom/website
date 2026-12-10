import type { Metadata } from "next";
import Link from "next/link";
import { GridDivider, GridRails } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";
import { QUIET_BUTTON } from "@/components/ui/quiet-button";
import {
  TemplateRail,
  type TemplateRailCard,
} from "@/components/templates/template-rail";
import {
  IconTemplateAutomations,
  IconTemplateDocuments,
  IconTemplateLibrary,
  IconTemplateOnboarding,
} from "@/components/templates/template-icons";
import { Testimonials, type CustomerStory } from "@/components/home/testimonials";
import { FAQ, type FAQEntry } from "@/components/home/faq";
import { CTA, PRIMARY_CTA, SECONDARY_CTA } from "@/components/home/cta";
import { TwoTone, ComplianceBadges } from "@/components/enterprise/parts";
import { EnterpriseHeroVisual } from "@/components/enterprise/enterprise-hero-visual";
import { BuildBuyMap } from "@/components/enterprise/build-buy-map";
import { ManagedSecurityRow } from "@/components/enterprise/managed-security-row";
import { IntegrationsGrid } from "@/components/enterprise/integrations-grid";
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
 * Two-tone headings carry the brief's " / " convention: the text after the
 * slash is the muted tone (see TwoTone). The primary CTA is Book a demo
 * throughout; the secondary is the Trust Center.
 */

/** Section 2's three cards — the map's legend, in the brief's words. */
const BUILD_BUY_CARDS: { title: string; body: string }[] = [
  {
    title: "Your platform",
    body: "One client experience in your brand, powered by Assembly's foundation.",
  },
  {
    title: "Your solutions architect",
    body: "A forward-deployed teammate who scopes, builds, and ships with your input.",
  },
  {
    title: "Custom applications for your business",
    body: "The workflows only your business runs, built on the platform.",
  },
];

/** Section 3's template rail (cards 5–8). Every slug resolves in TEMPLATES. */
const TEMPLATE_CARDS: TemplateRailCard[] = [
  {
    href: "/templates/client-onboarding-wizard",
    title: "Client onboarding wizard",
    description: "Multi-step onboarding flow with saved progress.",
    icon: <IconTemplateOnboarding className="w-[26px]" />,
  },
  {
    href: "/templates/document-collection",
    title: "Document collector",
    description: "Requested docs with upload checklist.",
    icon: <IconTemplateDocuments className="w-[32px]" />,
  },
  {
    href: "/templates/data-room",
    title: "Data room",
    description: "Securely share sensitive documents.",
    icon: <IconTemplateLibrary className="w-[26px]" />,
  },
  {
    href: "/templates/conditional-forms",
    title: "Conditional forms",
    description: "Smart forms that adapt to each answer.",
    icon: <IconTemplateAutomations className="w-[26px]" />,
  },
];

/** Section 4's three programs — what the client experience becomes per industry. */
const PROGRAMS: { title: string; industry: string; body: string }[] = [
  {
    title: "Client onboarding",
    industry: "Financial services",
    body: "A guided onboarding flow that collects documents, signatures, and approvals in the right order.",
  },
  {
    title: "Partner program",
    industry: "Travel and hospitality",
    body: "A partner review process with its own forms, status tracking, and support requests.",
  },
  {
    title: "Patient intake",
    industry: "Healthcare",
    body: "A patient intake flow and messaging experience designed around each visit.",
  },
];

/** Section 6 — the Capital One story, with the brief's stats and quote. */
const CAPITAL_ONE: CustomerStory = {
  quote:
    "What excites me is how our partner data collected in Assembly flows directly into our internal quality control processes.",
  name: "Phillip LaRue",
  firm: "Sr. Director of Luxury Travel, Capital One",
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

/** The section header the custom sections share. */
function SectionHead({
  heading,
  body,
}: {
  heading: string;
  body: string;
}) {
  return (
    <div className="max-w-2xl">
      <TwoTone>{heading}</TwoTone>
      <p className="mt-4 max-w-2xl text-balance text-muted-foreground">{body}</p>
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

      {/* 1. Hero. Split header, with the compliance badge row under the CTAs. */}
      <section className="pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-x-16">
            <div className="lg:col-start-1">
              <p className="type-eyebrow text-muted-foreground">
                Enterprise client portal
              </p>
              <h1 className="type-display mt-4 max-w-[18ch] text-balance">
                Every client relationship,{" "}
                <span className="text-muted-foreground">on one platform</span>
              </h1>
            </div>
            <p className="type-lead max-w-[34rem] text-pretty text-muted-foreground lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-2">
              Your clients get one branded place to work with you. Your solutions
              architect builds it around your process.
            </p>
            <div className="lg:col-start-1">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a href={DEMO_URL} className={PRIMARY_CTA}>
                  Book a demo
                </a>
                <a href={TRUST_CENTER_URL} className={SECONDARY_CTA}>
                  Visit the Trust Center
                </a>
              </div>
              <ComplianceBadges className="mt-6" />
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl bg-[var(--surface)] p-5 md:mt-16 md:p-10">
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
            <SectionHead
              heading="Stop choosing / between build versus buy"
              body="The platform comes ready. Your solutions architect builds what's unique to your business."
            />
            <div className="mt-10">
              <BuildBuyMap />
            </div>
            <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {BUILD_BUY_CARDS.map((card) => (
                <li
                  key={card.title}
                  className="rounded-xl border border-border bg-muted/30 p-5"
                >
                  <h3 className="text-[15px] font-medium text-foreground">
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

        {/* 3. Included as standard — managed security row, then template rail. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              heading="Managed security and ready-made apps included"
              body="Sign-in, permissions, and hosting we run for you, plus templates for the standard work."
            />
            <ManagedSecurityRow className="mt-10" />
            <div className="mt-14">
              <TemplateRail cards={TEMPLATE_CARDS} />
              <Link href="/templates" className={`mt-6 ${QUIET_BUTTON}`}>
                Browse all templates
              </Link>
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 4. What you can customize — the three programs. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              heading="Make the whole client experience / your own"
              body="From onboarding to messaging, shape every step around how your clients work with you."
            />
            <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              {PROGRAMS.map((p) => (
                <li
                  key={p.title}
                  className="rounded-xl border border-border bg-muted/30 p-5"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                    {p.industry}
                  </span>
                  <h3 className="mt-2 text-[15px] font-medium text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-pretty text-muted-foreground">
                    {p.body}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
              Your solutions architect builds it with you. Your team keeps
              building with the AI app builder.
            </p>
          </Reveal>
        </section>
        <GridDivider />

        {/* 5. Integrations. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              heading="Connect the systems / you already run"
              body="Data flows securely into your systems via API or MCP."
            />
            <IntegrationsGrid className="mt-10" />
          </Reveal>
        </section>
        <GridDivider />

        {/* 6. Customer proof — the Capital One story card. */}
        <div className="mx-auto max-w-[1200px] px-6 pt-16 md:px-10 md:pt-24">
          <Reveal>
            <SectionHead
              heading="How Capital One Luxury Travel / built and bought"
              body="Ready-made apps plus custom development, for 1,100+ hotel partners."
            />
          </Reveal>
        </div>
        <Testimonials story={CAPITAL_ONE} />
        <GridDivider />

        {/* 7. HIPAA — the single-column PHI coverage table. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <SectionHead
              heading="Configure your client experience / for HIPAA compliance"
              body="Get a signed BAA that also covers custom apps built in a dedicated sandbox."
            />
            <PhiCoverageTable className="mt-10" />
            <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
              We keep AI away from PHI. With our Enterprise plan, you build custom
              apps away from it too.
            </p>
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
            Meet the team{" "}
            <span className="text-muted-foreground">that builds it with you</span>
          </>
        }
        subheading="A dedicated solutions architect, a sandbox workspace, and a direct line to our team."
        chips={[
          "Dedicated solutions architect",
          "Sandbox workspace",
          "Implementation service",
        ]}
        composer={false}
        planChips={false}
        primaryCta={{ label: "Book a demo", href: DEMO_URL }}
        secondaryCta={{ label: "Visit the Trust Center", href: TRUST_CENTER_URL }}
      />
    </>
  );
}
