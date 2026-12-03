import type { FAQEntry } from "@/components/home/faq";

// ── The waitlist page's copy and switches, in one place ───────────────────

export const WAITLIST_HEADLINE_A = "Get a new assistant from Assembly";
export const WAITLIST_HEADLINE_B =
  "Hand off the client work. Keep your client relationships.";

/**
 * The headline the page ships with. Two options were written; switching is this
 * one line (point it at WAITLIST_HEADLINE_B).
 */
export const WAITLIST_HEADLINE = WAITLIST_HEADLINE_A;

/**
 * TRUE UNTIL THE FORM IS WIRED. While this is true the email form validates the
 * address and shows the friendly "You're on the list" state, but sends nothing
 * and stores nothing, so no signup is collected. Replace the TODO in
 * waitlist-join.tsx with a real submit and flip this to false.
 */
export const WAITLIST_FORM_IS_DEMO = true;

/** "Already on Assembly? Skip the line." Placeholder until the real flow exists. */
export const WAITLIST_SKIP_URL = "https://assembly.com";

export const WAITLIST_FAQ: FAQEntry[] = [
  {
    question: "Do I need to use Assembly already?",
    answer:
      "No. Assembly customers get access first, then new businesses join in waves.",
  },
  {
    question: "Where can I use it?",
    answer:
      "Slack at first, with iOS app soon after. The Assembly web app, Claude and ChatGPT follow.",
  },
  {
    question: "Will it message my clients without me?",
    answer: "You approve what goes to clients.",
  },
  {
    question: "When do I get in?",
    answer:
      "We're letting businesses in in small groups through January, so each one gets set up properly. Open sign-up follows.",
  },
  {
    question: "What will it cost?",
    answer:
      "Early access is free. Pricing is announced before open sign-up.",
  },
];
