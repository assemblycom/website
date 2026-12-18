import type { Metadata } from "next";
import type { FAQEntry } from "@/components/home/faq";
import {
  ProgramPage,
  type ProgramCategory,
  type ProgramStep,
} from "@/components/programs/program-page";
import { AffiliateStepsVisual } from "@/components/programs/affiliate-visuals";
import { AFFILIATE_APPLY_URL, PARTNERSHIPS_EMAIL } from "@/lib/constants";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.affiliatesProgram);

const CATEGORIES: ProgramCategory[] = [
  {
    title: "Video creators",
    image: "/images/partners/affiliate-video-creator.webp",
    description: "Add your link to videos about running a business.",
  },
  {
    title: "Influencers",
    image: "/images/partners/affiliate-influencer.png",
    description: "Share your Assembly experience with your followers.",
  },
  {
    title: "Bloggers",
    image: "/images/partners/affiliate-blogger.png",
    description: "Add your link to newsletters, posts and reviews.",
  },
  {
    title: "Networks",
    image: "/images/partners/affiliate-network.png",
    description:
      "Earn from your audience with links in your outlet or directory.",
  },
];

const STEPS: ProgramStep[] = [
  {
    title: "Apply",
    description: "Hear back from our team within a week.",
  },
  {
    title: "Create",
    description: "Make a video, write a post or record a podcast.",
  },
  {
    title: "Share",
    description: "Share your link anywhere, as often as you like.",
  },
  {
    title: "Earn",
    description: "Get 20% on every business that signs up through you.",
  },
];

const FAQS: FAQEntry[] = [
  {
    question: "How do I create, track, and promote my link?",
    answer:
      "You can create multiple links and see your stats in your PartnerStack dashboard. Once you have your personalized link, promote it wherever you publish: your blog, your social profiles, your site, your videos. The more places the better.\n\nWhenever you post about Assembly, your message has to make it obvious that you have a financially compensated relationship with us. All promotions need to be FTC compliant.",
  },
  {
    question: "What qualifies as a successful conversion?",
    answer:
      "A net new workspace that upgrades to a paid plan within 180 days of clicking your affiliate link. Commissions are paid on a last-click basis, so your link has to be the last touch point before the signup.",
  },
  {
    question: "What if a customer adds seats or upgrades later?",
    answer:
      "Rewards are generated for every new transaction, and that includes both seat upgrades and plan upgrades.",
  },
  {
    question: "Can I refer myself?",
    answer:
      "No. Self-referrals aren't allowed. The program exists to reward you for referring other people, not as a way to discount your own account.",
  },
  {
    question: "How can I ask additional questions?",
    answer: `If you have more questions, email us at ${PARTNERSHIPS_EMAIL}.`,
    links: [
      { label: PARTNERSHIPS_EMAIL, href: `mailto:${PARTNERSHIPS_EMAIL}` },
    ],
  },
];

export default function AffiliatesProgramPage() {
  return (
    <ProgramPage
      title="Assembly Affiliate Program"
      lede="Earn 20% of every referred payment for a year. No cap."
      action={{ label: "Apply now", href: AFFILIATE_APPLY_URL, external: true }}
      categoriesHeading="Made for creators"
      categoriesLede="For anyone whose audience runs a business. Freelancers, agencies, consultants and small firms use Assembly to run their client work, so your link lands with people who need it."
      categories={CATEGORIES}
      stepsHeading="How it works"
      stepsLede="Apply in a few minutes and hear back within a week. Then share your link wherever your audience is, and earn 20% of every payment from the businesses that sign up through you for a full year."
      steps={STEPS}
      stepsVisual={<AffiliateStepsVisual />}
      closingHeading="Grow with Assembly"
      closingLede={
        <>
          Join our partner program and earn by
          <br />
          introducing businesses to Assembly.
        </>
      }
      closingSecondary={{ label: "Partner program", href: "/partner-program" }}
      faqHeading="What affiliates ask"
      faqs={FAQS}
    />
  );
}
