import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { PRIMARY_CTA, SECONDARY_CTA } from "@/components/home/cta";
import { CustomersCta } from "@/components/customers/customers-cta";
import { GlitchTitle } from "@/components/year-in-review/glitch-title";
import { RibbonTrail } from "@/components/year-in-review/ribbon-trail";
import {
  YearCalendar,
  type CalendarMonth,
} from "@/components/year-in-review/year-calendar";
import { NumbersLoop } from "@/components/year-in-review/numbers-loop";
import {
  NumbersPanel,
  type WeekdayBar,
} from "@/components/year-in-review/numbers-panel";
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

const MONTHS: CalendarMonth[] = [
  { month: "Jan", name: "January", launches: [] },
  { month: "Feb", name: "February", launches: [] },
  { month: "Mar", name: "March", launches: [] },
  {
    month: "Apr",
    name: "April",
    title: "App builder",
    launches: [
      {
        name: "Templates",
        description:
          "The app builder left beta and now builds from templates, so a firm starts from a working intake form or tracker instead of a blank page.",
        team: [],
      },
      {
        name: "Chat edits",
        description:
          "Shape an app by describing the change. The builder edits the running app and keeps the version that worked.",
        team: [],
      },
      {
        name: "Publishing",
        description:
          "Publish to the client portal in one step, with the same permissions the rest of the workspace already uses.",
        team: [],
      },
    ],
  },
  { month: "May", name: "May", launches: [] },
  {
    month: "Jun",
    name: "June",
    title: "Client portal",
    launches: [
      {
        name: "Portal editor",
        description:
          "A new editor for the portal's pages, so a firm can rearrange what clients see without asking us.",
        team: [],
      },
      {
        name: "Themes",
        description:
          "Themes that follow a firm's brand, from the login screen to the emails clients receive.",
        team: [],
      },
      {
        name: "Mobile app",
        description:
          "Clients can upload a document or approve an invoice from their phone.",
        team: [],
      },
    ],
  },
  { month: "Jul", name: "July", launches: [] },
  { month: "Aug", name: "August", launches: [] },
  {
    month: "Sep",
    name: "September",
    title: "CRM",
    launches: [
      {
        name: "Companies",
        description:
          "Every contact at a client in one place, with the company's files, invoices and messages beside them.",
        team: [],
      },
      {
        name: "Archiving",
        description:
          "Set aside relationships that have ended without losing their history.",
        team: [],
      },
      {
        name: "Custom views",
        description: "Save the filters a team looks at every morning.",
        team: [],
      },
    ],
  },
  { month: "Oct", name: "October", launches: [] },
  { month: "Nov", name: "November", launches: [] },
  {
    month: "Dec",
    name: "December",
    launches: [
      {
        name: "App versioning",
        description:
          "Every change to an app is saved as a version. Look back through its history and restore an earlier version in one step.",
        team: [],
      },
      {
        name: "AI agents use your app data",
        description:
          "Connect your AI agents to the apps you built on Assembly, and they can read and work with the data inside them.",
        team: [],
      },
      {
        name: "Apps that share data",
        description:
          "An intake form can feed a project tracker, and the tracker can feed a client dashboard, without copying anything between them.",
        team: [],
      },
    ],
  },
];

const TOP_TEMPLATES = [
  "Client onboarding wizard",
  "Document collector",
  "Project tracker",
];

const WEEKDAYS: WeekdayBar[] = [
  { day: "Monday", share: 0.82 },
  { day: "Tuesday", share: 1 },
  { day: "Wednesday", share: 0.9 },
  { day: "Thursday", share: 0.86 },
  { day: "Friday", share: 0.64 },
  { day: "Saturday", share: 0.18 },
  { day: "Sunday", share: 0.14 },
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
];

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
          <GlitchTitle
            text="Looking back on 2026"
            className="type-display-xl mt-5 text-balance text-foreground"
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
            2026 was the year firms started building on Assembly. They turned
            the tools their practice needed into apps, shared them with clients,
            and connected them to the rest of their work. Here is what we
            shipped, what the year looked like in numbers, and a few of the
            customers who made it.
          </p>

          <h2 id="shipped">What we shipped</h2>
          <p>
            This was the year Assembly became a place to build. In April the app
            builder left beta, so a firm could describe the tool it needed and
            have it running for clients the same afternoon. Through the summer
            and fall we made the rest of the platform ready for those apps: a
            client portal firms can shape around their brand, and a CRM that
            keeps every relationship in one place.
          </p>
          <p>
            We closed the year with three launches in December, all about what
            happens after an app exists. Apps now keep their history, they can
            share data with each other, and your AI agents can work with what is
            inside them. Here is the year, month by month.
          </p>
        </div>

        <YearCalendar className={cn(WIDER, "mt-10")} months={MONTHS} />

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
          <p className="text-muted-foreground">
            All figures are placeholders until the final counts are in.
          </p>
        </div>

        <NumbersPanel
          className="mt-10"
          templates={TOP_TEMPLATES}
          weekdays={WEEKDAYS}
          busiestDay="Tuesday"
          countries="64"
          longestThread="412 messages"
        />

        <div className={cn(PROSE, "mt-20")}>
          <h2 id="customers">Customers who made our year</h2>
          <p>
            A few of the firms who built the most with us this year. You can
            read more of their stories on our{" "}
            <Link href="/customers">customers page</Link>.
          </p>
        </div>

        <CustomerShoutouts
          className={cn(WIDER, "mt-10")}
          shoutouts={SHOUTOUTS}
        />

        <div className={cn(PROSE, "mt-20")}>
          <h2 id="ahead">See you in 2027</h2>
          <p>
            Thank you to every firm who wrote in, joined a call, and put their
            clients on Assembly this year. Next year the CRM, the client portal
            and the app builder start working as one. We can&apos;t wait to show
            you.
          </p>
        </div>
      </div>

      <div className="-mx-6 -mb-24 mt-20 md:-mx-10 md:-mb-32 md:mt-28">
        <div className="border-t border-border" />
        {/* The shared close, with a ribbon trailing the cursor on this page only. */}
        <div className="relative">
          <RibbonTrail text="Wrapped 2026" />
          <CustomersCta />
        </div>
      </div>
    </article>
  );
}
