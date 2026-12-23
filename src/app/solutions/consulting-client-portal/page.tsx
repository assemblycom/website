import type { Metadata } from "next";
import { GridDivider, GridRails } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ConsultingCrmVisual } from "@/components/solutions/consulting-crm-visual";
import { ConsultingHeroVisual } from "@/components/solutions/consulting-hero-visual";
import { HeroDevice } from "@/components/solutions/hero-device";
import { ConsultingSignInVisual } from "@/components/solutions/consulting-signin-visual";
import { ConsultingToolLogos } from "@/components/solutions/consulting-tool-logos";
import { PartnerLine } from "@/components/solutions/partner-line";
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
  IconApp,
  IconCreditCard,
  IconFieldstoneMark,
  IconPen,
} from "@/components/home/mock-icons";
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
  "type-lead max-w-[34rem] text-muted-foreground md:text-pretty lg:col-start-2 lg:row-start-1 lg:pt-2";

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
/**
 * The four artwork grounds, as vars so dark mode can swap in copies with the
 * blacks lifted a little. On the near-black page the originals' dark corners
 * melted into the page and the cards lost their shape; the lifted copies
 * keep them apart without drawing an outline.
 */
const GROUNDS =
  "[--ground-plan:url(/images/solutions/consulting-plan-ground.webp)] [--ground-build:url(/images/solutions/consulting-build-ground.webp)] " +
  "[[data-theme=dark]_&]:[--ground-plan:url(/images/solutions/consulting-plan-ground-dark.webp)] [[data-theme=dark]_&]:[--ground-build:url(/images/solutions/consulting-build-ground-dark.webp)]";

const PLAN_GROUND = "var(--ground-plan) center / cover no-repeat";
/** Section 5's Describe card: its own photograph in place of the shared phone shot. */
const DESCRIBE_PHOTO = "/images/solutions/consulting-describe-tee.webp";
const BUILD_GROUND = "var(--ground-build) center / cover no-repeat";
// The hero sidebar's stone and the firm's own name and mark, so the app it
// builds lands in the same Fieldstone portal the hero shows.
const BUILD_SIDEBAR = "bg-[#3D3530] text-white";
const BUILD_BRAND = {
  name: "Fieldstone",
  mark: <IconFieldstoneMark className="w-[8px]" />,
};

/** Section 8. The brief's five, each named for the job it does in a portal. */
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

