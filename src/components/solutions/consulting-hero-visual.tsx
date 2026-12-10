import {
  BrandedPortalVisual,
  type PortalApp,
} from "@/components/ai-app-builder/branded-portal-visual";
import {
  IconCalendarDays,
  IconCard,
  IconChat,
  IconCheckCircle,
  IconClock,
  IconFile,
  IconHome,
} from "@/components/home/mock-icons";
import {
  MOCK_BODY,
  MOCK_MICRO,
  MOCK_PRIMARY,
  MOCK_SECONDARY,
} from "@/components/ui/mock-type";

// ─────────────────────────────────────────────────────────────────────────
// V1 — THE CONSULTING HERO SHOT. Fieldstone Advisory's branded client home,
// seen by one client, Kestrel Logistics. The same product chrome the
// marketing-agency and accounting hero shots run (BrandedPortalVisual), with
// this practice's colour and this client's home open.
//
// The whole claim of the page is that each client already has one effortless,
// branded place to work with the practice — so the hero shows that place, not
// a picker or the builder. The nav is the client's: Home, Messages, Files,
// Project tracker, Invoices. The open screen is Home, with the three things a
// client lands to check: where the engagement stands, the latest deliverable,
// and the decision waiting on them.
//
// This is the one visual built for the first pass; V4–V9 are held as titled
// slots (see the page) for the frame restyle. Static — no motion.
// ─────────────────────────────────────────────────────────────────────────

const LINE = "border-[var(--mock-line)]";

/** The client's nav. Home is open; the rest are the portal's stock rows. */
const CLIENT_NAV: PortalApp[] = [
  { icon: <IconHome />, label: "Home" },
  { icon: <IconChat />, label: "Messages" },
  { icon: <IconFile />, label: "Files" },
  { icon: <IconCalendarDays />, label: "Project tracker" },
  { icon: <IconCard />, label: "Invoices" },
];

/** A home card: an icon tile, a kicker, the thing itself, and a trailing note. */
function HomeCard({
  icon,
  kicker,
  title,
  children,
}: {
  icon: React.ReactNode;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex items-start gap-3 rounded-[10px] border bg-[var(--mock-window)] p-3 ${LINE}`}
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-[6px] bg-[var(--mock-well-2)] text-[color:var(--mock-ink)] [&>svg]:size-[15px]">
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          className={`text-[color:var(--mock-ink-soft)] ${MOCK_MICRO}`}
        >
          {kicker}
        </span>
        <span className={`truncate text-[color:var(--mock-ink)] ${MOCK_PRIMARY}`}>
          {title}
        </span>
        <span className="mt-0.5">{children}</span>
      </span>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      {/* Who the client is, and a quiet welcome — the practice's own greeting. */}
      <div className="flex items-baseline justify-between gap-2">
        <span className={`text-[color:var(--mock-ink)] ${MOCK_BODY}`}>
          Welcome back, Kestrel Logistics
        </span>
        <span className={`text-[color:var(--mock-ink-soft)] ${MOCK_MICRO}`}>
          Fieldstone Advisory
        </span>
      </div>

      <HomeCard
        icon={<IconCalendarDays />}
        kicker="Operations review"
        title="Phase 2 of 3"
      >
        {/* A three-step progress rail: two filled, one to go. */}
        <span className="mt-1 flex items-center gap-1.5">
          {[true, true, false].map((done, i) => (
            <span
              key={i}
              className={`h-[5px] flex-1 rounded-full ${
                done
                  ? "bg-[var(--mock-ink)]"
                  : "bg-[var(--mock-well-2)]"
              }`}
            />
          ))}
        </span>
      </HomeCard>

      <HomeCard
        icon={<IconFile />}
        kicker="Latest deliverable"
        title="Warehouse cost model v2"
      >
        <span
          className={`flex items-center gap-1.5 text-[color:var(--mock-ink-soft)] ${MOCK_SECONDARY}`}
        >
          <IconCheckCircle className="size-[11px] text-[color:var(--mock-positive-fg)]" />
          Shared 2 days ago
        </span>
      </HomeCard>

      <HomeCard
        icon={<IconClock />}
        kicker="Decision needed"
        title="Vendor shortlist"
      >
        <span
          className={`inline-flex items-center rounded-[4px] bg-[var(--mock-well-2)] px-1.5 py-[3px] text-[color:var(--mock-ink)] ${MOCK_MICRO}`}
        >
          Due Jan 15
        </span>
      </HomeCard>
    </div>
  );
}

export function ConsultingHeroVisual() {
  return (
    <BrandedPortalVisual
      brand="Fieldstone Advisory"
      brandMark={<span className="text-[9px] font-medium leading-none">F</span>}
      // A deep slate the practice might pick from the design-system accents;
      // the frame restyle (Owner: Ana) settles the final palette.
      brandColor="#2A3342"
      stock={CLIENT_NAV}
      apps={[]}
      activeLabel="Home"
      title={<span className={MOCK_BODY}>Home</span>}
      navOnPhone={false}
      appsBreak={false}
    >
      <HomeScreen />
    </BrandedPortalVisual>
  );
}
