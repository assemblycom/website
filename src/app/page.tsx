import type { Metadata } from "next";
import { HomeVersion } from "@/components/home/home-version";
import { SHIPPED_LAYOUT } from "@/lib/hero-variants";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// The same refresh as the hero-test arm pages, so `/` and `/hero-variant/<arm>`
// never disagree about how stale the templates under the hero can be.
export const revalidate = 300;

/**
 * `/` as it renders when middleware does not enrol the visitor: logged in,
 * the test switched off, or a preview deployment. They get the shipped hero,
 * the same one every enrolled visitor sees.
 *
 * The `?v=1|2|3` review links are resolved in middleware and served from
 * /home-version/<layout>, so this page never reads its query string and can be
 * cached.
 */
export default function HomePage() {
  return <HomeVersion layout={SHIPPED_LAYOUT} />;
}
