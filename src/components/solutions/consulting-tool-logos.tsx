"use client";

// The five tools a client is asked to log in to, as a list on a grey card,
// in the style of the partner program's client list: hovering a row slides a
// white pill onto it and shows what that tool wants from the client before
// they can get in. Decorative: the hover demos the picture.

import { useState } from "react";
import { IconLock } from "@/components/home/mock-icons";

// Rows are a fixed height so the pill can move by index alone.
const ROW_PX = 48;
// Where the pill rests when nothing is hovered.
const DEFAULT_ROW = 2;

// The dark icon button steps down to a raised grey in dark mode, as the
// partner program's does.
const INK_FILL =
  "bg-foreground text-background [[data-theme=dark]_&]:bg-white/[0.14] [[data-theme=dark]_&]:text-white/85";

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
  { name: "Google Drive", logo: <DriveLogo />, status: "Password reset" },
  {
    name: "Slack",
    logo: <FileLogo src="/images/logos/slack.png" />,
    status: "Invite pending",
  },
  {
    name: "QuickBooks",
    logo: <FileLogo src="/images/logos/quickbooks.png" />,
    status: "New account",
  },
  {
    name: "DocuSign",
    logo: <FileLogo src="/images/logos/docusign.png" />,
    status: "Another login",
  },
  {
    name: "Calendly",
    logo: <FileLogo src="/images/logos/calendly.png" />,
    status: "Sign up first",
  },
];

export function ConsultingToolLogos() {
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? DEFAULT_ROW;

  return (
    <div
      aria-hidden
      className="flex select-none items-center justify-center rounded-3xl bg-[var(--surface)] px-6 py-10 md:px-12 md:py-14 [[data-theme=dark]_&]:bg-[var(--card)]"
    >
      <ul
        className="relative w-full max-w-[420px]"
        onMouseLeave={() => setHovered(null)}
      >
        {/* The pill sits behind the rows and slides to the active one. */}
        <li
          className="pointer-events-none absolute inset-x-0 rounded-full bg-[var(--mock-window)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{
            height: ROW_PX,
            transform: `translateY(${active * ROW_PX}px)`,
          }}
        />
        {TOOLS.map((tool, i) => (
          <li
            key={tool.name}
            onMouseEnter={() => setHovered(i)}
            className="relative flex items-center px-2"
            style={{ height: ROW_PX }}
          >
            <span className="mr-3 flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--mock-window)] p-[7px] ring-1 ring-[#eeeff1] [[data-theme=dark]_&]:ring-[#262626]">
              {tool.logo}
            </span>
            <span className="min-w-0 flex-1 truncate text-sm text-foreground">
              {tool.name}
            </span>
            {/* Pinned to the row's right edge and only faded in, so the row
                never resizes while the pill slides between rows. */}
            <span
              className={`absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-2 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                active === i
                  ? "translate-x-0 opacity-100"
                  : "translate-x-1 opacity-0"
              }`}
            >
              <span className="whitespace-nowrap text-xs text-muted-foreground">
                {tool.status}
              </span>
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full ${INK_FILL}`}
              >
                <IconLock className="size-3.5" />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
