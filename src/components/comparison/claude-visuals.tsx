import { IconArrowUp } from "@/components/home/build-step-visual";
import { SplitHeroPanel } from "@/components/comparison/split-hero-panel";
import { ClientApp } from "@/components/comparison/team-clients-hero-visual";
import { PlanVisual } from "@/components/comparison/product-visuals";
import {
  MOCK_BODY,
  MOCK_PRIMARY_STACKED,
  MOCK_SECONDARY,
} from "@/components/ui/mock-type";

// The comparison mocks' shared radii, so these frames read at the same scale as
// the hero and the plan shot beside them.
const FRAME = "rounded-[10px] border border-border dark-ui:border-white/15";

/**
 * V1, the hero. The left side is a plain chat frame labelled "Claude" in text
 * (no logo, per the brief): a prompt and the plan it returns. The right side is
 * the client sign-in view reused from the Lovable hero — "Welcome back, Renee" —
 * so one frame shows a Claude prompt becoming a client sign-in.
 */
export function ClaudeHeroVisual() {
  return (
    <SplitHeroPanel
      label="Where the app lives"
      blurFoot
      background="center / cover no-repeat url(/images/comparison/claude-hero-bg.webp) #111"
      onDark
      views={[
        { label: "Build in Claude", content: <ClaudeChat /> },
        { label: "Live in Assembly", content: <ClientApp /> },
      ]}
    />
  );
}

/** The Claude side: the label in text, a prompt, and the plan it returns. */
function ClaudeChat() {
  return (
    <div aria-hidden className="flex h-full select-none flex-col p-5">
      {/* Claude is named in text only — never its logo — so the frame reads as
          a neutral chat window with the model's name on it. */}
      <span
        className={`inline-flex w-fit items-center rounded-full border border-border px-3 py-1 ${MOCK_SECONDARY} text-muted-foreground dark-ui:border-white/15`}
      >
        Claude
      </span>
      <div className="mt-5 flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
        <p
          className={`max-w-[85%] self-end rounded-[10px] bg-muted px-4 py-2.5 ${MOCK_BODY} text-foreground dark-ui:bg-white/[0.08]`}
        >
          An onboarding tracker where each client sees their own steps.
        </p>
        <div className={`${FRAME} px-4 py-3`}>
          <p className={`${MOCK_BODY} text-foreground`}>Onboarding tracker</p>
          <p className={`mt-1 ${MOCK_PRIMARY_STACKED} text-muted-foreground`}>
            Each client signs in and sees only their own steps.
          </p>
        </div>
      </div>
      <div className="mt-4 flex shrink-0 items-center gap-2 rounded-full border border-border py-1.5 pl-4 pr-1.5 dark-ui:border-white/15">
        <span
          className={`flex flex-1 items-center ${MOCK_BODY} text-muted-foreground`}
        >
          <span className="mr-[3px] inline-block h-[14px] w-[1.5px] bg-foreground motion-safe:animate-caret" />
          Reply to Claude
        </span>
        <span className="flex size-8 items-center justify-center rounded-full bg-foreground text-background">
          <IconArrowUp className="size-4" />
        </span>
      </div>
    </div>
  );
}

/**
 * V3, build it in Assembly: the Lovable plan-approval mockup with a chip above
 * it naming the model that does the building (W18).
 */
export function ModelPlanVisual() {
  return (
    // Wide enough that the plan, which tops out at 620px, fills the panel's
    // height on desktop instead of sitting under a band of empty grey.
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[var(--surface)] [container-type:size] sm:aspect-[5/2]">
      {/* Plain text in the page face, set in the corner the plan leaves free.
          Hidden on a phone, where the plan runs the panel's full width and
          the copy above already names the models. */}
      <span className="absolute bottom-5 left-6 z-10 hidden text-sm text-muted-foreground sm:block">
        Model: Claude Opus 5.5
      </span>
      <PlanVisual />
    </div>
  );
}
