import { FeatureMatrix } from "@/components/comparison/feature-matrix";

/**
 * Section 7's visual (V8/W12): the site's comparison table with one answer
 * column, "Covered for PHI". The rows are word for word from the brief — the
 * line Legal signs off on.
 */
// `phone` is the phone card's shorter line; wider screens keep the full one.
const ROWS: { label: string; phone: string; covered: boolean }[] = [
  {
    label: "The client experience, the CRM, sign‑in, and MFA",
    phone: "Client experience, CRM, sign‑in, MFA",
    covered: true,
  },
  {
    label:
      "Built‑in apps that don't use AI, like Messages, Files, Contracts, Forms, and Payments",
    phone: "Built‑in apps without AI",
    covered: true,
  },
  {
    label: "Audit log, client access, and custom visibility",
    phone: "Audit log and access controls",
    covered: true,
  },
  {
    label: "Custom apps built in your sandbox and moved to production",
    phone: "Custom apps moved to production",
    covered: true,
  },
  {
    label: "Building or editing with the AI app builder in production",
    phone: "AI app builder in production",
    covered: false,
  },
  {
    label: "The AI Assistant, AI summaries, and AI tools you connect",
    phone: "AI Assistant and AI tools",
    covered: false,
  },
  {
    label: "Third‑party embeds and integrations, such as Zapier or Make",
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
