import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./constants";
import { OG_IMAGE } from "./og";

export interface PageSeo {
  /** Bare page name. The brand prefix is added for both the tab and the card. */
  title: string;
  description: string;
  /** Absolute path, leading slash, no trailing slash. */
  path: string;
}

// Re-exported so the many pages already importing it from here keep working.
// It lives in ./og alongside the generated card, which shares its dimensions.
export { OG_IMAGE } from "./og";

// One record per static page: the search snippet, the social card and the
// sitemap all read from here, so the copy can only be written once.
export const PAGE_SEO = {
  home: {
    title: "CRM, Client Portal & AI App Builder for Firms | Assembly",
    description:
      "Assembly gives service firms a CRM, a branded client experience, 30+ ready-made apps, and an AI app builder for what's missing. Free forever plan.",
    path: "/",
  },
  customers: {
    title: "Customers",
    description:
      "See how accounting, legal, real estate, and consulting firms use Assembly to run their client experience — from onboarding through billing and reporting.",
    path: "/customers",
  },
  templates: {
    title: "App Templates",
    description:
      "Start from a prebuilt template — onboarding, trackers, approvals, dashboards, and more — and reshape it by chat until it fits your firm's client experience.",
    path: "/templates",
  },
  pricing: {
    title: "Pricing",
    description:
      "Free forever, with real client experience apps included. Paid plans add contacts, build credits, and white-labeling as your firm grows. No credit card required.",
    path: "/pricing",
  },
  aiAppBuilder: {
    title: "AI App Builder",
    description:
      "Describe the app you need. Assembly builds a working app for your team or your clients, with secure logins, permissions, and your branding built in.",
    path: "/ai-app-builder",
  },
  clientPortal: {
    title: "Client Portal Software You Can Build On",
    description:
      "Assembly is the client portal with ready-made apps for messaging, billing, files, and contracts, plus an AI app builder to customize your own.",
    path: "/client-portal",
  },
  // The vertical cut of /client-portal, on the slug the nine CMS solutions
  // pages used to serve. The title names the audience rather than the product,
  // because the search this page answers is "client portal for accountants"
  // and not "what is a client portal".
  accountingClientPortal: {
    title: "Client Portal for Accounting Firms",
    description:
      "A branded client portal for accounting firms, with ready-made apps for files, e-signatures, and invoices, plus AI that builds the rest. Book a demo.",
    path: "/solutions/accounting-client-portal",
  },
  // The agency cut of /client-portal, on the slug the CMS page used to serve.
  // Title and description are the ones that URL is already indexed under,
  // carried over from the frozen CMS record rather than rewritten — this page
  // is a rebuild of a page that already ranks, not a new one.
  marketingAgencyClientPortal: {
    title: "Client Portal for Marketing Agencies",
    description:
      "A branded client portal for marketing agencies, with ready-made apps for approvals, reports, proposals, and files, plus AI that builds the rest. Book a demo.",
    path: "/solutions/marketing-agency-client-portal",
  },
  // The enterprise landing page (MAR-1085). Title names the search it answers —
  // "enterprise client portal" — rather than the product, the way the solutions
  // pages above do. Copy is the brief's final title tag and meta description.
  enterprise: {
    title: "Enterprise Client Portal: Secure and Custom",
    description:
      "A client portal built around your business: a built-in CRM, custom apps, a dedicated solutions architect, SOC 2 Type II, and HIPAA. Book a demo.",
    path: "/enterprise",
  },
  // The consulting cut of /client-portal, on the slug the CMS page used to
  // serve. Title and description are the brief's, written for the search this
  // page answers ("client portal for consultants") — a rebuild of a page that
  // already ranks, not a new one.
  consultingClientPortal: {
    title: "Client Portal for Consultants",
    description:
      "A branded client portal for consultants: onboarding, deliverables, billing, a CRM of contacts and companies, and AI to build what your practice offers.",
    path: "/solutions/consulting-client-portal",
  },
  vsLovable: {
    title: "Assembly vs Lovable: The Client-Facing AI App Builder",
    description:
      "Compare Assembly and Lovable. Assembly ships AI-built apps into a branded client experience with logins, a CRM, and permissions included, not a prototype.",
    path: "/comparison/lovable",
  },
  vsBase44: {
    title: "Assembly vs Base44: Client-Ready AI App Builder",
    description:
      "Compare Assembly and Base44. Assembly puts your brand on every app, includes a client experience and CRM, and lets clients use your apps at no credit cost.",
    path: "/comparison/base44",
  },
  // The Assembly vs. Claude landing page (MAR-1086). The title names the search
  // it answers — building client apps with Claude — rather than only the match-up.
  vsClaude: {
    title: "Assembly vs. Claude for Building Client Apps",
    description:
      "Built an app with Claude? Bring it into Assembly, or build it there with Claude models, and give clients sign-in, permissions, and your brand.",
    path: "/comparison/claude",
  },
  security: {
    title: "Security",
    description:
      "Assembly is SOC 2 Type II certified and supports HIPAA, GDPR, and CCPA. Apps inherit platform authentication, permissions, and client experience boundaries.",
    path: "/security",
  },
  waitlist: {
    // " | Assembly" is added to every title, so this one doesn't repeat it.
    title: "AI assistant for client work, join the waitlist",
    description:
      "Use Assembly's assistant in the mobile app or in Slack to follow up with clients, collect payments and send contracts for signature. Coming soon, join the waitlist.",
    path: "/waitlist",
  },
  brand: {
    title: "Brand Guidelines",
    description:
      "Assembly logo files, naming and clear-space rules, and the brand palette \u2014 everything needed to present the Assembly brand consistently.",
    path: "/brand",
  },
  copilotRebrand: {
    title: "Copilot Client Portal Software is now Assembly",
    description:
      "Assembly (formerly Copilot) offers a branded client portal software that helps professional service firms deliver remarkable client experiences.",
    path: "/copilot-rebrand",
  },
  embeds: {
    title: "Embeds",
    description:
      "Every external app you can embed in your Assembly client experience \u2014 scheduling, dashboards, design review, support \u2014 with setup steps for each.",
    path: "/embeds",
  },
  definitions: {
    title: "Definitions",
    description:
      "A glossary of commonly used terms across client work, billing, contracts, and the software that runs a service business.",
    path: "/definitions",
  },
  demo: {
    title: "Book a Demo",
    description:
      "Get a live walkthrough of Assembly tailored to your firm — see how an app goes live inside your branded, secure client experience.",
    path: "/demo",
  },
  download: {
    title: "Download the Desktop App",
    description:
      "Install the Assembly desktop app on Mac or Windows so your team can manage clients and catch every notification without a browser tab open.",
    path: "/download",
  },
  affiliatesProgram: {
    title: "Affiliate Program",
    description:
      "Refer Assembly to your audience and earn 20% of all referred payments for a year, with no cap on what you can earn.",
    path: "/affiliates-program",
  },
  demoVideo: {
    title: "Demo Video",
    description:
      "Watch a walkthrough of Assembly: build the client apps your firm needs by chat, and launch them production-ready inside a branded client portal.",
    path: "/demo-video",
  },
  blog: {
    title: "Blog",
    description:
      "Product announcements, notes from the team, and practical guides to building client-facing apps for professional service firms.",
    path: "/blog",
  },
  resources: {
    title: "Resources",
    description:
      "Guides, tool comparisons, and practical advice for professional service firms running client work.",
    path: "/resources",
  },
  updates: {
    title: "Updates",
    description:
      "Everything we ship, as we ship it: new apps, platform changes, and fixes, dated and in order.",
    path: "/updates",
  },
  aiPolicy: {
    title: "AI Policy",
    description:
      "How Assembly handles workspace data across its AI capabilities: Assembly Assistant, third-party AI assistant connections via MCP, and the AI app builder.",
    path: "/legal/ai-policy",
  },
  privacyPolicy: {
    title: "Privacy Policy",
    description:
      "How Assembly collects, uses, safeguards, and discloses information, including your rights under GDPR, CalOPPA, and the CCPA.",
    path: "/legal/privacy-policy",
  },
  termsOfService: {
    title: "Terms of Service",
    description:
      "The terms and conditions governing your Assembly account and your use of the Assembly Services.",
    path: "/legal/terms-of-service",
  },
  // Not a page anyone searches for — this record exists for the social card. A
  // proposal is sent as a link and read in Slack or a mail client, so the
  // preview IS the first impression, and without its own record the page
  // inherited the homepage's card and previewed as the marketing site.
  poweredBy: {
    title: "Powered by Assembly",
    description:
      "Assembly is an AI app builder and client experience platform for service businesses. Build your own client portal.",
    path: "/powered-by",
  },
  proposal: {
    title: "Your proposal",
    description:
      "An app built for your firm, ready to open in your own workspace.",
    path: "/proposal",
  },
  partnerProgram: {
    title: "Assembly Partners",
    description:
      "For consultants, developers, and agencies who build Assembly for clients. Charge for the build and upkeep, and earn 20% from Assembly in year one.",
    path: "/partner-program",
  },
} as const satisfies Record<string, PageSeo>;

/**
 * Next inherits a parent's `openGraph` object wholesale, so a page that sets
 * only `title`/`description` still ships the homepage's social card. Routing
 * every page through here keeps the tab title, the card, and the canonical URL
 * from drifting apart.
 */
export function pageMetadata(
  { title, description, path }: PageSeo,
  // A card naming one app, for the two surfaces whose preview is about a
  // specific thing rather than about the site. Everything else takes OG_IMAGE.
  image: typeof OG_IMAGE = OG_IMAGE,
): Metadata {
  // The homepage title already carries the brand; every other page gets it via
  // the "%s | Assembly" template, which openGraph does not apply itself.
  const socialTitle = path === "/" ? title : `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      url: `${SITE_URL}${path}`,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image.url],
    },
  };
}
