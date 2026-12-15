import {
  IconChevronDown,
  IconSearch,
  IconTrackerMore,
  IconTrackerSliders,
} from "@/components/home/mock-icons";
import {
  MOCK_PRIMARY,
  MOCK_SECONDARY,
  MOCK_TITLE,
} from "@/components/ui/mock-type";

// ─────────────────────────────────────────────────────────────────────────
// V6 — A CRM BUILT AROUND COMPANIES. Fieldstone's CRM, Contacts tab: the
// product's own table (Name, Company, Status, Creation date, Interests), with
// the people at the practice's clients on it. Three of the rows are one
// company, Kestrel Logistics (the client the hero shows), so the picture says
// what the heading does: an account is a company with several people in it.
//
// Static and decorative. Built on the --mock-* family so it flips with the
// theme like the hero shot does. Phones drop Creation date and Interests
// and crop the rest at the right edge, so Name and Company stay readable.
// ─────────────────────────────────────────────────────────────────────────

const LINE = "border-[var(--mock-line)]";
const INK = "text-[color:var(--mock-ink)]";
const SOFT = "text-[color:var(--mock-ink-soft)]";

/** The theme-aware avatar swatches, in order. */
const AVATARS = [
  "bg-[var(--mock-avatar-a-bg)] text-[color:var(--mock-avatar-a-fg)]",
  "bg-[var(--mock-avatar-b-bg)] text-[color:var(--mock-avatar-b-fg)]",
  "bg-[var(--mock-avatar-c-bg)] text-[color:var(--mock-avatar-c-fg)]",
];

/** Each company keeps one swatch, so its tile matches on every row. */
const COMPANY_TINT: Record<string, string> = {
  "Kestrel Logistics": AVATARS[0],
  "Harborpoint Health": AVATARS[2],
  "Northwind Foods": AVATARS[1],
};

type Row = {
  name: string;
  email: string;
  /** One company, or a count for a contact who sits at several. */
  company: string | { count: number };
  status: "Active" | "Inactive";
  created: string;
  interests?: string[];
};

const ROWS: Row[] = [
  {
    name: "Dana Whitfield",
    email: "dana@kestrellogistics.com",
    company: "Kestrel Logistics",
    status: "Active",
    created: "Dec 11, 2026",
    interests: ["Ops review"],
  },
  {
    name: "Marcus Oyelaran",
    email: "marcus@kestrellogistics.com",
    company: "Kestrel Logistics",
    status: "Active",
    created: "Dec 11, 2026",
  },
  {
    name: "Priya Natarajan",
    email: "priya@kestrellogistics.com",
    company: "Kestrel Logistics",
    status: "Inactive",
    created: "Dec 9, 2026",
  },
  {
    name: "Tom Becker",
    email: "tom@harborpointhealth.com",
    company: "Harborpoint Health",
    status: "Active",
    created: "Nov 28, 2026",
    interests: ["Pricing", "Strategy"],
  },
  {
    name: "Elena Ruiz",
    email: "elena@northwindfoods.com",
    company: "Northwind Foods",
    status: "Inactive",
    created: "Oct 6, 2026",
  },
  {
    name: "Sam Kerr",
    email: "sam@larkspurgroup.com",
    company: { count: 2 },
    status: "Active",
    created: "Sep 14, 2026",
  },
  {
    name: "Grace Liu",
    email: "grace@harborpointhealth.com",
    company: "Harborpoint Health",
    status: "Active",
    created: "Aug 2, 2026",
  },
];

