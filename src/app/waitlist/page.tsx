import type { Metadata, Viewport } from "next";
import { WaitlistPage } from "@/components/waitlist/waitlist-page";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.waitlist);

// The page is always dark, so the phone browser's own bars and the space past
// the page's ends match it instead of the site's light ground.
export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function Page() {
  return <WaitlistPage />;
}
