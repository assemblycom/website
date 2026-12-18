"use client";

import {
  DsCustomApps,
  DsInvoice,
  DsPlus,
  DsShare,
} from "@/components/programs/ds-icons";
import {
  LandingCards,
  type LandingCard,
} from "@/components/programs/landing-cards";

const GLYPH = "size-3.5 opacity-70";
const CLIENT = "Northwind Studio";

// One client carried through the four steps beside it, in the same order.
const STEPS: LandingCard[] = [
  {
    key: "setup",
    badge: <DsPlus className={GLYPH} />,
    title: "Workspace created",
    detail: CLIENT,
  },
  {
    key: "build",
    badge: <DsCustomApps className={GLYPH} />,
    title: "App built",
    detail: `${CLIENT}, client portal`,
  },
  {
    key: "handoff",
    badge: <DsShare className={GLYPH} />,
    title: "Ownership transferred",
    detail: `To ${CLIENT}`,
  },
  {
    key: "maintain",
    badge: <DsInvoice className={GLYPH} />,
    title: "Upkeep invoice sent",
    detail: CLIENT,
  },
];

/** Beside the partner steps: one client's workspace from setup to upkeep. */
export function PartnerStepsVisual() {
  return (
    <LandingCards
      cards={STEPS}
      background="/images/partners/partner-steps-ground.png"
      grain
    />
  );
}
