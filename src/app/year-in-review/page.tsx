import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { PRIMARY_CTA, SECONDARY_CTA } from "@/components/home/cta";
import { CustomersCta } from "@/components/customers/customers-cta";
import { TileTitle } from "@/components/year-in-review/tile-title";
import {
  YearCalendar,
  type CalendarMonth,
} from "@/components/year-in-review/year-calendar";
import {
  FeatureSpotlight,
  type SpotlightFeature,
} from "@/components/year-in-review/feature-spotlight";
import { AppFoldersMock } from "@/components/year-in-review/app-folders-mock";
import { ScheduledAutomationMock } from "@/components/year-in-review/scheduled-automation-mock";
import { AuditLogMock } from "@/components/year-in-review/audit-log-mock";
import { CrmActionsMock } from "@/components/year-in-review/crm-actions-mock";
import { RefundsMock } from "@/components/year-in-review/refunds-mock";
import { AssemblyMcpMock } from "@/components/year-in-review/assembly-mcp-mock";
import { ClientHomeMock } from "@/components/year-in-review/client-home-mock";
import { AgentAppDataMock } from "@/components/year-in-review/agent-app-data-mock";
import { ShareDataMock } from "@/components/year-in-review/share-data-mock";
import { VersionHistoryMock } from "@/components/year-in-review/version-history-mock";
import { PullQuote } from "@/components/year-in-review/pull-quote";
import {
  ConversationDrawing,
  CountriesDrawing,
  TemplatesDrawing,
} from "@/components/year-in-review/numbers-graphics";
import { NumbersLoop } from "@/components/year-in-review/numbers-loop";
import {
  CustomerShoutouts,
  type Shoutout,
} from "@/components/year-in-review/customer-shoutouts";

// Figures, credits and the earlier releases are placeholders until the final
// numbers and names are in, so the layout can be reviewed first.
export const metadata: Metadata = pageMetadata({
  title: "The final launch of 2026",
  description:
    "Our gift to you: three new features in Assembly to close out the year.",
  path: "/year-in-review",
});

// Credits are stand-ins to judge the layout; swap in the confirmed teams,
// lead first, before this ships.
const MONTHS: CalendarMonth[] = [
  { month: "Jan", name: "January", launches: [] },
  { month: "Feb", name: "February", launches: [] },
  {
    month: "Mar",
    name: "March",
    title: "Assembly 2.0",
    summary:
      "We redesigned the client home page with variants that can be shown to different client segments based on their tags. Apps could be grouped into folders, tasks tied to a client without the client seeing them, and automations could now run on a schedule.",
    launches: [
      {
        name: "Client home redesign",
        team: ["Marlon", "Vivienne", "Arif", "Dovid", "Ana"],
        visual: <ClientHomeMock />,
      },
      {
        name: "App folders",
        team: ["Aishik", "Arif", "Jordan"],
        visual: <AppFoldersMock />,
      },
      {
        name: "Scheduled automations",
        team: ["Dovid", "Adam", "Brittany", "Ana"],
        visual: <ScheduledAutomationMock />,
      },
    ],
  },
  { month: "Apr", name: "April", launches: [] },
  { month: "May", name: "May", launches: [] },
  {
    month: "Jun",
    name: "June",
    title: "Audit log, CRM actions",
    summary:
      "In June we shipped a release for teams with lots of clients and lots of files. The audit log records every important action in your workspace, with who did it and when. From a client’s page in the CRM you can send a form, a contract, or an invoice without leaving it, and the Payments app can refund a paid invoice in two clicks.",
    launches: [
      {
        name: "Audit log",
        team: ["Vivienne", "Marlon", "Ana", "Jordan", "Sean", "Arif"],
        visual: <AuditLogMock />,
      },
      {
        name: "Actions from the CRM",
        team: ["Ana", "Véronique", "Adam"],
        visual: <CrmActionsMock />,
      },
      {
        name: "Refunds",
        team: ["Jordan", "Kevin", "Aishik", "Dovid"],
        visual: <RefundsMock />,
      },
    ],
  },
  {
    month: "Jul",
    name: "July",
    title: "Assembly MCP first launch",
    summary:
      "In July you could add Assembly to ChatGPT and Claude. Ask for a brief before a client call, find which clients brought up a topic, or send a message to every client on one tier, all from your AI assistant.",
    launches: [
      {
        name: "Assembly MCP",
        team: ["Sean", "Brittany", "Marlon", "Adam", "Véronique"],
        visual: <AssemblyMcpMock />,
      },
      {
        name: "Bulk actions",
        team: ["Brittany", "Ana", "Arif"],
      },
      {
        name: "Client search",
        team: ["Arif", "Jordan", "Kevin", "Vivienne"],
      },
    ],
  },
  {
    month: "Aug",
    name: "August",
    title: "AI app builder",
    summary:
      "In August the AI app builder opened to everyone. Describe an onboarding flow, a project tracker, or a client dashboard, and Assembly builds it into your client experience with your contacts, permissions, and branding already in place. We also shipped 20+ ready-made apps, and you can change any of them by describing what you want.",
    launches: [
      {
        name: "App builder",
        team: ["Marlon", "Vivienne", "Arif", "Dovid", "Ana"],
      },
      {
        name: "Templates",
        team: ["Aishik", "Arif", "Jordan"],
      },
      {
        name: "Remix any app",
        team: ["Dovid", "Adam", "Brittany", "Ana"],
      },
    ],
  },
  { month: "Sep", name: "September", launches: [] },
  { month: "Oct", name: "October", launches: [] },
  { month: "Nov", name: "November", launches: [] },
  { month: "Dec", name: "December", launches: [] },
];

