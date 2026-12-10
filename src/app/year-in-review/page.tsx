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
import { AgentAppDataMock } from "@/components/year-in-review/agent-app-data-mock";
import { ShareDataMock } from "@/components/year-in-review/share-data-mock";
import { VersionHistoryMock } from "@/components/year-in-review/version-history-mock";
import { PullQuote } from "@/components/year-in-review/pull-quote";
import { ImagePlaceholder } from "@/components/year-in-review/placeholder";
import { NumbersLoop } from "@/components/year-in-review/numbers-loop";
import {
  CustomerShoutouts,
  type Shoutout,
} from "@/components/year-in-review/customer-shoutouts";

// Figures, credits and the earlier releases are placeholders until the final
// numbers and names are in, so the layout can be reviewed first.
export const metadata: Metadata = pageMetadata({
  title: "Looking back on 2026",
  description:
    "What we shipped, the year in numbers, and the customers who built with us in 2026 at Assembly.",
  path: "/year-in-review",
});

// Credits are stand-ins to judge the layout; swap in the confirmed teams,
// lead first, before this ships.
const MONTHS: CalendarMonth[] = [
  { month: "Jan", name: "January", launches: [] },
  { month: "Feb", name: "February", launches: [] },
  { month: "Mar", name: "March", launches: [] },
  {
    month: "Apr",
    name: "April",
    title: "App builder",
    summary:
      "In April the app builder left beta. It now builds from templates, so a firm starts from a working intake form or tracker instead of a blank page. Shape an app by describing the change, and the builder edits the running app and keeps the version that worked. When it is ready, publish it to the client portal in one step, with the permissions the rest of the workspace already uses.",
    launches: [
      {
        name: "Templates",
        team: ["Marlon", "Vivienne", "Arif", "Dovid", "Ana"],
      },
      {
        name: "Chat edits",
        team: ["Aishik", "Arif", "Jordan"],
      },
      {
        name: "Publishing",
        team: ["Dovid", "Adam", "Brittany", "Ana"],
      },
    ],
  },
  { month: "May", name: "May", launches: [] },
  {
    month: "Jun",
    name: "June",
    title: "Client portal",
    summary:
      "In June the client portal caught up. A new editor lets a firm rearrange the pages clients see without asking us, and themes carry the firm’s brand from the login screen to the emails clients receive. The mobile app lets clients upload a document or approve an invoice from their phone.",
    launches: [
      {
        name: "Portal editor",
        team: ["Vivienne", "Marlon", "Ana", "Jordan", "Sean", "Arif"],
      },
      {
        name: "Themes",
        team: ["Ana", "Véronique", "Adam"],
      },
      {
        name: "Mobile app",
        team: ["Jordan", "Kevin", "Aishik", "Dovid"],
      },
    ],
  },
  { month: "Jul", name: "July", launches: [] },
  { month: "Aug", name: "August", launches: [] },
  {
    month: "Sep",
    name: "September",
    title: "CRM",
    summary:
      "In September we shipped the CRM. Every contact at a client sits in one place, with the company’s files, invoices and messages beside them. Relationships that have ended can be archived without losing their history, and custom views save the filters a team looks at every morning.",
    launches: [
      {
        name: "Companies",
        team: ["Sean", "Brittany", "Marlon", "Adam", "Véronique"],
      },
      {
        name: "Archiving",
        team: ["Brittany", "Ana", "Arif"],
      },
      {
        name: "Custom views",
        team: ["Arif", "Jordan", "Kevin", "Vivienne"],
      },
    ],
  },
  { month: "Oct", name: "October", launches: [] },
  { month: "Nov", name: "November", launches: [] },
  { month: "Dec", name: "December", launches: [] },
];