function initials(name: string) {
  const parts = name.split(" ");
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** Shared column widths, so the header and every row line up. */
const COL = {
  name: "min-w-0 flex-[1.5]",
  company: "min-w-0 flex-1 max-sm:hidden",
  status: "w-[72px] shrink-0",
  created: "w-[96px] shrink-0 max-md:hidden",
  interests: "w-[120px] shrink-0 max-md:hidden",
  more: "w-[24px] shrink-0 flex justify-end max-sm:hidden",
};

/**
 * The client firms carry their own marks rather than a letter tile, so the
 * column reads as real companies. Recoloured from the source files:
 * Kestrel's leaf in one teal, Harborpoint's building in blue, Northwind's mark
 * in green.
 */
function KestrelMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 43" className={className} aria-hidden>
      <path d="M2.30611 42.6995C1.37562 42.6995 0.531692 42.1368 0.176807 41.2756C-0.182406 40.4143 0.0166757 39.4189 0.674511 38.7611L13.2253 26.2103C14.1298 25.3101 15.5883 25.3101 16.4885 26.2103C17.393 27.1105 17.393 28.5733 16.4885 29.4735L3.93772 42.0243C3.50926 42.4571 2.92067 42.6995 2.30611 42.6995Z" fill="#0F766E" />
      <path d="M39.2566 0.126264L6.43838 32.9401C-0.416959 26.0848 -0.416959 14.9665 6.43838 8.10684C16.1934 -1.64816 39.2566 0.126264 39.2566 0.126264Z" fill="#0F766E" />
      <path d="M31.2717 32.9398C24.4164 39.7995 13.2981 39.7995 6.43848 32.9398L39.2567 0.125977C39.2567 0.125977 41.0311 23.1848 31.2717 32.9398Z" fill="#0F766E" />
    </svg>
  );
}

function HarborpointMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 42 57" className={className} aria-hidden>
      <path d="M0 17.1894C0 16.486 0.373312 15.8354 0.980614 15.4805L24.4903 1.74052C25.8098 0.96933 27.4684 1.92105 27.4684 3.44944V24.154L13.88 16.0536V56.2583H1.97937C0.886194 56.2583 0 55.3721 0 54.2789V17.1894Z" fill="#2563A8" />
      <path d="M27.4688 24.1797L40.2824 32.0418C40.869 32.4018 41.2266 33.0406 41.2266 33.7289V54.2795C41.2266 55.3727 40.3404 56.2589 39.2472 56.2589H29.4481C28.3549 56.2589 27.4688 55.3727 27.4688 54.2795V24.1797Z" fill="#8DB5E3" />
    </svg>
  );
}

function NorthwindMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 105 157" className={className} aria-hidden>
      <path d="M0 156.857V2.67029e-05H52.2857V104.571H78.4286C63.9977 104.571 52.2857 92.8595 52.2857 78.4286C52.2857 63.9977 63.9977 52.2858 78.4286 52.2858C92.8594 52.2858 104.571 63.9977 104.571 78.4286C104.571 92.8595 92.8594 104.571 78.4286 104.571H104.571V156.857H0Z" fill="#3F8A4F" />
    </svg>
  );
}

// Each mark sits in a tile of its own hue, the same 16px rounded square the
// letter tiles use, so a logo and a letter read as one kind of thing.
const COMPANY_MARK: Record<string, { mark: React.ReactNode; tile: string }> = {
  "Kestrel Logistics": {
    mark: <KestrelMark className="size-[9px]" />,
    tile: "bg-[#E3F3F1] [[data-theme=dark]_&]:bg-[#16302D]",
  },
  "Harborpoint Health": {
    mark: <HarborpointMark className="h-[10px] w-auto" />,
    tile: "bg-[#E5EEF8] [[data-theme=dark]_&]:bg-[#18263A]",
  },
  "Northwind Foods": {
    mark: <NorthwindMark className="h-[10px] w-auto" />,
    tile: "bg-[#E6F2E8] [[data-theme=dark]_&]:bg-[#19301E]",
  },
};

