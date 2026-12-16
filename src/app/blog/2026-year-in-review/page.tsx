import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { CustomersCta } from "@/components/customers/customers-cta";
import {
  YearCalendar,
  type CalendarMonth,
} from "@/components/year-in-review/year-calendar";
import {
  FeatureSpotlight,
  type SpotlightFeature,
} from "@/components/year-in-review/feature-spotlight";
import { AuditLogMock } from "@/components/year-in-review/audit-log-mock";
import { AssemblyMcpMock } from "@/components/year-in-review/assembly-mcp-mock";
import { AppBuilderMock } from "@/components/year-in-review/app-builder-mock";
import { ClientHomeMock } from "@/components/year-in-review/client-home-mock";
import { AgentAppDataMock } from "@/components/year-in-review/agent-app-data-mock";
import { ShareDataMock } from "@/components/year-in-review/share-data-mock";
import { VersionHistoryMock } from "@/components/year-in-review/version-history-mock";
import { GradientShadowTitle } from "@/components/year-in-review/gradient-shadow-title";
import {
  RisoGrainFilter,
  RisoStars,
} from "@/components/year-in-review/riso-stars";
import { PullQuote } from "@/components/year-in-review/pull-quote";
import { KeyMoment } from "@/components/year-in-review/key-moment";
import {
  AppsGrowthDrawing,
  TopTemplatesDrawing,
} from "@/components/year-in-review/numbers-graphics";
import {
  CustomerShoutouts,
  type Shoutout,
} from "@/components/year-in-review/customer-shoutouts";

// Figures, credits and the earlier releases are placeholders until the final
// numbers and names are in, so the layout can be reviewed first.
export const metadata: Metadata = pageMetadata({
  title: "The final Assembly launch of 2026",
  description:
    "Our gift to you: three new features in Assembly to close out the year.",
  path: "/year-in-review",
});

// Credits come from each launch's Linear project (lead first, then by issues
// and merged PRs). Bulk actions, Client search and Remix had no project of
// their own, so theirs are inferred and worth confirming before this ships.
// A link inside running copy: gray, a thin underline, darker on hover.
const INLINE_LINK =
  "!text-muted-foreground underline decoration-1 underline-offset-4 transition-colors hover:!text-foreground";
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
        team: ["Adam", "Ana", "Dovid", "Marlon", "Vivienne"],
        partner: "Outside",
        visual: <ClientHomeMock />,
      },
      {
        name: "App folders",
        team: ["Ellie", "Tom", "Amelia"],
      },
      {
        name: "Scheduled automations",
        team: ["Usama"],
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
        team: ["Usama"],
        visual: <AuditLogMock />,
      },
      {
        name: "Refunds",
        team: ["Sal"],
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
        team: ["Vivienne", "Kevin", "Amelia", "Usama", "Ana"],
        visual: <AssemblyMcpMock />,
      },
      {
        name: "Bulk actions",
        team: ["Ari", "Sal"],
      },
      {
        name: "Client search",
        team: ["Kevin", "Amelia", "Adam"],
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
        team: [
          "Ellie",
          "Amelia",
          "Neil",
          "Tom",
          "Sal",
          "Kevin",
          "Usama",
          "Aymen",
          "Usman",
          "Marlon",
          "Vivienne",
          "Ana",
        ],
        wholeTeam: true,
        teamSize: 17,
        visual: <AppBuilderMock />,
      },
      {
        name: "Templates",
        team: ["Tom", "Aymen", "Ellie", "Usman", "Kevin"],
      },
      {
        name: "Remix any app",
        team: ["Tom", "Usman", "Aymen"],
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
    description: (
      <>
        With Assembly’s MCP, ChatGPT and Claude can now work in every app in
        your workspace: look up and update its data, take actions, and run
        analysis.{" "}
        <a
          href="https://assembly.com/docs/connect-ai-tools/mcp"
          className={INLINE_LINK}
        >
          Connect your AI tools
        </a>
        .
      </>
    ),
    visual: <AgentAppDataMock />,
  },
  {
    name: "Your custom apps can share data",
    description:
      "Ask the app builder to connect two apps. A client-facing project tracker can feed your KPI goals app, deadlines can show up in your calendar app, and meeting notes can update a customer wiki.",
    visual: <ShareDataMock />,
  },
  {
    name: "Restore previous version history",
    description:
      "Each publish is saved as a version with a short name for what changed. To find them, open your app in build mode and click the last publish time next to the Publish button. Preview any compatible version and restore it in one step. Your app's data stays as it is.",
    visual: <VersionHistoryMock />,
  },
];

