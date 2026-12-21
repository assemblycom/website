import {
  ARCHITECT_PHOTO,
  AssemblyMark,
  FIRM_LOGO,
  CARD_BODY,
  CARD_PAD,
  CARD_TITLE,
  PORTAL_BRAND,
  PORTAL_BRAND_VARS,
} from "@/components/enterprise/parts";
import {
  IconTrackerList,
  IconClipboard,
  IconUsers,
} from "@/components/home/mock-icons";
import {
  MOCK_MICRO,
  MOCK_PRIMARY,
  MOCK_SECONDARY,
} from "@/components/ui/mock-type";

// ─────────────────────────────────────────────────────────────────────────
// BUILD VS. BUY LEGEND — the three cards under the map, each with a small
// picture of its own claim set on the card's ground, copy at the foot.
//
// The map above is already a full product window, so these stay open
// compositions rather than three more cropped screens: one object per card,
// drawn from the same mock tokens and type scale so they read as the same
// product. Hover moves are CSS only and dropped under reduced motion.
// ─────────────────────────────────────────────────────────────────────────

const LINE = "border-[var(--mock-line)]";
const INK = "text-[color:var(--mock-ink)]";
const INK_SOFT = "text-[color:var(--mock-ink-soft)]";
const PANEL = `rounded-xl border bg-[var(--mock-window)] ${LINE}`;
const MOVE =
  "motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-out";

/**
 * Your platform: the client's sign-in, in the firm's name and colour. Its foot
 * fades into the card so it reads as a glimpse of the portal, not a widget.
 */
function PlatformVisual() {
  return (
    <div
      className={`w-full max-w-[280px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_62%,transparent)] ${PANEL} ${PORTAL_BRAND_VARS} ${MOVE} group-hover/card:-translate-y-1`}
    >
      <div className="flex flex-col gap-3 px-4 pb-8 pt-4 md:pb-14">
        <div className="flex items-center gap-2">
          <span className="size-5 shrink-0 overflow-hidden rounded-[5px]">
            {FIRM_LOGO}
          </span>
          <span className={`${MOCK_PRIMARY} ${INK}`}>Cedarline</span>
        </div>
        <span className={`${MOCK_SECONDARY} ${INK_SOFT}`}>
          Sign in to your portal
        </span>
        <span
          className={`rounded-md border px-2.5 py-2 ${MOCK_SECONDARY} ${INK} ${LINE}`}
        >
          dana@symphony.co
        </span>
        <span
          style={{ backgroundColor: PORTAL_BRAND }}
          className={`rounded-md py-2 text-center text-white/90 ${MOCK_SECONDARY}`}
        >
          Continue
        </span>
      </div>
    </div>
  );
}

/** The architect, the one person this card is about. */
const ARCHITECT = {
  photo: ARCHITECT_PHOTO,
  name: "Jordan Reyes",
  role: "Solutions architect",
};

function Member({
  member,
  assembly = false,
}: {
  member: { photo: string; name: string; role: string };
  /** Marks someone from Assembly with the logo on their photo, not a tag. */
  assembly?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="relative shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.photo}
          alt=""
          className="size-7 rounded-full object-cover"
        />
        {assembly ? (
          <span className="absolute -bottom-0.5 -right-1 flex size-3 items-center justify-center rounded-[3px] bg-[var(--mock-ink)] text-[color:var(--mock-window)] ring-2 ring-[var(--mock-window)]">
            <AssemblyMark className="size-[6px]" />
          </span>
        ) : null}
      </span>
      <div className="min-w-0 flex-1">
        <p className={`truncate ${MOCK_PRIMARY} ${INK}`}>{member.name}</p>
        <p className={`mt-1 truncate ${MOCK_SECONDARY} ${INK_SOFT}`}>
          {member.role}
        </p>
      </div>
    </div>
  );
}

/**
 * Your solutions architect: one person, shown the way the product shows a
 * teammate, with Assembly's mark on the photo saying where he comes from.
 */