// December's launches lead the page as the spotlight, so the calendar after
// them covers the rest of the year. Images are placeholders until the artwork
// is made.
const DECEMBER: SpotlightFeature[] = [
  {
    name: "AI agents use your app data",
    description:
      "Connect your AI agents to the apps you built on Assembly, and they can read and work with the data inside them.",
    visual: <AgentAppDataMock />,
  },
  {
    name: "Apps that share data",
    description:
      "An intake form can feed a project tracker, and the tracker can feed a client dashboard, without copying anything between them.",
    visual: <ShareDataMock />,
  },
  {
    name: "App versioning",
    description:
      "Every change to an app is saved as a version. Look back through its history and restore an earlier version in one step.",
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
            lines={["Looking back", "on 2026"]}
            className="type-display-xl mt-5 text-foreground max-sm:!text-[2.125rem]"
          />
          <p className="type-lead mx-auto mt-5 max-w-[34rem] text-balance text-muted-foreground md:text-lg">
            What we shipped, the year in numbers, and the customers who built
            with us.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#shipped" className={PRIMARY_CTA}>
              See what we shipped
            </a>
            <a href="#numbers" className={SECONDARY_CTA}>
              See the numbers
            </a>
          </div>
        </header>
      </section>

      <div className="mx-auto mt-8 max-w-[40.5rem] md:mt-12">
        <div className={PROSE}>
          <p className="!mt-0">
            This was the year firms started building on Assembly. They turned
            the tools their practice needed into apps, shared them with clients,
            and connected them to the rest of their work. Here is what we
            shipped, what the year looked like in numbers, and a few of the
            customers who made it.
          </p>

          <h2 id="shipped">What we shipped</h2>
          <p>
            We closed the year with three launches in December, all about what
            happens after an app exists. Your AI agents can now work with what
            is inside your apps, apps can share data with each other, and every
            app keeps its history.
          </p>
        </div>

        <FeatureSpotlight className={cn(WIDER, "mt-12")} features={DECEMBER} />

        <div className={cn(PROSE, "mt-28 md:mt-40")}>
          <h2 id="more">And there is more</h2>
          <p>
            They build on the rest of the year. In April the app builder left
            beta, so a firm could describe the tool it needed and have it
            running for clients the same afternoon. Through the summer and fall
            we made the rest of the platform ready for those apps: a client
            portal firms can shape around their brand, and a CRM that keeps
            every relationship in one place. Here is the year, month by month.
          </p>
        </div>

        <YearCalendar className={cn(WIDER, "mt-14 md:mt-20")} months={MONTHS} />

        <div className={cn(PROSE, "mt-20")}>
          <h2 id="numbers">The year in numbers</h2>
          <p>
            Firms built 38,620 apps on Assembly this year, and 12,400 of them
            started from a template. Most began as a short description of a tool
            a team needed, and many were running for clients the same day.
          </p>
        </div>

        <NumbersLoop
          className="mt-10"
          from="A short description"
          to="Running for clients"
          total="38,620 apps"
        />

        <div className={cn(PROSE, "mt-12")}>
          <p>
            Those apps came from firms in 64 countries, with most in North
            America and Europe. The client onboarding wizard was the most
            installed template, followed by the document collector and the
            project tracker. Since April, when activity logs start, Tuesday has
            been the busiest day of the week, and the longest app builder
            conversation ran to 412 messages.
          </p>
        </div>

        <ImagePlaceholder ratio="aspect-square" className="mt-10" />

        <div className={cn(PROSE, "mt-12")}>
          <p>
            Clients used those apps through the portal more than ever. They
            signed in 2.1 million times this year, sent 640,000 messages and
            paid 180,000 invoices without leaving the portal their firm set up.
          </p>
        </div>

        <ImagePlaceholder ratio="aspect-[16/9]" className="mt-10" />

        <div className={cn(PROSE, "mt-12")}>
          <p>
            The CRM grew just as quickly after it launched in September. Firms
            have added 96,000 companies and 410,000 contacts since then, and
            most teams now open a saved view before anything else in the
            morning.
          </p>
        </div>

        <ImagePlaceholder ratio="aspect-[16/9]" className="mt-10" />

        <div className={cn(PROSE, "mt-20")}>
          <h2 id="customers">Customers who made our year</h2>
          <p>
            A few of the firms who built the most with us this year. Some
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
          <h2 id="ahead">See you in 2027</h2>
          <p>
            Thank you to every firm who wrote in, joined a call, and put their
            clients on Assembly this year. Most of what shipped started as a
            message from one of you: a workaround you were tired of, a tool you
            wished you had, an app you built before we had a name for it.
          </p>
          <p>
            Next year the CRM, the client portal and the app builder start
            working as one, so the apps you build can see your clients, your
            files and your billing without any setup. We&apos;ll keep sharing
            what we ship as we go, and we can&apos;t wait to show you.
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
