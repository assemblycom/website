// The five tools a client is asked to log in to, as cards on a slowly turning
// wheel. The wheel's centre sits well below the frame, so only the top of its
// arc shows: the cards rise in from the left, crest, and fall away right, and
// the frame's edges fade them out. The five repeat round the wheel so the arc
// is always full. Reduced motion holds the wheel still.

function DriveLogo() {
  return (
    <svg viewBox="0 0 87.3 78" className="size-full" aria-hidden>
      <path
        d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z"
        fill="#0066da"
      />
      <path
        d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0-1.2 4.5h27.5z"
        fill="#00ac47"
      />
      <path
        d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z"
        fill="#ea4335"
      />
      <path
        d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z"
        fill="#00832d"
      />
      <path
        d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"
        fill="#2684fc"
      />
      <path
        d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z"
        fill="#ffba00"
      />
    </svg>
  );
}

function FileLogo({ src }: { src: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className="size-full object-contain" />;
}

const TOOLS = [
  { name: "Google Drive", logo: <DriveLogo /> },
  {
    name: "Slack",
    logo: <FileLogo src="/images/logos/slack.png" />,
  },
  {
    name: "QuickBooks",
    logo: <FileLogo src="/images/logos/quickbooks.png" />,
  },
  {
    name: "DocuSign",
    logo: <FileLogo src="/images/logos/docusign.png" />,
  },
  {
    name: "Calendly",
    logo: <FileLogo src="/images/logos/calendly.png" />,
  },
];

/** The five, four times round: 20 cards, 18 degrees apart. */
const CARDS = Array.from({ length: 4 }, () => TOOLS).flat();
const STEP = 360 / CARDS.length;

export function ConsultingToolLogos() {
  return (
    <div
      role="img"
      aria-label={TOOLS.map((t) => t.name).join(", ")}
      className="relative h-[230px] w-full overflow-hidden [--r:430px] [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)] md:h-[300px] md:[--r:640px]"
    >
      {/* The wheel: a zero-size point at the circle's centre, below the
          frame, that turns. Each card hangs off it at its own angle. */}
      <div className="absolute left-1/2 top-[calc(var(--r)+80px)] size-0 motion-safe:animate-[spin_90s_linear_infinite] md:top-[calc(var(--r)+100px)]">
        {CARDS.map((tool, i) => (
          <div
            key={i}
            className="absolute left-0 top-0"
            style={{
              transform: `rotate(${i * STEP}deg) translateY(calc(var(--r) * -1))`,
            }}
          >
            <div className="flex h-[104px] w-[80px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-between rounded-[14px] border border-[#eeeff1] bg-[var(--surface)] px-2 pb-2.5 pt-6 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.25)] md:h-[136px] md:w-[104px] md:rounded-[16px] md:pt-8 [[data-theme=dark]_&]:border-[#262626] [[data-theme=dark]_&]:bg-[#141414] [[data-theme=dark]_&]:shadow-[0_14px_36px_-14px_rgba(0,0,0,0.8)]">
              <span className="size-8 md:size-10">{tool.logo}</span>
              <span className="text-[10px] text-muted-foreground md:text-xs">
                {tool.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
