// The five tools a client is asked to log in to, as tiles laid on an
// isometric floor: the floor is tilted back and turned 45 degrees, each tile
// lifts off it on its own beat, and a soft shadow stays on the floor below.
// The floor carries a faint grid that fades out at its edges. Reduced motion
// holds the tiles still.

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

/** Where each tile sits on the floor, in px from its centre. */
const SPOTS: [number, number][] = [
  [-150, -40],
  [-10, -150],
  [10, 10],
  [150, -60],
  [-60, 140],
];

export function ConsultingToolLogos() {
  return (
    <div
      role="img"
      aria-label={TOOLS.map((t) => t.name).join(", ")}
      className="relative h-[260px] w-full overflow-hidden sm:h-[340px] md:h-[460px]"
    >
      <div className="absolute left-1/2 top-1/2 size-0 scale-[0.72] [transform-style:preserve-3d] sm:scale-90 md:scale-100">
        <div
          className="absolute left-0 top-0 [transform-style:preserve-3d]"
          style={{ transform: "rotateX(55deg) rotateZ(-45deg)" }}
        >
          {/* The floor's grid, fading out from the middle. */}
          <div className="absolute -left-[320px] -top-[320px] size-[640px] bg-[linear-gradient(to_right,#e9eaed_1px,transparent_1px),linear-gradient(to_bottom,#e9eaed_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(closest-side,black,transparent)] [[data-theme=dark]_&]:bg-[linear-gradient(to_right,#202020_1px,transparent_1px),linear-gradient(to_bottom,#202020_1px,transparent_1px)]" />
          {TOOLS.map((tool, i) => {
            const [x, y] = SPOTS[i];
            return (
              <div
                key={tool.name}
                className="absolute [transform-style:preserve-3d]"
                style={{ left: x - 56, top: y - 56 }}
              >
                {/* Shadow on the floor. */}
                <div className="absolute inset-0 rounded-[22px] bg-black/[0.06] blur-md [[data-theme=dark]_&]:bg-black/60" />
                <div
                  className="relative flex size-[112px] items-center justify-center rounded-[22px] border border-[#eeeff1] bg-white p-7 [transform:translateZ(28px)] motion-safe:animate-[iso-float_7s_ease-in-out_infinite] [[data-theme=dark]_&]:border-[#2a2a2a] [[data-theme=dark]_&]:bg-[#161616]"
                  style={{ animationDelay: `${i * -1.4}s` }}
                >
                  {/* Logos turn back against the floor's 45 degrees so they
                      read upright-ish on the tile. */}
                  <span className="block size-full [transform:rotateZ(45deg)]">
                    {tool.logo}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