// December's launches lead the page as the spotlight, so the calendar after
// them covers the rest of the year. Images are placeholders until the artwork
// is made.
const DECEMBER: SpotlightFeature[] = [
  {
    name: "Your AI agents can use your app data",
    description:
      "With Assembly’s MCP, ChatGPT and Claude can look up, update and analyze the data in every app you've built.",
    visual: <AgentAppDataMock />,
  },
  {
    name: "Your custom apps can share data",
    description:
      "Ask the app builder to pull projects from your project tracker into your KPI goals app, and it links the two.",
    visual: <ShareDataMock />,
  },
  {
    name: "Restore previous version history",
    description:
      "Every publish is saved as a version. Preview any earlier one and restore it in one step, without touching your app's data.",
    visual: <VersionHistoryMock />,
  },
];

const SHOUTOUTS: Shoutout[] = [
  {
    slug: "capital-one-luxury-travel",
    award: "Most apps built",
    stat: "Placeholder stat, like 48 apps live in their portal.",
  },
  {
    slug: "metta-health",
    award: "Busiest client portal",
    stat: "Placeholder stat, like 12,000 client logins this year.",
  },
  {
    slug: "heritage-law-partners",
    award: "Biggest template fan",
    stat: "Placeholder stat, like 9 templates installed.",
  },
  {
    slug: "orca-accounting",
    award: "Longest build streak",
    stat: "Placeholder stat, like building every week since April.",
  },
  {
    slug: "ditto-by-dbc",
    award: "Newcomer of the year",
    stat: "Placeholder stat, like 20 apps in their first month.",
  },
  {
    slug: "advertai-marketing",
    award: "Fastest builder",
    stat: "Placeholder stat, like five tools replaced with five apps.",
  },
];

// The first sentence of Advertai's case-study quote, so it reads at a glance.
const CUSTOMER_QUOTE = {
  text: "We’ve been able to build out apps in just a few weeks that I don’t know if we could have done within five to ten years before Assembly.",
  name: "Garrett Leonard",
  role: "Founder, Advertai Marketing",
};

// The calendar and the customer row break out of the reading column to one
// shared width, centred on it, because each holds several columns.
const WIDER = "relative left-1/2 w-[min(100vw-3rem,80rem)] -translate-x-1/2";
const PROSE = "post-body [&_:is(p,blockquote)]:text-pretty [&_h2]:text-balance";

