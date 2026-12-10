import { SECURITY_STANDARDS } from "@/components/security/security-compliance";
import { TRUST_CENTER_URL } from "@/lib/constants";

/**
 * The brief's two-tone headings: the text before " / " is the primary tone, the
 * text after it the secondary (muted), on one line. Pass the whole string and
 * this splits it, so the page's section copy reads exactly as the brief writes
 * it. A heading with no " / " renders as one tone.
 */
export function TwoTone({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  const [primary, ...rest] = children.split(" / ");
  const secondary = rest.join(" / ");
  return (
    <h2 className={`type-h2 text-balance ${className}`}>
      {primary}
      {secondary ? (
        <>
          {" "}
          <span className="text-muted-foreground">{secondary}</span>
        </>
      ) : null}
    </h2>
  );
}

/**
 * The hero's compliance row (V9/W8): the four standards as small pills, each
 * linking to the Trust Center. The full engraved seal band (SecurityCompliance)
 * is a section of its own and too tall to sit under the hero's buttons, so this
 * is the compact, inline cut — names only, which is what "badges only" asks for.
 */
export function ComplianceBadges({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {SECURITY_STANDARDS.map((s) => (
        <li key={s.title}>
          <a
            href={TRUST_CENTER_URL}
            className="inline-flex items-center rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            {s.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
