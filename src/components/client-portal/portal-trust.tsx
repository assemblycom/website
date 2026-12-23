import { Accordion, type FAQEntry } from "@/components/home/faq";
import { QUIET_BUTTON } from "@/components/ui/quiet-button";
import { PRIMARY_CTA } from "@/components/home/cta-styles";
import { GRID_LINE } from "@/components/ui/grid-lines";
import { Reveal } from "@/components/ui/reveal";
import { SecurityCompliance } from "@/components/security/security-compliance";
import { TRUST_CENTER_URL } from "@/lib/constants";

/**
 * The claims a safety-first buyer checks, collapsed to their titles.
 *
 * Set as rows rather than as one block of prose, the way the stack section
 * above does it: these are three separate questions, and the HIPAA answer in
 * particular is a boundary a covered entity has to read in full. As a paragraph
 * it was six lines of qualification sitting under a one-line claim; as a drawer
 * it is there for the reader it is written for and out of the way of everyone
 * else.
 */
const CLAIMS: FAQEntry[] = [
  {
    question: "Encryption",
    answer: "Client data is encrypted in transit and at rest.",
  },
  {
    question: "Per-client permissions",
    answer:
      "Clients see only their own data. Permissions follow your contact and company records.",
  },
  {
    question: "Multi-factor authentication",
    answer:
      "Multi-factor authentication is available on every plan, with enforced MFA and an audit log on Advanced.",
  },
  {
    question: "HIPAA",
    // Shortened without losing a claim. The old wording opened on "ready-made
    // apps that do not use AI" and then said it again in full a sentence
    // later; the boundary is stated once now, and "because the build process
    // uses AI" went with it since the rule above it already gives the reason.
    answer:
      "HIPAA compliance with a BAA on the Advanced plan. Ready-made apps like secure messaging, file sharing, and contracts can handle PHI as long as they do not use AI. Apps built with the AI app builder are not covered. If you are a covered entity, talk to us and we will map what fits.",
  },
];

