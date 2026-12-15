// The five tools a client is asked to log in to, as tiles laid on an
// isometric floor: the floor is tilted back and turned 45 degrees, each tile
// stands just off it. No shadows.
// The floor carries a faint grid that fades out at its edges. Still: no
// motion.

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

/** A tidy plus on the floor: one tile in the middle, one at each point.
 *  Seen from the corner, that reads as a diamond of five. */
const GAP = 136;
const SPOTS: [number, number][] = [
  [-GAP, -GAP],
  [GAP, -GAP],
  [0, 0],
  [-GAP, GAP],
  [GAP, GAP],
];
const TILE = 120;
/** The floor's tilt. Logos are stretched back by 1/cos of it so they stand
 *  upright on their tiles instead of reading squashed. */
const TILT = 55;
const UNSQUASH = 1 / Math.cos((TILT * Math.PI) / 180);

export function ConsultingToolLogos() {
  return (
    <div
      role="img"
      aria-label={TOOLS.map((t) => t.name).join(", ")}
      className="relative h-[280px] w-full overflow-hidden sm:h-[320px] md:h-[360px]"
    >
      <div className="absolute left-1/2 top-1/2 size-0 scale-[0.6] [transform-style:preserve-3d] sm:scale-[0.72] md:scale-[0.8]">
        <div
          className="absolute left-0 top-0 [transform-style:preserve-3d]"
          style={{ transform: `rotateX(${TILT}deg) rotateZ(-45deg)` }}
        >
          {/* The floor's grid, lined up with the tiles' edges and fading out
              from the middle. */}
          <div className="absolute -left-[380px] -top-[380px] size-[760px] bg-[linear-gradient(to_right,#ececef_1px,transparent_1px),linear-gradient(to_bottom,#ececef_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(closest-side,black_35%,transparent)] [[data-theme=dark]_&]:bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)]" />
          {TOOLS.map((tool, i) => {
            const [x, y] = SPOTS[i];
            return (
              <div
                key={tool.name}
                className="absolute [transform-style:preserve-3d]"
                style={{
                  left: x - TILE / 2,
                  top: y - TILE / 2,
                  width: TILE,
                  height: TILE,
                }}
              >
                {/* The tile's edge: a slab one step darker, under the face,
                    so each tile has a little thickness. */}
                <div className="absolute inset-0 rounded-[24px] bg-[#e7e8eb] [transform:translateZ(8px)] [[data-theme=dark]_&]:bg-[#0f0f0f]" />
                <div className="absolute inset-0 flex items-center justify-center rounded-[24px] border border-[#e7e8eb] bg-white [transform:translateZ(16px)] [[data-theme=dark]_&]:border-[#262626] [[data-theme=dark]_&]:bg-[#171717]">
                  <span
                    className="block size-11"
                    style={{
                      transform: `rotateZ(45deg) scaleY(${UNSQUASH})`,
                    }}
                  >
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
