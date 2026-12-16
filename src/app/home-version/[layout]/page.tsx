import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeVersion } from "@/components/home/home-version";
import { LAYOUT_KEYS, type LayoutKey } from "@/lib/hero-variants";

/**
 * The homepage with one of the Round 4 heroes, for the `?v=1|2|3` review links.
 *
 * A rewrite target, like /hero-variant: middleware serves `/?v=2` from here and
 * redirects a direct hit home. It is a path of its own so `/` does not have to
 * read its query string, which would render it fresh on every visit. Unlike
 * /hero-variant it records no exposure, since nobody is assigned to these.
 */

export const revalidate = 300;

export function generateStaticParams() {
  return LAYOUT_KEYS.map((layout) => ({ layout }));
}

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomeVersionPage({
  params,
}: {
  params: Promise<{ layout: string }>;
}) {
  const { layout } = await params;
  if (!(LAYOUT_KEYS as readonly string[]).includes(layout)) notFound();
  return <HomeVersion layout={layout as LayoutKey} />;
}