function CompanyCell({ company }: { company: Row["company"] }) {
  if (typeof company !== "string") {
    // Two stacked tiles and an underlined count, as the product draws it.
    return (
      <span className="flex items-center gap-2">
        <span className="relative size-[16px] shrink-0">
          <span
            className={`absolute left-0 top-0 size-[12px] rounded-[4px] ${AVATARS[1]}`}
          />
          <span
            className={`absolute bottom-0 right-0 flex size-[12px] items-center justify-center rounded-[4px] ring-1 ring-[var(--mock-window)] ${AVATARS[2]} text-[7px] font-medium`}
          >
            L
          </span>
        </span>
        <span
          className={`${INK} ${MOCK_PRIMARY} underline decoration-dotted underline-offset-[3px]`}
        >
          {company.count} companies
        </span>
      </span>
    );
  }
  return (
    <span className="flex min-w-0 items-center gap-2">
      {COMPANY_MARK[company] ? (
        <span
          className={`flex size-[16px] shrink-0 items-center justify-center rounded-[4px] ${COMPANY_MARK[company].tile}`}
        >
          {COMPANY_MARK[company].mark}
        </span>
      ) : (
        <span
          className={`flex size-[16px] shrink-0 items-center justify-center rounded-[4px] text-[8.5px] font-medium ${
            COMPANY_TINT[company] ?? AVATARS[0]
          }`}
        >
          {company[0]}
        </span>
      )}
      <span className={`truncate ${INK} ${MOCK_PRIMARY}`}>{company}</span>
    </span>
  );
}