export default function YearInReviewPage() {
  return (
    <article className="px-6 pb-24 pt-4 md:px-10 md:pb-32 md:pt-6">
      {/* The hero: a centred stack of date, title and deck. The title's slow
          smear is the artwork, so there is no cover image. */}
      <section className="relative mx-auto max-w-[80rem] py-24 md:py-36">
        <header className="relative mx-auto max-w-[64rem] text-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-sm bg-muted px-2.5 py-1 text-xs uppercase leading-none tracking-[0.06em] text-muted-foreground [font-family:var(--font-diatype-mono),ui-monospace,monospace] [[data-theme=dark]_&]:bg-white/[0.06]">
              Company
            </span>
            <p className="type-body text-muted-foreground">December 15, 2026</p>
          </div>
          <TileTitle
            lines={["The final launch", "of 2026"]}
            className="type-display-xl mt-5 text-foreground max-sm:!text-[2.125rem]"
          />
          <p className="type-lead mx-auto mt-5 max-w-[34rem] text-balance text-muted-foreground md:text-lg">
            Our last launch of the year: three new features for the apps you
            build on Assembly.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#shipped" className={PRIMARY_CTA}>
              Unwrap the launch
            </a>
            <a href="#numbers" className={SECONDARY_CTA}>
              See the year in numbers
            </a>
          </div>
        </header>
      </section>

      <div className="mx-auto mt-8 max-w-[40.5rem] md:mt-12">
        <div className={PROSE}>
          <p className="!mt-0">
            We wanted to end the year with something for the people who built on
            Assembly in 2026. So our final launch is three gifts for your apps:
            your AI assistant can use app data, apps can share data with each
            other, and you can restore previous versions of your apps.
          </p>

          <h2 id="shipped">What we shipped</h2>
          <p>
            Three gifts for your apps, all about how your apps can work for you.
            This launch is about what happens after an app is built: AI agents
            can look up and update the data inside it, it can share that data
            with your other apps, and every publish is saved so an earlier
            version is always one step away.
          </p>
        </div>

        <FeatureSpotlight className={cn(WIDER, "mt-12")} features={DECEMBER} />

        <div className={cn(PROSE, "mt-28 md:mt-40")}>
          <h2 id="more">A lookback at the year that got us here</h2>
          <p>
            The things we shipped in 2026 set up this launch. In March we
            launched Assembly 2.0, in June the audit log and actions from the
            CRM, in July the first Assembly MCP, and in August the AI app
            builder opened to everyone. Here is the year, month by month.
          </p>
        </div>

        <YearCalendar className={cn(WIDER, "mt-14 md:mt-20")} months={MONTHS} />

        <div className={cn(PROSE, "mt-20")}>
          <h2 id="numbers">The year in numbers</h2>
          <p>
            Businesses built 6,700+ apps on Assembly this year. Here is what
            that added up to.
          </p>
        </div>

        <NumbersLoop
          className="mt-10"
          from="A short description"
          to="Running for clients"
          total="6,700+ apps"
        />

        <div className={cn(PROSE, "mt-12")}>
          <p>
            Businesses from 160+ countries joined Assembly this year, and people
            in 120+ countries built apps. Most came from the US, Canada,
            Australia, and the UK.
          </p>
        </div>

        <CountriesDrawing className="mt-10" />

        <div className={cn(PROSE, "mt-12")}>
          <p>
            Onboarding was the most installed template, followed by Project
            Tracker and Proposals.
          </p>
        </div>

        <TemplatesDrawing className="mt-10" />

        <div className={cn(PROSE, "mt-12")}>
          <p>
            Since April, Monday and Tuesday have been the busiest days, almost
            tied at about 30,000 actions a day. The longest app builder
            conversation ran to 1,086 messages.
          </p>
        </div>

        <ConversationDrawing className="mt-10" />

        <div className={cn(PROSE, "mt-20")}>
          <h2 id="customers">Customers who made our year</h2>
          <p>
            A few of the businesses who built the most with us this year. Some
            replaced a stack of tools with apps of their own, some moved their
            whole client experience into one portal, and some simply kept
            building, week after week. Each award below is a small thank you for
            how much they taught us about what to make next. You can read more
            of their stories on our{" "}
            {/* Reads as the paragraph's own text, darkening on hover, rather
                than as an underlined link. */}
            <Link
              href="/customers"
              className="!text-inherit !no-underline transition-colors hover:!text-foreground"
            >
              customers page
            </Link>
            .
          </p>
        </div>

        <CustomerShoutouts className="mt-10" shoutouts={SHOUTOUTS} />

        <PullQuote className={cn(WIDER, "mt-16")} {...CUSTOMER_QUOTE} />

        <div className={cn(PROSE, "mt-20")}>
          <h2 id="ahead">Happy holidays, see you in 2027</h2>
          <p>
            Thank you to everyone who wrote in, joined a call, and put their
            clients on Assembly this year. Most of what shipped started as a
            message from one of you: a workaround you were tired of, an app you
            wished you had, an app you built before we had a name for it.
          </p>
          <p>
            Next year, we&apos;re building things that keep making Assembly even
            better for helping you work with clients. We&apos;ll keep sharing
            what we ship as we go. Until then, go unwrap your gifts.
          </p>
        </div>
      </div>

      <div className="-mx-6 -mb-24 mt-20 md:-mx-10 md:-mb-32 md:mt-28">
        <div className="border-t border-border" />
        <CustomersCta />
      </div>
    </article>
  );
}
