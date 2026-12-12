import type { Metadata } from "next";
import Link from "next/link";
import { FootBlur } from "@/components/ui/foot-blur";
import { GridDivider, GridRails } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";
import { QUIET_BUTTON } from "@/components/ui/quiet-button";
import { VisualSlot } from "@/components/ui/visual-slot";
import { ConsultingHeroVisual } from "@/components/solutions/consulting-hero-visual";
import { ConsultingLoginsVisual } from "@/components/solutions/consulting-logins-visual";
import { LoginsVisual } from "@/components/solutions/accounting-logins-visual";
import { IconHome } from "@/components/home/mock-icons";
import { PortalSocialProof } from "@/components/client-portal/portal-social-proof";
import { PortalProblem } from "@/components/client-portal/portal-problem";
import { PortalBuild } from "@/components/client-portal/portal-build";
import {
  BuildCard,
  DescribeCard,
  PlanCard,
} from "@/components/client-portal/portal-build-cards";
import { PortalReadyMade } from "@/components/client-portal/portal-ready-made";
import {
  IconTemplateApprovals,
  IconTemplateDocuments,
  IconTemplateOnboarding,
  IconTemplateProjects,
  IconTemplateProposals,
} from "@/components/templates/template-icons";
import { FAQ, type FAQEntry } from "@/components/home/faq";
import { CTA } from "@/components/home/cta";
import { PANEL_BG, GRAIN, PERIWINKLE } from "@/components/comparison/brand-panel";
import { serializeJsonLd } from "@/lib/json-ld";
import { DEMO_URL, SIGNUP_URL } from "@/lib/constants";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.consultingClientPortal);

/**
 * The consulting cut of /client-portal, on the slug the CMS solutions page used
 * to serve. It runs the marketing-agency page's skeleton — the same shared
 * components with this vertical's copy — so a change to a section's shape
 * reaches all three and only the words differ. See
 * src/app/solutions/marketing-agency-client-portal/page.tsx for the pattern.
 *
 * FIRST PASS: V1 (the hero) is the one built visual; V4, V6, V7 and V9 are held
 * as titled VisualSlots for the frame restyle (Owner: Ana in the brief). The
 * build rail (V5) runs the shared cards in neutral branding, and the problem
 * tiles (V3), logo strip (V2) and template rail (V8) are the shared components
 * other verticals already run.
 *
 * Two-tone headings, per the brief: the text before the slash is the primary
 * tone and the text after it the secondary (muted) tone, on one line.
 */

/** Both hero leads share this measure, so they cannot drift apart. */
const HERO_LEAD =
  "type-lead max-w-[34rem] text-pretty text-muted-foreground lg:col-start-2 lg:row-start-1 lg:pt-2";

/** Section 5's rail. Three steps, in the brief's wording. */
const BUILD_STEPS = [
  {
    name: "Describe it",
    body: "Tell the AI what your practice needs.",
  },
  {
    name: "Answer a few questions",
    body: "One to three questions tailor the app to how you work.",
  },
  {
    name: "Approve and it appears",
    body: "The app launches in your client experience, behind sign-in.",
  },
];

/** Section 8. The brief's five, each named for the job it does in a portal. */
// The "after" card's wash: one brand hue fading to white, calm against the
// scattered multi-colour logins on the "before" card beside it.
const AFTER_BG = [
  GRAIN,
  `radial-gradient(75% 85% at 50% 12%, color-mix(in oklab, ${PERIWINKLE} 42%, white) 0%, transparent 78%)`,
  `linear-gradient(170deg in oklab, color-mix(in oklab, ${PERIWINKLE} 20%, white), #ffffff)`,
].join(", ");

