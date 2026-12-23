import {
  PHONE_SCREEN_FIT,
  PhoneAppBar,
  PhoneShell,
} from "@/components/home/phone-shell";
import type { ReactNode } from "react";
import { HowItWorks } from "@/components/home/how-it-works";
import { HomeFAQ } from "@/components/home/faq";
import { CTA } from "@/components/home/cta";
import { WholeStack } from "@/components/home/whole-stack";
import { Reveal } from "@/components/ui/reveal";
import { GridDivider } from "@/components/ui/grid-lines";
import {
  BUILDER_GRID_LINE,
  BUILDER_GRID_LINE_BG,
  BUILDER_RAIL_HALO_WIDE,
  BuilderGridRails,
} from "@/components/ai-app-builder/builder-grid-rails";
import { HeroSplit } from "@/components/home/v2/hero-split";
import { ProofBand } from "@/components/home/v2/proof-band";
import { Industries } from "@/components/home/v2/industries";
import { CustomerProof } from "@/components/home/v2/customer-proof";
import { PortalTrust } from "@/components/client-portal/portal-trust";
import {
  DescribeCard,
  PlanCard,
  BuildCard,
  TRACKER_PLAN_DOC,
} from "@/components/client-portal/portal-build-cards";
import { UnifiedPlatform } from "@/components/home/v2/platform-visuals";
import { IterateScreen, PlanScreen } from "@/components/home/v2/plan-screen";

// The one grey the homepage's product panels sit on: the brand's off-black
// ramp (#101010 at 80/60/40/20%) extended down to 5% on white, the same tone
// as the open step's tab, so the panel reads as a light tint of the page; 10%
// (#E7E7E7) still read as a dark slab.
const PANEL_GREY = "bg-[#f3f3f3]";
// /ai-app-builder's How it works panel: --surface with, in dark, the same
// lift at the head (.surface-ground's ramp), so the two pages' step panels are
// one object.
const STEP_GROUND =
  "bg-[var(--surface)] [[data-theme=dark]_&]:bg-[linear-gradient(to_bottom,var(--surface-lit-ground)_0%,var(--surface)_55%)]";

/**
 * ROUND 4 — the homepage as the improvement brief asks for it.
 *
 * Structurally V1 with five changes, each answering one line of the brief.
 * Everything not listed here is the shipped component, unchanged and imported
 * rather than forked, so a difference between the two versions is a difference
 * the brief asked for and not drift.
 *
 *  1. THE HERO — relaid out on the elevenlabs.io split: headline ranged left
 *     with the body beside it, the action pair under it, and one tabbed tile
 *     in place of the template strip (v2/hero-split.tsx). The message is the
 *     same COPY_VARIANTS record the live hero reads, so only the arrangement
 *     differs.
 *  2. TRUST IN THE HERO — a rating and the two compliance marks under the
 *     tile (HeroCredibility), and the logo reel folded into the numbers band
 *     below it (ProofBand) so the reel and the figures make one argument
 *     instead of two bands making it twice.
 *  3. SPECIALIZATION — the industries row, directly under the proof band, each
 *     one linking to the solution page written for it.
 *  4. CASE STUDIES — the single app-builder quote is now the featured story
 *     plus three more chosen for the value props it does not touch.
 *  5. SECURITY — a section of its own, which V1 has nowhere on the page.
 *  6. FOOTER CTA — the free plan named in the close, not only in the chips.
 *  7. UNIFIED PLATFORM — a screen per tab, where V1 lights a region in one
 *     shared mock for two of the four steps and nothing at all for the rest.
 *  8. THE GRID — /ai-app-builder's column grid in place of the two framing
 *     rails. See the content region below.
 *
 * Section order is V1's with the new sections slotted in. The one judgement
 * call: the proof band comes before the industries row, though the brief puts
 * industries "immediately after the hero". The reel reads as the bottom of the
 * hero's own trust claim, and splitting it from the hero to make room for the
 * industry links broke both. Worth flipping in a variant if it tests badly.
 */