/** Section 7's three cards: sell, sign, get paid, in the brief's order. Text only. */
const SELL_BILL_CARDS = [
  {
    icon: IconCreditCard,
    // The glyphs carry different padding in their boxes, so each takes its
    // own size to land at the same optical weight in the tile.
    iconSize: "size-6",
    title: "Retainers",
    body: "Bill monthly retainers as subscriptions clients pay by card or ACH.",
  },
  {
    icon: IconPen,
    iconSize: "size-4",
    title: "Statements of work",
    body: "Send contracts clients sign online, with a full audit trail.",
  },
  {
    icon: IconApp,
    iconSize: "size-6",
    title: "Packaged services",
    body: "Sell a strategy session or an audit package through your store.",
  },
];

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
      "Yours. Your logo and colors come on every plan. Your own domain starts on Professional, and removing the Assembly badge starts on Advanced.",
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
    <div className={GROUNDS}>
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
                  className="w-full rounded-full border border-transparent bg-foreground px-4 py-3 text-center text-sm text-background transition-opacity hover:opacity-90 sm:w-auto sm:py-1.5 [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900"
                >
                  Get started free
                </a>
                <a
                  href={DEMO_URL}
                  className="w-full rounded-full border border-foreground/[0.03] bg-foreground/[0.05] px-4 py-3 text-center text-sm text-foreground transition-colors hover:bg-foreground/[0.08] sm:w-auto sm:py-1.5 [[data-theme=dark]_&]:border-foreground/20 [[data-theme=dark]_&]:bg-transparent [[data-theme=dark]_&]:hover:bg-foreground/5"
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

        {/* 3. Problem. Text on the left; on the right, the five tools a
            client is asked to log in to, as tiles on an isometric floor. */}
        <section className="mx-auto max-w-[1200px] overflow-hidden px-6 py-16 md:px-10 md:py-20">
          <Reveal>
            <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
              <div>
                <Eyebrow>Why Assembly</Eyebrow>
                <h2 className="type-h2 max-w-xl md:text-balance">
                  Stop running clients across five tools
                </h2>
                <p className="mt-5 max-w-md text-muted-foreground">
                  Files in a shared drive, decisions in email, updates in Slack,
                  invoices somewhere else. Busy clients won&apos;t log in to
                  five tools, so they email you instead.
                </p>
              </div>
              <ConsultingToolLogos />
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 4. One place per client (V4 held). Split header, picture below. */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <Eyebrow>Client portal</Eyebrow>
            <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
              <div>
                <h2 className="type-h2 max-w-2xl text-balance">
                  One place for each client, across every engagement
                </h2>
                <PartnerLine className="mt-5" />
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
          eyebrow="App builder"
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
                      framed
                    />,
                    <PlanCard
                      key="p"
                      background={PLAN_GROUND}
                      darkBackground
                      scene={
                        <QuestionWindow
                          question="Who should see each project?"
                          options={[
                            "Only the client it's for",
                            "Every client",
                            "Just your team",
                          ]}
                          picked={0}
                          framed
                          // Narrower on phones, where the panel ran nearly
                          // edge to edge: inset on small ones, capped and
                          // centred on wider ones.
                          className="max-[479px]:mx-3 min-[480px]:max-md:mx-auto min-[480px]:max-md:w-full min-[480px]:max-md:max-w-[300px]"
                        />
                      }
                    />,
                    <BuildCard
                      key="b"
                      background={BUILD_GROUND}
                      sidebar={BUILD_SIDEBAR}
                      brand={BUILD_BRAND}
                      footBlur={false}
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
            <Eyebrow>CRM</Eyebrow>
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

        {/* 7. Sell and bill. Split heading, then three open columns on the
            section's own hairlines, each with a small icon tile. */}
        <section className="mx-auto max-w-[1200px]">
          <Reveal>
            {/* Eyebrow above the row, as the homepage does, so the heading
                and the body start on the same line. */}
            <div className="px-6 py-16 md:px-10 md:pb-16 md:pt-24">
              <Eyebrow>Payments</Eyebrow>
              <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-12">
                <h2 className="type-h2 max-w-2xl text-balance">
                  Sell, sign and get paid in one place
                </h2>
                <p className="max-w-xl text-muted-foreground md:mt-2">
                  Bill retainers, send statements of work, and sell packaged
                  services from the portal your clients already use.
                </p>
              </div>
            </div>
            <div className="grid divide-y divide-[#eeeff1] border-t border-[#eeeff1] md:grid-cols-3 md:divide-x md:divide-y-0 [[data-theme=dark]_&]:divide-[#262626] [[data-theme=dark]_&]:border-[#262626]">
              {SELL_BILL_CARDS.map(({ icon: Icon, iconSize, title, body }) => (
                <div
                  key={title}
                  className="flex flex-col px-6 py-10 md:px-10 md:py-12"
                >
                  <span className="flex size-10 items-center justify-center rounded-[10px] border border-[#eeeff1] bg-[var(--surface)] text-muted-foreground [[data-theme=dark]_&]:border-[#262626] [[data-theme=dark]_&]:bg-[#141414]">
                    <Icon className={iconSize} />
                  </span>
                  <h3 className="mt-8 text-base leading-snug">{title}</h3>
                  <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
        <GridDivider />

        {/* 8. Templates. */}
        <PortalReadyMade
          eyebrow="Ready-made apps"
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
    </div>
  );
}
