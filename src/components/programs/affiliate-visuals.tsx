"use client";

import {
  LandingCards,
  type LandingCard,
} from "@/components/programs/landing-cards";

// One commission per paid plan, at 20% of the plan's yearly-billed monthly
// price, so the amounts match the pricing page.
const COMMISSIONS: LandingCard[] = [
  { client: "Northwind Studio", plan: "Professional plan", amount: "+$29.80" },
  { client: "Halden & Co", plan: "Starter plan", amount: "+$7.80" },
  { client: "Brightpath Coaching", plan: "Advanced plan", amount: "+$79.80" },
].map(({ client, plan, amount }) => ({
  key: client,
  badge: "$",
  title: "Commission earned",
  detail: `${client}, ${plan}`,
  trailing: amount,
}));

/** Beside the affiliate steps: commissions landing one by one. */
export function AffiliateStepsVisual() {
  return <LandingCards cards={COMMISSIONS} />;
}
