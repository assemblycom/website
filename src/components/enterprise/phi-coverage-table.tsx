import { FeatureMatrix } from "@/components/comparison/feature-matrix";

/**
 * Section 7's visual (V8/W12): the site's comparison table with one answer
 * column, "Covered for PHI". The rows are shortened from the brief's wording,
 * which Legal signed off on, so these need Legal's look before launch.
 */
// `phone` is the phone card's shorter line; wider screens keep the full one.
const ROWS: { label: string; phone: string; covered: boolean }[] = [
  {
    label: "Client experience, CRM, sign‑in, and MFA",
    phone: "Client experience, CRM, sign‑in, MFA",
    covered: true,
  },
  {
    label: "Built‑in apps without AI, like Messages and Files",
    phone: "Built‑in apps without AI",
    covered: true,
  },
  {
    label: "Audit log, client access, and visibility",
    phone: "Audit log and access controls",
    covered: true,
  },
  {
    label: "Custom apps moved from sandbox to production",
    phone: "Custom apps moved to production",
    covered: true,
  },
  {
    label: "AI app builder in production",
    phone: "AI app builder in production",
    covered: false,
  },
  {
    label: "AI Assistant, summaries, and connected AI tools",
    phone: "AI Assistant and AI tools",
    covered: false,
  },
  {
    label: "Third‑party embeds and integrations",
    phone: "Third‑party embeds and integrations",
    covered: false,
  },
];

export function PhiCoverageTable() {
  return (
    <FeatureMatrix
      rows={ROWS.map((row) => ({
        label: row.label,
        phoneLabel: row.phone,
        assembly: row.covered,
        competitor: false,
      }))}
      ownLabel="Covered for PHI"
      caption="What a signed BAA covers in your client experience"
      framed
    />
  );
}
