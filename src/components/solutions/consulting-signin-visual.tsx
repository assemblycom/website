import { GoogleIcon } from "@/components/ui/google-icon";
import {
  MOCK_MICRO,
  MOCK_PRIMARY,
  MOCK_SECONDARY,
} from "@/components/ui/mock-type";

// ─────────────────────────────────────────────────────────────────────────
// V4 — ONE PLACE FOR EACH CLIENT. Fieldstone's own front door: its brand
// panel on the left and the sign-in on the right. The problem section above
// shows a pile of other vendors' sign-ins; this is the one that replaces
// them, in the practice's colour, with its mark.
//
// The brand panel wears the hero's stone with the mark large in its centre,
// so the sign-in and the portal behind it read as one practice. On phones the
// panel drops out and the form takes the whole window. Static and decorative.
// ─────────────────────────────────────────────────────────────────────────

const LINE = "border-[var(--mock-line)]";
const INK = "text-[color:var(--mock-ink)]";
const SOFT = "text-[color:var(--mock-ink-soft)]";
/** Tileable grey noise, the same grain the build cards use. */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/**
 * The panel's art: a bright burst of colour rays from just off centre,
 * drawn as two blurred conic gradients (wide soft bands under fine streaks)
 * with a white core. CSS rather than an image, so it scales to any panel.
 */
const BURST_WIDE =
  "conic-gradient(from 200deg at 48% 52%, #f4f6f8 0deg, #2f8fe8 28deg, #f4f6f8 52deg, #ef3f5f 80deg, #f4f6f8 104deg, #15c25a 130deg, #15c25a 170deg, #f4f6f8 196deg, #2f8fe8 226deg, #ef3f5f 256deg, #f4f6f8 282deg, #15c25a 312deg, #2f8fe8 338deg, #f4f6f8 360deg)";
const BURST_STREAKS =
  "repeating-conic-gradient(from 0deg at 48% 52%, rgba(255,255,255,0.55) 0deg, rgba(255,255,255,0) 3deg, rgba(255,255,255,0) 9deg, rgba(255,255,255,0.35) 11deg, rgba(255,255,255,0) 14deg)";

function Burst() {
  return (
    <div aria-hidden className="pointer-events-none absolute -inset-[12%]">
      <div className="absolute inset-0 blur-[18px]" style={{ backgroundImage: BURST_WIDE }} />
      <div className="absolute inset-0 blur-[3px] mix-blend-soft-light" style={{ backgroundImage: BURST_STREAKS }} />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 48% 52%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.35) 10%, transparent 34%)",
        }}
      />
    </div>
  );
}

export function ConsultingSignInVisual() {
  return (
    <div
      aria-hidden
      className={`flex h-full flex-col overflow-hidden rounded-t-xl border border-b-0 bg-[var(--mock-window)] ${LINE}`}
    >
      <div className="flex min-h-0 flex-1">
        {/* The practice's panel. */}
        <div
          className="relative flex w-1/2 shrink-0 items-center overflow-hidden justify-center text-white max-md:hidden"
          style={{ backgroundColor: "#f4f6f8" }}
        >
          <Burst />
          {/* Grain over everything, so it reads as a surface, not a flat vector. */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay"
            style={{ backgroundImage: GRAIN, backgroundSize: "160px 160px" }}
          />
        </div>

        {/* The sign-in. */}
        <div className="flex min-w-0 flex-1 items-center justify-center px-6 py-8">
          <div className="flex w-full max-w-[280px] flex-col gap-4">
            {/* Above the mock scale's title on purpose: on a sign-in the
                heading is the screen's one big line, and at 13.5px it read as
                a label over the buttons. */}
            <span className={`pb-1 text-center ${INK} text-[17px] leading-[1.25]`}>
              Sign in to Fieldstone
            </span>

            <span
              className={`flex h-[32px] items-center justify-center gap-2 rounded-[4px] border ${LINE} [[data-theme=dark]_&]:border-[var(--mock-well-3)] ${INK} ${MOCK_PRIMARY}`}
            >
              <GoogleIcon className="size-[12px]" />
              Continue with Google
            </span>

            <span className={`flex items-center gap-2 ${SOFT} ${MOCK_MICRO}`}>
              <span className="h-px flex-1 bg-[var(--mock-line)]" />
              or
              <span className="h-px flex-1 bg-[var(--mock-line)]" />
            </span>

            <span className="flex flex-col gap-1.5">
              <span className={`${INK} ${MOCK_SECONDARY}`}>Email</span>
              <span
                className={`flex h-[32px] items-center rounded-[4px] border ${LINE} [[data-theme=dark]_&]:border-[var(--mock-well-3)] px-2.5 ${INK} ${MOCK_PRIMARY}`}
              >
                dana@kestrellogistics.com
                <span className="ml-px inline-block h-[11px] w-px animate-caret bg-[var(--mock-ink)] motion-reduce:animate-none" />
              </span>
            </span>

            <span
              // Fieldstone's stone in light; in dark it sinks into the panel, so
              // it takes the near-white CTA like the rest of the dark mock UI.
              className={`flex h-[32px] items-center justify-center rounded-[4px] bg-[#3D3530] text-white [[data-theme=dark]_&]:bg-[var(--mock-cta)] [[data-theme=dark]_&]:text-[color:var(--mock-window)] ${MOCK_PRIMARY}`}
            >
              Email me a sign-in link
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