const CONSULTING_APPS = [
  {
    slug: "proposal-builder",
    title: "Proposal builder",
    description: "Branded proposals clients can e-sign.",
    foundation: "Proposals",
    icon: <IconTemplateProposals className="w-[26px]" />,
  },
  {
    slug: "client-project-tracker",
    title: "Project tracker",
    description: "Milestones and progress per engagement.",
    foundation: "Projects",
    // A tall glyph (145×184) whose solid card sits low-right: sized by height
    // to match the square siblings, and nudged up to centre its mass.
    icon: <IconTemplateProjects className="h-[30px] w-auto -translate-y-[1px]" />,
  },
  {
    slug: "new-client-intake",
    title: "New client intake",
    description: "Scope, goals, budget, timeline.",
    foundation: "Intake",
    icon: <IconTemplateDocuments className="w-[32px]" />,
  },
  {
    slug: "client-onboarding-wizard",
    title: "Client onboarding wizard",
    description: "Multi-step onboarding flow with saved progress.",
    foundation: "Onboarding",
    icon: <IconTemplateOnboarding className="w-[26px]" />,
  },
  {
    slug: "content-approval-flow",
    title: "Content approval flow",
    description: "Posts and campaigns with status history.",
    foundation: "Content",
    icon: <IconTemplateApprovals className="w-[30px]" />,
  },
];

/** Section 7's three cards: sell, sign, get paid, in the brief's order. Each
 *  carries a thin line-drawing in the technical, monochrome style. */
