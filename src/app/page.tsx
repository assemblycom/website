import type { Metadata } from "next";
import { HomeVersion } from "@/components/home/home-version";
import { armFromQuery, parseArm, SHIPPED_LAYOUT } from "@/lib/hero-variants";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * `/` as it renders when middleware does not enrol the visitor: logged in,
 * the test switched off, or a preview deployment. They get the shipped hero,
 * the same one every enrolled visitor sees.
 *
 * On a preview, `?v=1|2|3` (or `?copy=&layout=`) still shows any Round 4
 * version for review, since middleware only enrols visitors in production.
 */
export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = new URLSearchParams(
    Object.entries(await searchParams).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string",
    ),
  );
  const layout = parseArm(armFromQuery(params))?.layout ?? SHIPPED_LAYOUT;
  return <HomeVersion layout={layout} />;
}
