import {
  IconChat,
  IconDocuments,
  IconFolder,
  IconMic,
} from "@/components/home/mock-icons";
import {
  LoginsVisual,
  type LoginTool,
} from "@/components/solutions/accounting-logins-visual";

// ─────────────────────────────────────────────────────────────────────────
// V3 — "Stop running clients across five tools", the consulting page's problem
// picture. The same sign-in stack the accounting and marketing-agency pages
// run, with the four tools the body copy names: files in a drive, updates in
// Slack, notes in Notion, walkthroughs in Loom. Each is a real tool a practice
// runs on its own address, none of them the practice's own front door — the
// seam the heading is about.
//
// Text wordmarks with our own glyphs, not the vendors' logos, per the brief.
// Same shared component as its two siblings rather than a lookalike, so the
// three pages cannot drift into three versions of one picture.
// ─────────────────────────────────────────────────────────────────────────

const TOOLS: LoginTool[] = [
  {
    name: "Google Drive",
    host: "drive.google.com",
    icon: <IconFolder className="size-[16px]" />,
  },
  {
    name: "Slack",
    host: "app.slack.com",
    icon: <IconChat className="size-[16px]" />,
  },
  {
    name: "Notion",
    host: "notion.so",
    icon: <IconDocuments className="size-[16px]" />,
  },
  {
    name: "Loom",
    host: "loom.com",
    icon: <IconMic className="size-[16px]" />,
  },
];

export function ConsultingLoginsVisual() {
  return <LoginsVisual tools={TOOLS} />;
}