const SELL_BILL_CARDS = [
  {
    title: "Retainers",
    body: "Bill monthly retainers as subscriptions clients pay by card or ACH.",
    // A recurring cycle: a swept arc with its billing periods marked.
    art: (
      <svg viewBox="0 0 220 160" fill="none" className="w-[150px]" aria-hidden>
        <circle
          cx="110"
          cy="80"
          r="46"
          stroke="var(--muted-foreground)"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <path
          d="M110 34 A46 46 0 1 1 71 56"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M101 39 L110 33 L117 42"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="110" cy="34" r="3" fill="currentColor" />
        <circle cx="150" cy="103" r="3" fill="currentColor" />
        <circle cx="70" cy="103" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Statements of work",
    body: "Send contracts clients sign online, with a full audit trail.",
    // A signature over a ruled line, with the countersign check.
    art: (
      <svg viewBox="0 0 220 160" fill="none" className="w-[190px]" aria-hidden>
        <line
          x1="48"
          y1="106"
          x2="172"
          y2="106"
          stroke="var(--muted-foreground)"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeDasharray="2 5"
          strokeLinecap="round"
        />
        <path
          d="M56 106 C66 72 76 70 84 94 C90 112 98 58 110 78 C118 92 128 98 150 88"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="150" cy="88" r="3" fill="currentColor" />
        <path
          d="M150 58 l6 7 l12 -15"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Packaged services",
    body: "Sell a strategy session or an audit package through your store.",
    // A parcel: one packaged offering a client can buy.
    art: (
      <svg viewBox="0 0 220 160" fill="none" className="w-[140px]" aria-hidden>
        <path
          d="M110 42 L160 60 L110 78 L60 60 Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M60 60 L60 106 L110 124 L110 78"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M160 60 L160 106 L110 124"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M110 78 L110 124"
          stroke="var(--muted-foreground)"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <path
          d="M85 51 L135 69"
          stroke="var(--muted-foreground)"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
      </svg>
    ),
  },
];

/** Section 10. Eight questions, in the brief's order and wording. */
const CONSULTING_FAQS: FAQEntry[] = [
  {
    question: "What is a consulting client portal?",
    answer:
      "A secure place where each client sees their deliverables, messages, tasks, and invoices, instead of hunting through email and shared folders.",
  },
  {
    question: "Will my clients see my brand or Assembly's?",
    answer:
      "Yours. Your logo and colors come on every plan, and your own domain with the Assembly badge removed starts on Professional.",
  },
  {
    question: "Can I work with several people at one client company?",
    shortQuestion: "Several people at one company?",
    answer:
      "Yes. Add every contact to the company in your CRM, and choose what each one sees.",
  },
  {
    question: "Will busy clients actually use it?",
    answer:
      "They sign in with Google, an email link, or a password, and can reply to messages straight from email.",
  },
  {
    question: "Can I build tools specific to my practice?",
    answer:
      "Yes. Describe the tool, approve the plan, and it appears in your client experience with sign-in and your branding.",
  },
  {
    question: "Is client data secure?",
    answer:
      "Assembly is SOC 2 Type II certified, encrypts data in transit and at rest, and lets you enforce MFA on Advanced and above.",
  },
  {
    question: "Can I bring in Airtable, Calendly, or Google Drive?",
    shortQuestion: "Can I bring in my other tools?",
    answer:
      "Yes. Embed the web tools you use so clients see them inside your client experience, and connect the rest with Zapier, Make, the API, or MCP.",
  },
  {
    question: "Can I sell packaged services?",
    answer:
      "Yes. List services like strategy sessions or audit packages in your store, and clients can buy and pay without a back-and-forth.",
  },
];

// Built from the same entries the accordion renders, so the questions a crawler
// reads can never drift from the ones on the page.
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CONSULTING_FAQS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function ConsultingClientPortalPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(FAQ_SCHEMA) }}
      />

      {/* 1. Hero. The marketing-agency split header, with this page's eyebrow,
          two-tone headline, lead, and buttons, then the branded hero shot. */}
      <section className="pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-x-16">
            <div className="lg:col-start-1 lg:row-start-1">
              <h1 className="type-display max-w-[30ch] text-balance">
                Make working with your consultancy feel effortless
              </h1>
            </div>
            <p className={HERO_LEAD}>
              A branded client experience for every client you advise. Made for
              strategy, fractional, and IT and operations consultants.
            </p>
            <div className="lg:col-start-1 lg:row-start-2">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={SIGNUP_URL}
                  className="w-full rounded-full border border-transparent bg-foreground px-5 py-3 text-center text-sm text-background transition-opacity hover:opacity-90 sm:w-auto sm:py-2.5"
                >
                  Get started free
                </a>
                <a
                  href={DEMO_URL}
                  className="w-full rounded-full border border-foreground/20 bg-transparent px-5 py-3 text-center text-sm text-foreground transition-colors hover:bg-foreground/5 sm:w-auto sm:py-2.5"
                >
                  Book a demo
                </a>
              </div>
            </div>
          </div>

          {/* V1 — Fieldstone Advisory's branded client home, the same tray the
              marketing-agency and accounting heroes run. */}
          <div className="mt-12 overflow-hidden rounded-3xl bg-[var(--surface)] p-6 pb-0 md:mt-16 md:p-12 md:pb-0">
            <div className="relative mx-auto h-[280px] max-w-[1040px] overflow-hidden rounded-t-xl md:h-[391px]">
              <div className="absolute inset-x-0 top-0 h-[520px] md:h-[560px]">
                <ConsultingHeroVisual />
              </div>
              <FootBlur className="sm:hidden" />
            </div>
          </div>

          <PortalSocialProof />
        </div>
      </section>

      <div className="relative">
        <GridRails />
        <GridDivider fullBleed />

        {/* 3. Problem. Before/after: the pile of tool logins, then the one
            branded front door that replaces them. */}
        <PortalProblem
          split
          heading={
            <>
              Stop running clients across five tools
            </>
          }
          body="Files in a shared drive, decisions in email, updates in Slack, invoices somewhere else. Busy clients won't log in to five tools, so they email you instead."
          sides={[]}
          trayBackground={PANEL_BG}
          screens={
            <div className="h-[340px] md:h-[480px]">
              <ConsultingLoginsVisual />
            </div>
          }
          afterBackground={AFTER_BG}
          afterScreens={
            <LoginsVisual
              tools={[
                {
                  name: "Fieldstone Advisory",
                  host: "portal.fieldstoneadvisory.com",
                  icon: <IconHome className="size-[16px]" />,
                },
              ]}
            />
          }
        />
        <GridDivider />

        {/* 4. One place per client (V4 held). Split header, picture below. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <div>
                <h2 className="type-h2 max-w-2xl text-balance">
                  One place for each client, across every engagement
                </h2>
                <Link href="/partners" className={`mt-5 ${QUIET_BUTTON}`}>
                  Become a partner
                </Link>
              </div>
              <div className="md:mt-2">
                <p className="max-w-xl text-muted-foreground">
                  Each client signs in to one branded client experience for
                  onboarding, deliverables, milestones, and messages, project
                  after project. They can reply to messages straight from email.
                </p>
              </div>
            </div>
            <div className="mt-12 md:mt-14">
              <VisualSlot
                label="V4 — one place per client"
                description="Browser at portal.fieldstoneadvisory.com. Kestrel Logistics' client home listing two engagements, Operations review (active) and Q1 planning sprint (complete), each with its latest file and next milestone. A message thread preview shows a reply sent from email. Static."
                ratio="16 / 6"
              />
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 5. Build. Three steps. The shared cards run in neutral branding;
            the consulting frames (V5) are the restyle. */}
        <PortalBuild
          heading="Build what makes your firm unique"
          body="Describe the tool your practice needs, answer a few questions, and approve the plan. It appears in your client experience with sign-in and your branding."
          steps={BUILD_STEPS.map((step, i) => ({
            ...step,
            visual: [
              <DescribeCard key="d" />,
              <PlanCard key="p" />,
              <BuildCard key="b" />,
            ][i],
          }))}
          alignLeftOnMobile
          railLabel="How building works"
          cta={{ label: "Get started free", href: SIGNUP_URL }}
          link={{
            label: "See how the app builder works",
            href: "/ai-app-builder",
          }}
        />
        <GridDivider />

        {/* 6. Stakeholders. A CRM built around companies: one account with its
            people, each seeing their own slice. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <h2 className="type-h2 max-w-2xl text-balance">
                A CRM for consultants, built around companies
              </h2>
              <p className="max-w-xl text-muted-foreground md:mt-2">
                Add every contact at a client company. Each person sees only
                what&rsquo;s meant for them, and your team sees the whole
                account.
              </p>
            </div>
            <div className="mt-12 md:mt-14">
              <VisualSlot
                label="V6 — stakeholders"
                description="A CRM built around companies: one client company with its contacts, each person seeing only the part of the account meant for them, and the team seeing the whole."
                ratio="16 / 6"
              />
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 7. Sell and bill (V7 held). Three feature cards with UI mockups. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="text-center">
              <h2 className="type-h2 mx-auto max-w-3xl text-balance">
                Sell, sign, and get paid,
                <br />
                in the same place
              </h2>
            </div>
            <div className="mt-12 overflow-hidden rounded-3xl ring-1 ring-[var(--border)] md:mt-14">
              <div className="grid divide-y divide-[var(--border)] md:grid-cols-3 md:divide-x md:divide-y-0">
                {SELL_BILL_CARDS.map((card) => (
                  <div key={card.title} className="flex flex-col p-8 md:p-10">
                    <div className="flex flex-1 items-center justify-center py-8 text-foreground">
                      {card.art}
                    </div>
                    <h3 className="mt-6 text-base leading-snug">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 8. Templates. */}
        <PortalReadyMade
          heading={
            <>
              Ready-made apps for how consultants deliver
            </>
          }
          body="Start with 30+ apps and templates. Install one, then reshape it by describing the change."
          picks={CONSULTING_APPS}
          link={{ label: "Browse all templates", href: "/templates" }}
        />
        <GridDivider />
      </div>

      <div className="relative">
        <GridRails />
        {/* 10. FAQ. */}
        <FAQ
          heading={
            <>
              What consultants ask before inviting clients
            </>
          }
          items={CONSULTING_FAQS}
          variant="divided"
          dottedRules
          compactQuestions
        />
        <GridDivider fullBleed />
      </div>

      {/* 11. Final CTA. */}
      <CTA
        heading={
          <>
            Give your next client
            <br />
            one place to work with you
          </>
        }
        subheading="Start free and set up your first client today."
        composer={false}
        planChips={false}
        primaryCta={{ label: "Get started free", href: SIGNUP_URL }}
        secondaryCta={{ label: "Book a demo", href: DEMO_URL }}
      />
    </>
  );
}