function StatusPill({ status }: { status: Row["status"] }) {
  const tone =
    status === "Active"
      ? "bg-[var(--mock-positive-bg)] text-[color:var(--mock-positive-fg)]"
      : "bg-[var(--mock-warning-bg)] text-[color:var(--mock-warning-fg)]";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-[4px] ${tone} ${MOCK_SECONDARY}`}
    >
      {status}
    </span>
  );
}

/** Each interest wears a soft tint of its own, so the tags read as labels
 *  rather than as buttons. Blue and purple only: green and amber are the
 *  Status column's Active and Inactive. Tokens, so both themes are covered. */
const TAG_TINT: Record<string, string> = {
  "Ops review": "bg-[var(--mock-info-bg)] text-[color:var(--mock-info-fg)]",
  Pricing: "bg-[var(--mock-avatar-b-bg)] text-[color:var(--mock-avatar-b-fg)]",
  Strategy: "bg-[var(--mock-info-bg)] text-[color:var(--mock-info-fg)]",
};

function Interests({ tags }: { tags?: string[] }) {
  if (!tags) return <span className={`${SOFT} ${MOCK_PRIMARY}`}>—</span>;
  return (
    <span className="flex min-w-0 gap-1">
      {tags.map((tag) => (
        <span
          key={tag}
          className={`inline-flex items-center truncate rounded-full px-2 py-[4px] ${TAG_TINT[tag] ?? "bg-[var(--mock-well-2)] text-[color:var(--mock-ink)]"} ${MOCK_SECONDARY}`}
        >
          {tag}
        </span>
      ))}
    </span>
  );
}

export function ConsultingCrmVisual() {
  return (
    <div
      aria-hidden
      className={`h-full overflow-hidden rounded-t-xl border border-b-0 bg-[var(--mock-window)] ${LINE}`}
    >
      {/* On phones the screen keeps a desktop-ish width and runs off the
          right edge, a cropped screenshot, rather than squeezing every column
          into a few letters. */}
      <div className="flex h-full flex-col">
        {/* Title bar: the app's name, an overflow menu and Create. */}
        <div
          className={`flex shrink-0 items-center justify-between border-b px-4 py-3 md:px-5 ${LINE}`}
        >
          <span className={`${INK} ${MOCK_TITLE}`}>CRM</span>
          <span className="flex items-center gap-2">
            <span
              className={`flex size-[26px] cursor-pointer items-center justify-center rounded-[4px] border transition-colors duration-150 hover:bg-[var(--mock-well-2)] [[data-theme=dark]_&]:hover:bg-[var(--mock-well)] ${LINE} [[data-theme=dark]_&]:border-[var(--mock-well-3)] ${INK} max-sm:hidden [&>svg]:size-[12px]`}
            >
              <IconTrackerMore />
            </span>
            <span
              className={`flex cursor-pointer items-center gap-1.5 rounded-[4px] bg-[var(--mock-cta)] px-2.5 py-[7px] transition-opacity hover:opacity-85 text-[color:var(--mock-window)] ${MOCK_PRIMARY} [&>svg]:size-[10px]`}
            >
              Create
              <IconChevronDown />
            </span>
          </span>
        </div>

        {/* Tabs. Contacts is open: people, each tied to their company. */}
        <div className={`flex shrink-0 gap-5 border-b px-4 md:px-5 ${LINE}`}>
          <span className={`cursor-pointer py-2.5 transition-colors duration-150 hover:text-[color:var(--mock-ink)] ${SOFT} ${MOCK_PRIMARY}`}>Companies</span>
          <span
            className={`-mb-px border-b-[1.5px] border-[var(--mock-ink)] py-2.5 ${INK} ${MOCK_PRIMARY}`}
          >
            Contacts
          </span>
        </div>

        {/* Toolbar. */}
        <div
          className={`flex shrink-0 items-center justify-between gap-3 border-b px-4 py-2 md:px-5 ${LINE}`}
        >
          <span
            className={`flex w-[200px] min-w-0 cursor-text items-center gap-1.5 rounded-[4px] border px-2 py-[6px] transition-colors duration-150 hover:bg-[var(--mock-well-2)] [[data-theme=dark]_&]:hover:bg-[var(--mock-well)] max-sm:w-auto max-sm:flex-1 ${LINE} [[data-theme=dark]_&]:border-[var(--mock-well-3)] ${SOFT} ${MOCK_SECONDARY} [&>svg]:size-[11px]`}
          >
            <IconSearch />
            Find in view…
          </span>
          <span
            className={`flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-2 py-[6px] transition-colors duration-150 hover:bg-[var(--mock-well-2)] [[data-theme=dark]_&]:hover:bg-[var(--mock-well)] ${LINE} [[data-theme=dark]_&]:border-[var(--mock-well-3)] ${INK} ${MOCK_SECONDARY} [&>svg]:size-[11px]`}
          >
            <IconTrackerSliders />
            View
          </span>
        </div>

        {/* The table. */}
        <div className="min-h-0 flex-1 px-4 md:px-5">
          <div
            className={`-mx-2 flex items-center gap-4 border-b px-2 py-2.5 ${LINE} ${SOFT} ${MOCK_SECONDARY}`}
          >
            <span className={COL.name}>Name</span>
            <span className={COL.company}>Company</span>
            <span className={COL.status}>Status</span>
            <span className={COL.created}>Creation date</span>
            <span className={COL.interests}>Interests</span>
            <span className={COL.more} />
          </div>
          {ROWS.map((row, i) => (
            <div
              key={row.email}
              // Rows light on hover, full width of the table, like the
              // product's own list.
              className={`group/row -mx-2 flex cursor-pointer items-center gap-4 rounded-[6px] border-b px-2 py-2.5 transition-colors duration-150 hover:bg-[var(--mock-well-2)] [[data-theme=dark]_&]:hover:bg-[var(--mock-well)] ${LINE}`}
            >
              <span className={`flex items-center gap-2.5 ${COL.name}`}>
                <span
                  className={`flex size-[26px] shrink-0 items-center justify-center rounded-full text-[9.5px] font-medium ${
                    AVATARS[i % AVATARS.length]
                  }`}
                >
                  {initials(row.name)}
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className={`truncate ${INK} ${MOCK_PRIMARY}`}>
                    {row.name}
                  </span>
                  <span className={`truncate ${SOFT} ${MOCK_SECONDARY}`}>
                    {/* On a phone the Company column is gone, so the
                        company takes the sub-line the email had. */}
                    <span className="max-sm:hidden">{row.email}</span>
                    <span className="sm:hidden">
                      {typeof row.company === "string"
                        ? row.company
                        : `${row.company.count} companies`}
                    </span>
                  </span>
                </span>
              </span>
              <span className={COL.company}>
                <CompanyCell company={row.company} />
              </span>
              <span className={COL.status}>
                <StatusPill status={row.status} />
              </span>
              <span className={`${COL.created} ${INK} ${MOCK_SECONDARY}`}>
                {row.created}
              </span>
              <span className={COL.interests}>
                <Interests tags={row.interests} />
              </span>
              <span className={`${COL.more} ${SOFT} transition-colors duration-150 group-hover/row:text-[color:var(--mock-ink)] [&>svg]:size-[12px]`}>
                <IconTrackerMore />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