/** Clears the safety-first buyer's objections. */
export function PortalTrust({
  eyebrow,
  heading = "Enterprise-grade security for your client data",
  body = "SOC 2 Type II certified, with HIPAA, GDPR, and CCPA support. Encrypted in transit and at rest, with client-level permissions and MFA on every plan.",
  claims = CLAIMS,
  link = { label: "Visit the Trust Center", href: TRUST_CENTER_URL },
  linkPrimary = false,
  omitSeals,
  visual,
  bandClassName,
  bandOnRails,
  bandFramed,
  bandLineClass,
}: {
  /**
   * The small label over the heading, for a page whose sections all carry
   * one. Opt-in: /client-portal and the solution pages name this section
   * with the heading alone.
   */
  eyebrow?: string;
  heading?: string;
  body?: string;
  claims?: FAQEntry[];
  link?: { label: string; href: string };
  /** Set the link as the solid primary button rather than the quiet one. */
  linkPrimary?: boolean;
  /** Seal titles to leave out of the compliance band. */
  omitSeals?: string[];
  /**
   * Extra classes for the certification band alone.
   *
   * For a page drawing a column grid behind its content. The band splits
   * itself into four cells with its own hairlines, which land on QUARTERS of
   * the measure where the grid's rails land on sixths — so the two sets of
   * verticals cross at a rhythm neither of them has, which reads as a
   * rendering fault. A ground here stops the rails at the band and leaves its
   * own dividers as the only verticals in it. The rest of the section is
   * ordinary type and the rails are welcome to run behind it.
   */
  bandClassName?: string;
  /**
   * Lays the band's cells on the column rails rather than on quarters of the
   * measure — see `railAligned` in security-compliance. For the same page the
   * ground above is for: the ground stops the rails crossing the band, this
   * puts the band's own verticals where the rails would have been.
   */
  bandOnRails?: boolean;
  /**
   * The classes above close the band on all four sides, so the band must not
   * draw its own phone-only foot as well — see `framed` in
   * security-compliance.
   */
  bandFramed?: boolean;
  /** The band's cell hairlines, for a page whose guide lines have a tone of
   *  their own — see `lineClass` in security-compliance. */
  bandLineClass?: string;
  /**
   * Fills the right column when `claims` is empty — for a brief that makes the
   * security case in its paragraph rather than in rows a reader opens.
   */
  visual?: React.ReactNode;
} = {}) {
  const external = link.href.startsWith("http");
  // Nothing to put beside the claim: a caller that drops the rows and passes
  // no visual would otherwise leave half a row of empty page above the band.
  // The copy centres over the band instead, which is itself centred in the
  // measure — ranged left it read as a two-column section with the right
  // column missing.
  const solo = !claims.length && !visual;
  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-16 md:px-10 md:pt-24">
      <Reveal>
        {/* Same two-column shape as the stack section: claim and its way out on
            the left, the rows that answer it on the right. */}
        <div
          className={
            solo
              ? // `relative` holds the blur below. CENTRED FROM md, RANGED LEFT ON A PHONE. Centred type over
                // a centred band is the right shape once the band is wide
                // enough to read as the thing the copy sits on; on a phone
                // the band is two seals stacked and every other section of
                // the page opens on its left line, so this was the one block
                // whose heading started somewhere else.
                "relative mx-auto max-w-[52ch] md:text-center"
              : "grid gap-10 md:grid-cols-2 md:gap-16"
          }
        >
          {/* DARK ONLY, centred layout only (the homepage): the rails run
              straight through the heading and in dark they are bright
              enough to cross the type. A small backdrop blur behind the
              copy takes them out of focus there, its edge eased out so the
              blur has no boundary of its own. Light needs none of it. */}
          {solo ? (
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-x-24 -inset-y-12 hidden [mask-image:radial-gradient(closest-side,#000_60%,transparent)] [[data-theme=dark]_&]:block [[data-theme=dark]_&]:backdrop-blur-[3px]"
            />
          ) : null}
          <div className="relative md:self-start">
            {eyebrow ? (
              <p className="type-eyebrow mb-4 text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="type-h2 text-balance">{heading}</h2>
            <p
              className={`mt-5 text-muted-foreground ${solo ? "" : "max-w-md"}`}
            >
              {body}
            </p>
            {/* An opaque page-toned backing, so the grid rails behind this
                column stop at the button instead of showing through its
                translucent fill. */}
            <div className="mt-6 rounded-full bg-background sm:inline-block">
              <a
                href={link.href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={linkPrimary ? PRIMARY_CTA : QUIET_BUTTON}
              >
                {link.label}
              </a>
            </div>
          </div>

          {/* The same accordion treatment as the stack section above, so the
              two sets of rows on this page read as one control.

              The row HOVER used to be declared here as well, reaching into the
              accordion's markup to tint `[&>div>div]`. The accordion carries
              its own now, so this one has gone: two tints on one row stacked
              into a darker, squarer patch on the only page that set both, and a
              hover is the kind of thing that should have one definition rather
              than one per caller. The padding overrides stay — those are this
              section's own measure, not a second opinion on a shared state. */}
          {claims.length ? (
            // NO PADDING OVERRIDE. This used to carry
            // `[&>div>div>*]:pl-5 [&>div>div>*]:pr-5`, and it misaligned the
            // rows: the selector reaches the question button and the answer's
            // outer wrapper, but the answer has its own `pl-3` a level deeper,
            // which the override cannot see. So the question indented to 20px
            // and the answer to 20 + 12 = 32, and every open row set its copy
            // 12px right of the label above it.
            //
            // Dropping it rather than chasing the inner padding with a deeper
            // selector: the accordion's own `px-3` already aligns the two, and
            // without the override this list is pixel-identical to the FAQ
            // further down the page — which is what the note below says these
            // rows are for.
            <div>
              <Accordion
                items={claims}
                twoColumn={false}
                variant="divided"
                dottedRules
                flushTop={false}
                justifyAnswers
              />
            </div>
          ) : (
            visual
          )}
        </div>

        {/* The certifications close the argument the rows just made. Pulled
            out past the section's padding so the band's outer cells land on the
            rails, and opened by its own rule. It closes on the section divider
            instead of drawing a second one, so the section carries no bottom
            padding: the band runs to the end of it. */}
        <div
          className={`-mx-6 mt-14 border-t md:-mx-10 ${GRID_LINE} ${bandClassName ?? ""}`}
        >
          <SecurityCompliance
            omit={omitSeals}
            railAligned={bandOnRails}
            framed={bandFramed}
            lineClass={bandLineClass}
          />
        </div>
      </Reveal>
    </section>
  );
}