function ArchitectVisual() {
  return (
    // One person, one pill: a contact chip rather than a roster around him.
    <div
      className={`flex items-center gap-2.5 scale-125 rounded-full bg-[var(--mock-window)] py-2 pl-2 pr-4 ${MOVE} group-hover/card:-translate-y-1`}
    >
      <Member member={ARCHITECT} assembly />
    </div>
  );
}

const LIVE =
  "bg-[var(--mock-positive-bg)] text-[color:var(--mock-positive-fg)]";
const DRAFT = "bg-[var(--mock-info-bg)] text-[color:var(--mock-info-fg)]";

/** The same three apps the map's portal carries. The new one, first, ships on hover. */
const APPS = [
  {
    icon: <IconClipboard className="size-4" />,
    label: "Patient intake",
    shift: "group-hover/card:-translate-y-1.5",
    ships: true,
  },
  {
    icon: <IconTrackerList className="size-3" />,
    label: "Client onboarding",
    shift: "",
  },
  {
    icon: <IconUsers className="size-4" />,
    label: "Partner review",
    shift: "group-hover/card:translate-y-1.5",
  },
];

function Status({ tone, children }: { tone: string; children: string }) {
  return (
    <span
      className={`whitespace-nowrap rounded-[4px] px-2 py-1 ${MOCK_MICRO} ${tone}`}
    >
      {children}
    </span>
  );
}

/** Custom applications: the business's own apps, each with its state. */
function AppsVisual() {
  return (
    // The list runs on past the last row and fades into the card, like the
    // platform card's sign-in, so it reads as part of a longer list.
    <ul className="-my-3 flex w-full max-w-[280px] flex-col gap-2 py-3 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
      {APPS.map((app) => (
        <li
          key={app.label}
          // No border: the white rows read on the grey card on their own.
          className={`flex items-center gap-2.5 rounded-xl bg-[var(--mock-window)] px-3 py-2.5 ${MOVE} ${app.shift}`}
        >
          <span
            className={`flex size-7 shrink-0 items-center justify-center rounded-md bg-[var(--mock-well-3)] ${INK_SOFT}`}
          >
            {app.icon}
          </span>
          <span className={`min-w-0 flex-1 truncate ${MOCK_PRIMARY} ${INK}`}>
            {app.label}
          </span>
          {app.ships ? (
            // Both states share one cell, so the row does not jump as they swap.
            <span className="grid shrink-0 justify-items-end">
              <span
                className={`[grid-area:1/1] ${MOVE} group-hover/card:opacity-0`}
              >
                <Status tone={DRAFT}>Draft</Status>
              </span>
              <span
                className={`[grid-area:1/1] opacity-0 ${MOVE} group-hover/card:opacity-100`}
              >
                <Status tone={LIVE}>Live</Status>
              </span>
            </span>
          ) : (
            <span className="shrink-0">
              <Status tone={LIVE}>Live</Status>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

const CARDS = [
  {
    visual: <PlatformVisual />,
    title: "Your platform",
    body: "One client experience in your brand, powered by Assembly's foundation.",
  },
  {
    visual: <ArchitectVisual />,
    // Just a name pill, so on a phone it needs far less room than the panels.
    phoneHeight: "h-[120px]",
    title: "Your solutions architect",
    body: "A forward-deployed teammate who scopes, builds, and ships with your input.",
  },
  {
    visual: <AppsVisual />,
    title: "Custom applications for your business",
    body: "The workflows only your business runs, built on the platform.",
  },
];

export function BuildBuyCards() {
  return (
    <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
      {CARDS.map((card) => (
        <li
          key={card.title}
          className={`group/card flex min-w-0 flex-col overflow-hidden rounded-3xl bg-[var(--surface)] ${CARD_PAD}`}
        >
          {/* Fixed height, so the titles sit level across the row; on a phone the cards stack, so each can be as short as its visual allows. */}
          <div
            className={`flex font-ui ${"phoneHeight" in card ? card.phoneHeight : "h-[200px]"} items-center justify-center md:h-[220px]`}
          >
            {card.visual}
          </div>
          <h3 className={`mt-6 ${CARD_TITLE}`}>{card.title}</h3>
          <p className={CARD_BODY}>{card.body}</p>
        </li>
      ))}
    </ul>
  );
}
