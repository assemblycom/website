import type { Metadata } from "next";
import { WaitlistPage } from "@/components/waitlist/waitlist-page";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.waitlist);

export default function Page() {
  return <WaitlistPage />;
}
