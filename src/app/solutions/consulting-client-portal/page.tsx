import type { Metadata } from "next";
import Link from "next/link";
import { GridDivider, GridRails } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";
import { ConsultingCrmVisual } from "@/components/solutions/consulting-crm-visual";
import { ConsultingHeroVisual } from "@/components/solutions/consulting-hero-visual";
import { ConsultingToolsCards } from "@/components/solutions/consulting-tools-cards";
import { HeroDevice } from "@/components/solutions/hero-device";
import { ConsultingSignInVisual } from "@/components/solutions/consulting-signin-visual";
import { PortalSocialProof } from "@/components/client-portal/portal-social-proof";
import { PortalBuild } from "@/components/client-portal/portal-build";
import {
  BuildCard,
  DescribeCard,
  PlanCard,
  QuestionWindow,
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
    body: "Tell the AI what your practice needs, in your own words.",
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

/** Section 5's Plan and Build cards draw on their own artwork, not the shared grounds. */
const PLAN_GROUND =
  "url(/images/solutions/consulting-plan-ground.webp) center / cover no-repeat";
/** Section 5's Describe card: its own photograph in place of the shared phone shot. */
const DESCRIBE_PHOTO = "/images/solutions/consulting-describe-tee.webp";
const BUILD_GROUND =
  "url(/images/solutions/consulting-build-ground.webp) center / cover no-repeat";
/** A deep teal, so the portal's sidebar belongs to the teal ground behind it. */
const BUILD_SIDEBAR = "bg-[#1B3432] text-white";

/** Section 8. The brief's five, each named for the job it does in a portal. */
// The "after" card draws on its own artwork, like the Plan and Build cards.
const LOGINS_BG =
  "url(/images/solutions/consulting-logins-ground.webp) center / cover no-repeat";
const AFTER_BG =
  "url(/images/solutions/consulting-after-ground.webp) center / cover no-repeat";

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
    // A tall glyph (145×184) whose solid card sits low-right, under a pale pen
    // that barely reads on the tile: sized by height to match the square
    // siblings, and shifted so the dark card (what the eye sees) is centred.
    icon: (
      <IconTemplateProjects className="h-[30px] w-auto -translate-x-[2.5px] -translate-y-[2px]" />
    ),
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
    // A recurring cycle: a ring with its billing periods marked.
    art: (
      <svg viewBox="0 0 220 160" fill="none" className="w-[260px]" aria-hidden>
        <circle
          cx="110"
          cy="80"
          r="54"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="110" cy="26" r="3" fill="currentColor" />
        <circle cx="157" cy="107" r="3" fill="currentColor" />
        <circle cx="63" cy="107" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Statements of work",
    body: "Send contracts clients sign online, with a full audit trail.",
    // A scope branching into its deliverables, each with its own steps.
    art: (
      <svg viewBox="0 0 220 160" fill="none" className="w-[256px]" aria-hidden>
        <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M68 136 L68 64 Q68 28 104 28 L142 28 Q178 28 178 64 L178 136" />
          <path d="M42 100 Q42 64 68 64 Q94 64 94 100" />
          <path d="M118 28 L118 136" />
          <path d="M126 28 Q150 28 150 52 L150 100" />
        </g>
        <g fill="currentColor">
          {[
            [118, 28],
            [68, 64],
            [118, 64],
            [150, 64],
            [178, 64],
            [42, 100],
            [68, 100],
            [94, 100],
            [118, 100],
            [150, 100],
            [178, 100],
            [68, 136],
            [118, 136],
            [178, 136],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" />
          ))}
        </g>
      </svg>
    ),
  },
  {
    title: "Packaged services",
    body: "Sell a strategy session or an audit package through your store.",
    // A parcel: one packaged offering a client can buy.
    art: (
      <svg viewBox="0 0 220 160" fill="none" className="w-[300px]" aria-hidden>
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
    shortQuestion: "Do clients see my brand?",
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
    shortQuestion: "Can I build my own tools?",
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

          {/* V1 — Fieldstone's branded client experience, onboarding open; the same tray the
              marketing-agency and accounting heroes run. */}
          <div className="mt-12 overflow-hidden rounded-3xl bg-[var(--surface)] p-6 pb-0 md:mt-16 md:p-12 md:pb-0">
            <HeroDevice>
              <div className="contents font-ui">
                <ConsultingHeroVisual />
              </div>
            </HeroDevice>
          </div>

          <PortalSocialProof />
        </div>
      </section>

      <div className="relative">
        <GridRails />
        <GridDivider fullBleed />

        {/* 3. Problem. Before/after: the pile of tool logins, then the one
            branded front door that replaces them. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <h2 className="type-h2 max-w-2xl text-balance">
                Stop running clients across five tools
              </h2>
              <p className="max-w-xl text-muted-foreground md:mt-2">
                Files in a shared drive, decisions in email, updates in Slack,
                invoices somewhere else. Busy clients won&apos;t log in to five
                tools, so they email you instead.
              </p>
            </div>
            <div className="mt-10 md:mt-12">
              <ConsultingToolsCards
                beforeBackground={LOGINS_BG}
                afterBackground={AFTER_BG}
              />
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 4. One place per client (V4 held). Split header, picture below. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <div>
                <h2 className="type-h2 max-w-2xl text-balance">
                  One place for each client, across every engagement
                </h2>
                <Link
                  href="/partners"
                  className="mt-5 block w-full rounded-full border border-transparent bg-foreground px-4 py-3 text-center text-sm text-background transition-opacity hover:opacity-90 sm:inline-block sm:w-auto sm:py-1.5 sm:text-left"
                >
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
              {/* V4. Fieldstone's own sign-in, in the same frame as V6. */}
              <div className="overflow-hidden rounded-3xl bg-[var(--surface)] px-6 pt-6 md:px-12 md:pt-12">
                <div className="mx-auto h-[300px] max-w-[1040px] font-ui md:h-[400px]">
                  <ConsultingSignInVisual />
                </div>
              </div>
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 5. Build. Three steps. The shared cards run in neutral branding;
            the consulting frames (V5) are the restyle. */}
        <PortalBuild
          heading="Build what makes your firm unique"
          body="Describe the tool your practice needs and approve the plan. It shows up in your branded client experience."
          steps={BUILD_STEPS.map((step, i) => ({
            ...step,
            visual: (
              <div className="contents font-ui">
                {
                  [
                    <DescribeCard
                      key="d"
                      photo={DESCRIBE_PHOTO}
                      photoClassName="object-[8%_50%] origin-bottom scale-[1.3]"
                      photoUnoptimized
                      photoGrain
                      phonePrompt="Add a project tracker for each client."
                      phoneNarrow
                      showAuto
                    />,
                    <PlanCard
                      key="p"
                      background={PLAN_GROUND}
                      scene={
                        <QuestionWindow
                          question="Who should see each project?"
                          options={[
                            "Only the client it's for",
                            "Every client",
                            "Just your team",
                          ]}
                          picked={0}
                        />
                      }
                    />,
                    <BuildCard
                      key="b"
                      background={BUILD_GROUND}
                      sidebar={BUILD_SIDEBAR}
                      soften
                    />,
                  ][i]
                }
              </div>
            ),
          }))}
          alignLeftOnMobile
          railLabel="How building works"
          cta={{ label: "Get started free", href: SIGNUP_URL }}
          link={{
            label: "How it works",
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
              {/* V6. Fieldstone's CRM, in the hero's frame: a grey tray with
                  the window running off its foot. */}
              <div className="overflow-hidden rounded-3xl bg-[var(--surface)] px-6 pt-6 md:px-12 md:pt-12">
                <div className="mx-auto h-[300px] max-w-[1040px] font-ui md:h-[400px]">
                  <ConsultingCrmVisual />
                </div>
              </div>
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
                    <h3 className="mt-6 text-base leading-snug">
                      {card.title}
                    </h3>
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
          heading={<>Ready-made apps for how consultants deliver</>}
          body="Start with 30+ apps and templates. Install one, then reshape it by describing the change."
          picks={CONSULTING_APPS}
          link={{ label: "Browse all templates", href: "/templates" }}
          primaryLink
        />
        <GridDivider />
      </div>

      <div className="relative">
        <GridRails />
        {/* 10. FAQ. */}
        <FAQ
          heading={<>What consultants ask before inviting clients</>}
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
