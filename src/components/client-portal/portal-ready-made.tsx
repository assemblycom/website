import Link from "next/link";
import { QUIET_BUTTON } from "@/components/ui/quiet-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { TemplateRail } from "@/components/templates/template-rail";
import {
  IconTemplateDocuments,
  IconTemplateLibrary,
  IconTemplateMessages,
  IconTemplateOnboarding,
  IconTemplatePayments,
  IconTemplateProjects,
} from "@/components/templates/template-icons";

/**
 * The six templates that mirror the work every firm shares: onboarding,
 * document collection, project tracking, messaging, payments, and a resource
 * library — the brief's set, in its order.
 *
 * Deliberately a different set from the rail on /ai-app-builder, which is
 * vertical-tagged to prove range. Here they are framed as foundations, because
 * this section's job is to answer "I'm not a builder" before the page asks
 * anyone to build.
 *
 * Titles and descriptions are the brief's rather than the template data's: this
 * page names each app for the job it does in a portal ("Payments", not the
 * template's own longer title). Same arrangement as the rail on
 * /ai-app-builder.
 *
 * No `getTemplateBySlug` guard here, unlike that rail. It checks the committed
 * TEMPLATES array, and two of the brief's six — Messages and Payments — are
 * served from Contentful instead, so the guard silently dropped them and the
 * section rendered four rows where the brief asks for six. Every href below is
 * verified to resolve; the trade is that a retired template would 404 rather
 * than quietly lose its row.
 */
const PICKS: {
  slug: string;
  title: string;
  description: string;
  foundation: string;
  icon?: React.ReactNode;
}[] = [
  {
    slug: "client-onboarding-wizard",
    title: "Client onboarding wizard",
    description: "Multi-step flow with saved progress.",
    foundation: "Onboarding",
    icon: <IconTemplateOnboarding className="w-[26px]" />,
  },
  {
    slug: "document-collection",
    title: "Document collector",
    description: "Requested docs with upload checklist.",
    foundation: "Documents",
    icon: <IconTemplateDocuments className="w-[32px]" />,
  },
  {
    slug: "client-project-tracker",
    title: "Project tracker",
    description: "Milestones per engagement.",
    foundation: "Projects",
    icon: <IconTemplateProjects className="w-[22px]" />,
  },
  {
    slug: "messaging-app",
    title: "Messages",
    description: "Secure client messaging.",
    foundation: "Messaging",
    icon: <IconTemplateMessages className="w-[26px]" />,
  },
  {
    slug: "billing-app",
    title: "Payments",
    description: "Branded invoices clients can pay.",
    foundation: "Payments",
    icon: <IconTemplatePayments className="w-[28px]" />,
  },
  {
    slug: "client-resource-library",
    title: "Client resource library",
    description: "Branded guides for clients.",
    foundation: "Resources",
    icon: <IconTemplateLibrary className="w-[26px]" />,
  },
];

/**
 * Copy and picks are props so a vertical page can run the same rail over its
 * own set. Defaults are /client-portal's, which calls this with no props.
 */
/** The filled pill, sized to match QUIET_BUTTON so swapping one for the other keeps the layout. */
const PRIMARY_LINK =
  "block w-full rounded-full border border-transparent bg-foreground px-4 py-3 text-center text-sm text-background transition-opacity hover:opacity-90 sm:inline-block sm:w-auto sm:py-1.5 sm:text-left [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-neutral-900";

export function PortalReadyMade({
  id,
  heading = "Start with what every firm needs",
  eyebrow,
  body = "Choose from 30+ pre-made app templates, all added to a branded portal ready for your clients to use. Every one is a working app: install it, use it, or tell the builder what to change.",
  picks = PICKS,
  link = { label: "Browse templates", href: "/templates" },
  primaryLink = false,
}: {
  /** An anchor, for a section above that jumps here. */
  id?: string;
  /** A mono caps label over the heading, as the homepage sections carry. */
  eyebrow?: string;
  /** A node, so a vertical page can set a two-tone (primary / muted) heading. */
  heading?: React.ReactNode;
  body?: string;
  picks?: typeof PICKS;
  link?: { label: string; href: string };
  /** Fill the link as the page's primary button instead of the quiet outline. */
  primaryLink?: boolean;
} = {}) {
  const cards = picks.map((pick) => ({
    ...pick,
    href: `/templates/${pick.slug}`,
  }));

  return (
    <section
      id={id}
      className="mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-24"
    >
      <Reveal>
        {/* The link sits under the copy rather than off to the right of
            it. Floated right it was level with the second line of the
            paragraph and a rail's width away from it, so it read as a
            control belonging to the section's edge rather than as the
            sentence's own next step. */}
        <div className="max-w-2xl">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 className="type-h2 text-balance">{heading}</h2>
          {/* Balanced, as the build and stack sections' intros are: left to
              wrap greedily, a short line filled the first row and dropped one
              word onto the second. */}
          <p className="mt-4 max-w-2xl text-balance text-muted-foreground">
            {body}
          </p>
          <Link
            href={link.href}
            className={`mt-6 ${primaryLink ? PRIMARY_LINK : QUIET_BUTTON}`}
          >
            {link.label}
          </Link>
        </div>

        {/* Compact rows rather than cover cards: the covers here are empty
            frames (no template shots yet), so a big 5:3 panel above each title
            was mostly grey. A small square beside the text carries the same
            slot at a fraction of the height, and twelve rows fit where six
            cards did. Shared with /ai-app-builder's rail. */}
        <TemplateRail cards={cards} />
      </Reveal>
    </section>
  );
}
