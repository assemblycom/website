import Link from "next/link";
import { SECONDARY_CTA } from "@/components/home/cta-styles";

const PARTNER_PROGRAM_HREF = "/partner-program";

/**
 * The partner program's way in, for visitors who build for their own clients.
 * The site's secondary button rather than a line of small text: as a sentence
 * under the heading it read as a footnote, not as something to click.
 */
export function PartnerLine({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <Link href={PARTNER_PROGRAM_HREF} className={SECONDARY_CTA}>
        Become a partner
      </Link>
    </div>
  );
}