/**
 * The logo reel, as a hero closes with it.
 *
 * Exported so a page composing its own hero can put the same band under it,
 * with the same reveal, rather than restating the pairing.
 */

export function HomeProofBand({
  rails = false,
  headroom = false,
  tight = false,
}: { rails?: boolean | "fadeIn"; headroom?: boolean; tight?: boolean } = {}) {
  return (
    <Reveal variant="fade">
      <ProofBand rails={rails} headroom={headroom} tight={tight} />
    </Reveal>
  );
}

export function HomeContentV2({
  // True where the hero passed in carries the grid itself (V2's does), so the
  // content region picks the rails up at full strength instead of fading them
  // in over its first 200px — which, under a hero that already has them, is a
  // dip in the middle of one continuous grid rather than an opening.
  heroRails = false,
  openingRule = false,
  // V3 is this page with a different hero, so it passes its own here rather
  // than forking everything below it.
  //
  // THE LOGO STRIP COMES IN WITH IT. The reel is drawn to ride up under the
  // split hero's tile and close that hero's trust claim — it is the foot of a
  // hero rather than a section of its own, which is why it carries no rules.
  // Over a hero that ends on a different shape it has nothing to sit under,
  // and its deep bottom inset leaves it stranded in white. So it belongs to
  // whichever hero wants it, and the heroes that do bring it themselves.
  hero = (
    <>
      <HeroSplit />
      <HomeProofBand rails tight />
    </>
  ),
}: {
  hero?: ReactNode;
  heroRails?: boolean;
  /** A rule across the top of the content region, above the first section. */
  openingRule?: boolean;
} = {}) {
  return (
    <>
      {hero}

      {/* THE CONTENT REGION, on /ai-app-builder's grid rather than the two
          framing rails V1 draws.

          `isolate` and `bg-background` are both load-bearing, and they are why
          the `.section-follow` wrappers that used to sit in here are gone.
          BuilderGridRails is a BACKDROP at a negative z — it needs a stacking
          context with a ground of its own to sit above, which is what these
          two give it. `.section-follow` paints that same `var(--background)`
          as a BLOCK background across the whole region, and a block background
          paints above a negative-z layer: keeping it would have hidden the
          grid completely. The wrapper's own ground is the same colour, so
          nothing about how the region looks depends on the swap.

          Sections no longer carry z-10/z-20 either. Those answered V1's rails,
          which are an OVERLAY at z-30 that the content had to be lifted
          against; this grid is behind everything by construction. */}
      <div className="relative isolate bg-background">
        <BuilderGridRails fadeTop={!heroRails} soft />

        {/* Only where the page asks for it: V2 and V3 close their hero on
            the logo band, and a rule marks where the band ends and the
            sections begin. Under the other heroes the rails opening here already say
            that, the reason /ai-app-builder dropped its own. */}
        {openingRule ? <GridDivider lineClass={BUILDER_GRID_LINE} /> : null}

        {/* Specialization before the product tour: the brief's point is that
            a visitor decides whether this is for them before they decide
            whether they like it. */}
        <Reveal variant="fade">
          <Industries />
        </Reveal>

        <GridDivider lineClass={BUILDER_GRID_LINE} />

        <Reveal variant="fade">
          {/* Each step gets its own screen rather than a region lit inside
              one shared mock — the builder and security steps had nothing to
              light at all. See v2/platform-visuals.tsx. */}
          <UnifiedPlatform />
        </Reveal>

        <GridDivider lineClass={BUILDER_GRID_LINE} />

        <Reveal variant="fade" className="steps-flat">
          {/* Shorter on a phone than the shipped 420: V2 opens on a tall
              hero with its own tile, so a half-screen visual here made the
              page read as two full-height panels in a row. */}
          {/* Screens removed for now, the blue panel kept — the same state
              the platform section above is in. Shorter than the shipped 420 on
              a phone, and a real height at sm: the default chain ends in
              `sm:h-auto`, which collapses to nothing once the panel is empty. */}
          <HowItWorks
            // Click to change step. See `manual` — this page opens on a hero
            // with its own product shot, and a second panel advancing by
            // itself a screen below it competes with it.
            manual
            // /ai-app-builder's step control above the panel, not a strip in it.
            segmented
            // /ai-app-builder's step panel: its corner, no outline, and the
            // screens' softer shadow (.how-it-works-panel).
            frameRadiusClass="rounded-3xl"
            frameSurfaceClass="how-it-works-panel bg-[var(--surface)]"
            // 460 on desktop, not the shipped 560: the platform panel above
            // draws its photograph about 450 tall and /ai-app-builder's step
            // stage is 400, so at 560 this one read as the odd one out.
            visualHeightClass="h-[320px] sm:h-[400px] md:h-[460px]"
            // Abstract glowing-line art, one piece per step, so the four read as
            // one set and the screen on each stays the subject.
            stepImages={{
              describe: {
                src: "/images/mocks/describe-lines.webp",
                alt: "Glowing blue lines on a dark ground",
              },
              plan: {
                src: "/images/mocks/plan-lines.webp",
                alt: "Glowing teal lines on a dark ground",
              },
              build: {
                src: "/images/mocks/publish-lines.webp",
                alt: "Glowing violet lines on a dark ground",
              },
              iterate: {
                src: "/images/mocks/iterate-lines.webp",
                alt: "Glowing blue lines on a dark ground",
              },
            }}
            // The product pages' own step scenes, laid over the photographs:
            // /ai-app-builder draws exactly these for Describe, Plan and
            // Build, so the homepage shows the same screens rather than a
            // second set that would drift from them. `plain` drops each
            // scene's own ground — the photograph is the ground here.
            // A CLIENT PROJECT TRACKER, not the booking calendar the product
            // page's version of these scenes runs. The three steps are one
            // session — what you typed, what came back, what got built — so
            // the prompt, the plan document and the published app all have to
            // name the same thing. /ai-app-builder keeps the calendar.
            // Every step's ground is softened and grained, so the screen laid
            // on it stays the thing in focus.
            blurSteps={["describe", "plan", "build", "iterate"]}
            // One flat grey over the line art in both themes: the streaks
            // read harsh under the screens (see STEP_GROUND).
            stepGrounds={Object.fromEntries(
              ["describe", "plan", "build", "iterate"].map((id) => [
                id,
                STEP_GROUND,
              ]),
            )}
            stepUi={{
              // CENTRED. The composer carries `sm:mt-[66px] sm:mb-auto`, which
              // is the arithmetic that drops it clear of the "Describe" heading
              // on /ai-app-builder's panel. There is no heading over it here,
              // so that offset just sat it high in the picture.
              // No ring, as /ai-app-builder's composer.
              describe: (
                // 620 WIDE FROM sm, WHICH IS THE SCENE'S OWN DESIGN WIDTH.
                // MockFit scales a scene to the frame it is given, and this
                // frame was the whole 938px panel: a 620x400 scene drawn at
                // 1.2, so the mock's 13.5px body landed at 16 and every rule
                // and radius in it grew with the type. Every step on this
                // panel is held to its design width now, so each one draws at
                // 1:1 and the four read as one set of screens rather than as
                // four zoom levels. The phone keeps the full width — the
                // scene has its own 360px box there and is already near 1:1.
                // ZOOMED 1.2 FROM md: with the panel at 460 the scene is held
                // by its height, so a wider frame did not enlarge it; the
                // composer read small on a desktop-wide photograph.
                // ON A PHONE, AT 0.78: the composer is drawn at 16px, and
                // fitted to the panel it printed at 16 beside phones at 12.5.
                // Held at 12.5/16 and as wide as the panel at that scale.
                <div className="absolute inset-y-0 left-0 right-0 [&_.template-mock-fit>div>div]:my-auto! sm:left-1/2 sm:w-[620px] sm:max-w-full sm:-translate-x-1/2 md:scale-[1.2] max-sm:[&_.template-mock-fit]:[--template-mock-scale:0.78]! max-sm:[&_.template-mock-fit>div]:h-[216px]! max-sm:[&_.template-mock-fit>div]:w-[calc((100cqw-24px)/0.78)]!">
                  {/* The short prompt on a phone, where the long one wrapped; the
                      full sentence from sm. `contents`, so the scene still measures
                      against this frame. */}
                  <div className="contents sm:hidden">
                    <DescribeCard
                      plain
                      ring={false}
                      typing
                      prompt="Add a project tracker for each client."
                    />
                  </div>
                  <div className="hidden sm:contents">
                    <DescribeCard
                      plain
                      ring={false}
                      typing
                      prompt="Add a project tracker each client sees for their own projects."
                    />
                  </div>
                </div>
              ),
              // FLUSH TO THE FOOT. The plan is a document longer than the
              // window it is read in, and it is drawn to be cut by its own
              // bottom edge — so a band of photograph under it read as the
              // document ending early rather than as a page running on. The
              // frame drops to the panel's own foot, and the card with it.
              plan: (
                // NARROWED BY ITS HEIGHT, not by its sides. From sm the card
                // is HEIGHT-bound in this frame: it fills the frame's height
                // exactly and takes whatever width that leaves, which is what
                // keeps it cut by the panel's foot rather than floating above
                // it. So insetting the sides would only have left slack for
                // MockFit to centre. Dropping the frame's top is what makes
                // the card smaller, and the foot stays where it was.
                //
                // On a phone the frame is wider than the card's own shape, so
                // MockFit sizes the card by the width and centres the slack —
                // dropping the frame to the foot there just recentres it. The
                // frame takes the card's 6:5 instead, which leaves no slack to
                // centre, and sits on the panel's floor.
                // ON A PHONE IT IS PLACED, NOT CROPPED. The phone panel is
                // 320 tall against the photograph's own 340 wide, so a frame
                // running the full width at the scene's 6:5 filled the cell
                // edge to edge: the picture survived as two 16px slivers down
                // the sides and the card was cut by the panel's floor at the
                // same time. The frame keeps the scene's shape but gives up
                // the width, so the card sits on the photograph with the
                // picture around it — which is what the Describe step does
                // and the one treatment on this panel that reads.
                // AND HELD TO THE SCENE'S 620 FROM sm — see the Describe
                // step above. The frame still runs past the panel's foot, so
                // the card is still cut by it; it is only the WIDTH that is
                // pinned, which is what takes the scale back to 1:1.
                // AND ITS OWN 400 HEIGHT, anchored past the panel's floor.
                // Pinning only the width left the 400-tall scene with slack
                // in a 464-tall frame, and MockFit centres slack — so the
                // document floated with a band of photograph under it, which
                // is the exact thing this step is drawn not to do. Given its
                // design height and hung off the bottom, it is cut by the
                // panel again.
                <>
                  {/* ON A PHONE, IN THE PHONE: the plan document on the
                      same handset as Publish, so the phone steps read as one
                      app. A FIXED SCALE, not a fit: fitted to the screen,
                      the text grew with the phone (12.5px at a 375 viewport,
                      13.4 from 390) while the bar above it did not. At 1:1
                      the body is 12.5 at every width and the document simply
                      reflows to the screen, hung from its top. */}
                  <div className="absolute inset-x-0 top-0 flex justify-center px-2 pt-4 sm:hidden">
                    <div className="w-full max-w-[290px]">
                      <PhoneShell
                        melt={false}
                        squareFoot
                        device
                        screenBg="bg-[var(--mock-window)]"
                      >
                        {/* The app's own bar, as Publish and the CRM tab draw
                            it, with the app marked a draft: this is the plan
                            before anything is built. */}
                        <PhoneAppBar title="Project tracker" tag="Draft" />
                        <div className="relative min-h-0 flex-1 pt-3 [&_.mock-edge]:rounded-none! [&_.mock-edge]:border-0! [&_.mock-edge]:shadow-none! [&_.template-mock-fit]:[--template-mock-scale:1]! [&_.template-mock-fit>div]:top-0! [&_.template-mock-fit>div]:origin-top! [&_.template-mock-fit>div]:[translate:-50%_0]! [&_.template-mock-fit>div]:h-[340px]! [&_.template-mock-fit>div]:w-full! [&_.template-mock-fit>div]:p-0! [&_.template-mock-fit_.mock-edge]:mx-0! [&_.template-mock-fit_.mock-edge]:w-full!">
                          <PlanCard
                            plain
                            tall
                            noApprove
                            doc={TRACKER_PLAN_DOC}
                          />
                        </div>
                      </PhoneShell>
                    </div>
                  </div>
                  {/* From sm, the builder's own plan view filling the panel:
                      the thread, the requirements card, and the composer with
                      Approve, with no sidebar. A window on the gradient,
                      inside the stage's inset and open at the panel's foot. */}
                  <div className="absolute left-1/2 top-0 hidden w-[760px] max-w-full -translate-x-1/2 sm:-bottom-6 sm:block md:-bottom-10">
                    <PlanScreen />
                  </div>
                </>
              ),
              // FLUSH TO THE FOOT. This scene is WIDTH-bound in the panel —
              // it takes the full measure and whatever height that leaves —
              // so pulling the frame's bottom past the floor did nothing but
              // re-centre the card in a taller box, and it sat ~56px above
              // the photograph's foot reading as a short card rather than as
              // a screen the panel is cropping. The frame takes the scene's
              // own aspect at each breakpoint instead, which leaves no slack
              // for MockFit to centre, and sits on the floor.
              //
              // The negative bottom is how it reaches that floor: every step
              // here is drawn inside an inset box (inset-4 / 6 / 10), so
              // `bottom-0` is the inset's foot and still left the panel's own
              // padding showing under the screen. These numbers cancel it.
              build: (
                <>
                  {/* ON A PHONE, A PHONE: the board in the same frame as the
                      hero and the CRM tab, drawn at the screen's own width
                      (scale 1) instead of a 360px box shrunk to 0.7. Anchored
                      48px under the panel's floor so the crop always lands on
                      the screen, with a solid bezel over the photograph. */}
                  <div className="absolute inset-x-0 top-0 flex justify-center px-2 pt-4 sm:hidden">
                    {/* The CRM tab's handset (see platform-visuals): solid,
                        set from the top, run off the panel's foot. */}
                    <div className="w-full max-w-[290px]">
                      <PhoneShell
                        melt={false}
                        squareFoot
                        device
                        screenBg="bg-[var(--mock-window)]"
                      >
                        {/* A FIXED 12.5/11.5 SCALE (see Plan): the board is
                            drawn at the mock scale's 11.5 and lands at 12.5,
                            Plan's size, at every phone width, its bar at
                            Plan's 39px from the screen's top. Width is the
                            screen's at that scale, so the rules still run
                            edge to edge; the foot is cropped by the panel. */}
                        <div
                          className={`relative min-h-0 flex-1 [&_.mock-edge]:rounded-none [&_.mock-edge]:border-0 ${PHONE_SCREEN_FIT} [&_.template-mock-fit_.mock-edge]:w-full!`}
                        >
                          <BuildCard plain tracker tall closedRight menuBar />
                        </div>
                      </PhoneShell>
                    </div>
                  </div>
                  <div className="mock-edge-strong absolute hidden sm:block sm:inset-x-0 sm:aspect-auto sm:-bottom-6 sm:top-0 sm:-translate-y-8 md:-bottom-36">
                    <BuildCard plain tracker tall closedRight />
                  </div>
                </>
              ),
              // The chat alone, on the photograph — no window and no table.
              // Its scene is landscape like the others now, so it needs none
              // of the taller frame the portrait rail card used to want.
              iterate: (
                // 680 WIDE FROM sm, the chat scene's own design width. Given
                // the whole panel it was drawn at 1.5, which put a 13.5px
                // message at 19 — larger than the section's own body copy, on
                // the one step whose subject is a chat window.
                // The builder window on phones too, inset and with a tighter
                // gutter: white chat bubbles on the artwork were the one step
                // on a phone that wasn't a dark screen.
                // ON A PHONE, NO COMPOSER: the window takes the height of the
                // exchange and sits centred in the panel as a whole card,
                // rounded at the foot too, rather than cropped by the floor.
                <div className="absolute inset-0 flex items-center [&>div]:px-4 sm:block sm:inset-x-auto sm:left-1/2 sm:top-0 sm:w-[760px] sm:max-w-full sm:-translate-x-1/2 sm:-bottom-6 sm:[&>div]:px-8 md:-bottom-10">
                  <IterateScreen />
                </div>
              ),
            }}
          />
        </Reveal>

        <GridDivider lineClass={BUILDER_GRID_LINE} />

        {/* The customer stories, then the capability index they raise: a
            visitor convinced by the stories is the one who then asks what is
            actually in the box. */}
        <Reveal variant="fade">
          <CustomerProof />
        </Reveal>

        <GridDivider lineClass={BUILDER_GRID_LINE} />

        {/* THE RAILS GO SOFT UNDER THE INDEX, IN DARK ONLY. This block is
            plain reading — nine dotted rules and their labels — and in dark
            the rails crossing it are the brightest lines in the stretch,
            drawn at full strength straight through the list. The FAQ below
            solves the same problem with an opaque ground, but that takes the
            grid out of a whole screen of the page; here a small backdrop blur
            keeps the grid present and takes it out of focus, so it reads as
            the surface the list sits on rather than as lines over the text.
            Now a fade rather than a blur, in both themes: the page ground at
            40% over the rails, so they recede behind the list but still read
            as the same grid as the sections around it. */}
        {/* A shorter foot than the stack's own: with Security's top padding
            on the other side of the rule, the full 96px left the widest gap
            on the page (about 225px, against about 170 elsewhere). */}
        <div className="relative md:[&_#whole-stack]:pb-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-background/40"
          />
          <div className="relative">
            <Reveal variant="fade">
              {/* Nine rows, not ten. Security has a section of its own
                  directly below, with the certifications and the way through
                  to /security — so the row here was the same argument a
                  second time, and the weaker of the two. */}
              <WholeStack
                omit={["Security"]}
                // The same grey as the four-steps panel below. Dark takes
                // the raised-surface grey, one quiet step off the drawer so
                // the darker mocks still stand off it.
                fieldClass={`${PANEL_GREY} [[data-theme=dark]_&]:bg-[#262626]`}
              />
            </Reveal>
          </div>
        </div>

        <GridDivider lineClass={BUILDER_GRID_LINE} />

        {/* THE PRODUCT PAGES' SECURITY SECTION, not a homepage one.
            PortalTrust is what /client-portal and both solution pages already
            run — the claim and its way out on the left, the certification
            seals closing it. It carries its own Reveal, so there is no
            wrapper here.

            BETWEEN THE STACK AND THE FAQ, not before them. The capability
            index and the FAQ are the same object twice: a sticky heading in
            the left column and a list of dotted rules you open in the right.
            Run back to back they read as one very long accordion that changes
            subject halfway. The security section is the page's one block with
            a band of its own, so it breaks the pair and closes the product
            argument where a buyer actually asks the question.

            THE GRID RUNS BEHIND IT. An earlier pass grounded the whole
            section to stop the rails fighting the seal band's own dividers,
            and that took the grid out of a full screen of the page. Only the
            BAND needs the ground — see `bandClassName` — so the rails are
            back everywhere else.

            Only the heading, lead and link are this page's: the brief asks
            the homepage to link out to the security centre, where the product
            pages send a reader to the Trust Center. */}
        <PortalTrust
          eyebrow="Security"
          heading="Client data your clients can trust you with"
          body="Your apps inherit the platform's security rather than reinventing it. SOC 2 Type II certified, with HIPAA, GDPR and CCPA support."
          link={{ label: "How Assembly keeps data safe", href: "/security" }}
          linkPrimary
          // NO ROWS TO OPEN. The four claims are drawn with the FAQ's own
          // accordion, which is exactly what made this stretch of the page
          // read as three identical lists in a row. The seals say the same
          // thing in a shape nothing else here uses, and the detail behind
          // them is one click away on /security — which is what the link is
          // for. The product pages keep their rows; only the homepage drops
          // them.
          claims={[]}
          // The band's frame below closes it on all four sides, so the band
          // itself must not also draw the phone-only rule it normally uses to
          // close its last row — the two landed a pixel apart under the bottom
          // two seals and read as a doubled line.
          bandFramed
          // ONE TONE FOR EVERY LINE ON THIS PAGE. The band's hairlines were
          // --border, a step darker than the rails running past it, so a
          // column handed over from a faint rail to a darker divider and the
          // grid read as two colours. They take the rails' own tone now, as
          // the band's frame and the FAQ's side rules below do.
          bandLineClass={BUILDER_GRID_LINE_BG}
          // AND ITS OWN SIDE EDGES. The band draws hairlines only BETWEEN
          // its cells — "the outer edges get nothing", as
          // security-compliance.tsx puts it, because on /security and
          // /client-portal those edges ARE the page's rails, which the band is
          // pulled out to meet. Grounding it here to stop the rails crossing
          // it took those two lines with them, and the outer cells were left
          // open on the left and right. Barely visible in light; plainly
          // broken in dark.
          //
          // A HARD 2px RING BEFORE THE SOFT HALO, which is why this no longer
          // takes BUILDER_RAIL_HALO_WIDE as it is. The rails are 1px spans
          // centred on the measure's sixths, so the outer two straddle the
          // band's own edges — half a pixel of rail sits OUTSIDE the band's
          // border on each side, and the soft halo is only ~65% opaque that
          // close in, so it never quite covered it. A faint line half a pixel
          // from a solid one reads as a doubled edge. The crisp ring covers
          // the overhang outright; the 96px halo still does its own job of
          // fading the rails out above and below.
          //
          // AND ITS FOOT. The closing rule used to be a GridDivider after this
          // section, and it was never visible: the band is taller than the
          // section that holds it and paints an opaque ground, so the divider
          // landed behind it. The seals sat in a box open at the bottom. The
          // border belongs on the band itself, which is the thing being
          // closed.
          //
          // ONE TONE ON ALL FOUR SIDES, and NO border-x. The band is a box
          // drawn in three greys: its cells were separated by `gap-px`, so the
          // hairlines inside it were --border, while the top edge came in at
          // the grid line's lighter --color-grid. Against the FAQ's own side
          // rules below — also --border — the top of the band read as a
          // different line from the rest of it, and the column the two share
          // changed weight halfway down. Every drawn edge here is one tone
          // now; the rails behind stay fainter, which is what a backdrop
          // should be.
          //
          // The sides are gone from here because a border paints INSIDE the
          // box — its left edge covered 120 to 121 while the rail behind it
          // covers 119.5 to 120.5, and the pair read as one thick, off-centre
          // line. SecurityCompliance draws all seven of the band's verticals
          // as rail-geometry spans instead (see `railAligned`), the same fix
          // the FAQ's own sides take below. Under 1200px there are no rails to
          // collide with and the spans are not drawn, so the border comes back
          // to close the band.
          bandClassName={`relative border-b max-[1199px]:border-x ${BUILDER_GRID_LINE} bg-background shadow-[0_0_0_2px_var(--background),0_0_96px_10px_var(--background)]`}
          // ON THE RAILS. The band divided the measure into quarters while the
          // page divides it into sixths, so its hairlines and the rails above
          // and below it ran at two rhythms a pixel or so apart — read as a
          // doubled line rather than as a grid. Six cells with the ends left
          // empty puts every vertical in the band on a rail.
          bandOnRails
        />

        {/* THE FAQ TAKES THE PAGE GROUND AND THE WIDE RAIL HALO, for the
            reason /ai-app-builder's does: it is the one block here with no
            fill of its own, so six rails would run straight down through the
            questions and cross every dotted rule — a grid laid over the part
            of the page that is plain reading. An opaque ground interrupts
            them, and the halo fades them out either side of it instead of
            cutting all six on one scanline. */}
        {/* md:pt-12: the security band above has no foot of its own, so
            without it the FAQ opened about 50px closer than any other
            section does to the one before it. */}
        <div
          className={`relative bg-background md:pt-12 ${BUILDER_RAIL_HALO_WIDE}`}
        >
          {/* THE MEASURE'S OWN SIDES, redrawn. The ground above is what stops
              six rails running down through the questions, but it takes the
              OUTER two with them — and those are the ones holding the block
              on the page, so the FAQ was the one section floating free of the
              grid. Drawn at the band's weight rather than the rails', for the
              same reason the band's are: a line that has to be read against
              plain type, with no fill behind it, needs more than 5.5%. */}
          {/* TWO SPANS, NOT A border-x, and that is the whole point of the
              shape. A border is drawn INSIDE the 1200 box — its left edge
              lands on 120 and covers 120 to 121 — while the rail behind it is
              a `w-px -translate-x-1/2` span centred on 120, covering 119.5 to
              120.5. Half a pixel apart, the two paint 1.5px of line between
              them, which is the doubled rule down the FAQ's left side (and
              its right). These spans take the rails' own geometry, so each
              one lands exactly on the rail it is redrawing and the two read
              as one line at the band's weight. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-[1200px] -translate-x-1/2"
          >
            <span
              className={`absolute inset-y-0 left-0 w-px -translate-x-1/2 ${BUILDER_GRID_LINE_BG}`}
            />
            <span
              className={`absolute inset-y-0 right-0 w-px translate-x-1/2 ${BUILDER_GRID_LINE_BG}`}
            />
          </div>
          <Reveal variant="fade">
            {/* -ml-3 so the questions start on the measure, level with the
                heading and with the ruled list in the section above. Left
                only: the right edge stays on the page margin. */}
            <HomeFAQ listClassName="-ml-3" />
          </Reveal>
        </div>

        {/* Full-bleed: the seam between the page and its close. The CTA sits
            INSIDE the region, so the grid carries on behind it and this is a
            rule rather than an ending — the grid's own foot is the mask on
            the rails. */}
        <GridDivider fullBleed lineClass={BUILDER_GRID_LINE} />

        {/* The free plan stated in the close itself. V1 leaves it to the two
            chips under the buttons, which are the smallest type on the page
            and the last thing read — the brief asks for it reinforced, and a
            heading is where a visitor weighing the cost is looking. */}
        <CTA
          transparent
          // ONE LINE, NOT TWO SENTENCES BROKEN ACROSS A <br>. "Start free. /
          // Stay free until it earns its keep." set a short first line over a
          // long second one, so the two halves read as a heading and a
          // subheading rather than as one title — and the hard break was doing
          // that, not the measure. A single clause needs no break at all.
          heading="Start free and stay free"
          subheading={
            <>
              Get started for free, with no credit card required.
              <br className="hidden md:inline" /> Upgrade only when you need
              more.
            </>
          }
        />
      </div>
    </>
  );
}
