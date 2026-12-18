import Link from "next/link";

const PARTNER_PROGRAM_HREF = "/partner-program";

/**
 * A quiet pointer to the partner program for visitors who build for their own
 * clients. A line of body text rather than a button, so it doesn't compete with
 * the page's own call to action.
 */
export function PartnerLine({ className = "" }: { className?: string }) {
  return (
    <Link
      href={PARTNER_PROGRAM_HREF}
      className={`inline-block text-sm text-muted-foreground transition-colors hover:text-foreground ${className}`}
    >
      Building on behalf of your clients?{" "}
      <span className="text-foreground">Become a partner</span>
    </Link>
  );
}
