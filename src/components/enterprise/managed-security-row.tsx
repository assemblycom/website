import { Glyph, type IconName } from "@/components/security/glyph";
import { IconCard } from "@/components/enterprise/parts";

/**
 * Section 3's first visual (V3/W15): the four things Assembly runs for you, as
 * an icon row. The brief reuses the maintenance icon row from /comparison/lovable
 * — the same idea, drawn here with the security glyph set so the row carries the
 * page's own copy rather than the comparison page's.
 */
const ITEMS: { icon: IconName; label: string; body: string }[] = [
  {
    icon: "key",
    label: "Sign-in and SSO",
    body: "Single sign-on set up with our team, plus MFA you can enforce.",
  },
  {
    icon: "users",
    label: "Permissions",
    body: "Every request is checked against who is asking.",
  },
  {
    icon: "globe",
    label: "Hosting and isolation",
    body: "Every app gets its own database, hosted by us.",
  },
  {
    icon: "eye",
    label: "Updates and audit log",
    body: "Security updates reach every app, and the log records who did what.",
  },
];

export function ManagedSecurityRow({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
      {ITEMS.map((item) => (
        <IconCard
          key={item.label}
          icon={<Glyph name={item.icon} />}
          title={item.label}
          body={item.body}
        />
      ))}
    </ul>
  );
}