// Fractional Video's quote hasn't come in yet; the lorem ipsum holds its row
// at the length a real quote will run to.
const QUOTE_PLACEHOLDER =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. Ut enim ad minim veniam, quis nostrud exercitation.";
const SHOUTOUTS: Shoutout[] = [
  {
    company: "Advertai Marketing",
    name: "Garrett Leonard",
    quote:
      "Assembly’s launch of the app builder this year has completely transformed how we do business. We’ve been able to create an experience for our clients that actually fits the way we work.",
    slug: "advertai-marketing",
  },
  {
    company: "Collective CPA & Advisors",
    name: "Kyle Pearson",
    quote:
      "Assembly has allowed us to unify our tools and build exciting new apps that enable us to deliver a better overall client experience. The ability to build bespoke solutions has unlocked all kinds of creativity and solutions that have allowed us to continue building trust and intentional relationships with our clients.",
    slug: "collective-cpa",
  },
  {
    company: "Alto Buro",
    logo: "alto-buro",
    name: "Antonio Armendariz",
    quote:
      "Assembly lets me take practices that ran on email and spreadsheets and give them one place for intake, contracts, payments and files. With the App Builder, I build around how each firm actually works instead of forcing the firm to fit the software.",
  },
  {
    company: "Fractional Video",
    logo: "fractional-video",
    name: "Brandan Baki",
    quote: QUOTE_PLACEHOLDER,
  },
];

// The first sentence of Shanna's quote, so it reads at a glance.
const CUSTOMER_QUOTE = {
  text: "Assembly is the reason we were able to grow our client base this year from 40 to 87 clients (and counting)!",
  name: "Shanna Martin",
  role: "Sagebridge Financial",
};

// The calendar and the customer row break out of the reading column to one
// shared width, centred on it, because each holds several columns.
const WIDER = "relative left-1/2 w-[min(100vw-3rem,80rem)] -translate-x-1/2";
const PROSE = "post-body [&_:is(p,blockquote)]:text-pretty [&_h2]:text-balance";

export default function YearInReviewPage() {
  return (
    <article className="px-6 pb-24 pt-4 md:px-10 md:pb-32 md:pt-6">
      {/* The hero: a centred stack of date and title, with no cover image. On
          a phone it keeps the blog announcements' spacing under the nav. */}
      <section className="relative mx-auto max-w-[80rem] pt-8 md:pb-16 md:pt-36">
        <RisoGrainFilter />
        <RisoStars />
        <header className="relative mx-auto max-w-[64rem] text-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-sm bg-muted px-2.5 py-1 text-xs uppercase leading-none tracking-[0.06em] text-muted-foreground [font-family:var(--font-diatype-mono),ui-monospace,monospace] [[data-theme=dark]_&]:bg-white/[0.06]">
              Company
            </span>
            <p className="type-body text-muted-foreground">December 15, 2026</p>
          </div>
          <GradientShadowTitle
            lines={["The final launch", "of 2026"]}
            className="type-display-xl mt-5 !text-[clamp(2rem,max(min(2.75rem,calc(13.5vw-0.4rem)),calc(0.4rem+8.2vw)),8.5rem)] text-foreground"
          />
        </header>
      </section>

      <div className="mx-auto mt-16 max-w-[40.5rem] md:mt-12">
        <div className={PROSE}>
          <p className="!mt-0">
            We wanted to end the year with something for all of you who built on
            Assembly in 2026. Our final launch is three gifts for your apps, all
            about how your apps can work for you: your AI agents can now work
            with what&apos;s inside your custom apps, your apps can share data
            with each other, and every app now allows you to restore previous
            compatible versions.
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
            CRM, in July the first Assembly MCP, and in August the{" "}
            <KeyMoment>AI app builder opened to everyone</KeyMoment>. Here is
            the year, month by month.
          </p>
        </div>

        <YearCalendar className={cn(WIDER, "mt-4")} months={MONTHS} />

        <div className={cn(PROSE, "mt-20")}>
          <h2 id="numbers">The year in numbers</h2>
          <p>
            You built a lot this year. Here is what it added up to. Businesses
            built <KeyMoment>6,700+ apps</KeyMoment> on Assembly this year since
            we launched the app builder. The longest conversation one of you
            held with the app builder ran to{" "}
            <KeyMoment>1,086 messages</KeyMoment>.
          </p>
        </div>

        <AppsGrowthDrawing className="mt-10" />

        <div className={cn(PROSE, "mt-12")}>
          <p>
            More than 10,000 businesses from{" "}
            <KeyMoment>160+ countries</KeyMoment> joined Assembly this year.
            Most of you came from (in order) the US, Canada, Australia, and the
            UK.
          </p>
        </div>

        <div className={cn(PROSE, "mt-12")}>
          <p>
            Your favorite template was the <KeyMoment>Onboarding</KeyMoment>{" "}
            app, followed by Project Tracker and Proposals. Since April, Monday
            and Tuesday have been the busiest days of the week for businesses.
          </p>
        </div>

        <TopTemplatesDrawing className="mt-10" />

        <div className={cn(PROSE, "mt-20")}>
          <h2 id="customers">Customers who made our year</h2>
          <p>
            A few of the businesses who built the most with us this year. Some
            replaced a stack of tools with apps of their own, some moved their
            whole client experience into one place, and some simply kept
            building, week after week. Thank you for how much you taught us
            about what to make next. You can read more of their stories on our{" "}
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
            what we ship as we go. Until then, go unwrap your gifts, and{" "}
            <Link href="/waitlist" className={INLINE_LINK}>
              here&apos;s a hint of what&apos;s next
            </Link>
            .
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
