/**
 * Everything you will want to edit lives here: names, contact details, prices, streams and FAQ.
 * Items marked TODO are placeholders: replace them before launch.
 */
export const SITE = {
  name: "AuraLab",
  tagline: "Every A/L paper. One calm app.",
  description:
    "AuraLab gives A/L students in Sri Lanka past papers, model papers, marking schemes and notes from their own tutors, organised by subject and year and ready to open offline.",
  // TODO: your real domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://auralab.lk",
  // TODO: WhatsApp number in international format, digits only (e.g. 94771234567).
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "94774421887",
  supportEmail: "mathaurasl@gmail.com", // from the app's src/config/brand.ts
  // TODO: Play Store link once published.
  playStoreUrl: process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? "",
  // TODO: real bank account for phase 1 (bank transfer + WhatsApp receipt).
  bank: {
    bank: "Your bank",
    branch: "Your branch",
    accountName: "AuraLab (account holder name)",
    accountNumber: "0000 0000 0000",
  },
  /** Shown to the student after they send a receipt. Keep it honest: only promise what you can do. */
  activationNote:
    "We check your receipt and switch your plan on, usually within a day.",
} as const;

/**
 * "Last updated" date shown on the Terms and Privacy pages. Change it whenever the text of either
 * page changes, because both pages promise readers the date moves with the policy.
 */
export const LEGAL_UPDATED = "7 December 2026";

export type PlanId = "free" | "standard" | "premium";
export interface Feature {
  text: string;
  soon?: boolean;
}
export interface Plan {
  id: PlanId;
  name: string;
  blurb: string;
  /** LKR per month: what the student actually pays. */
  priceLkr: number;
  /** Regular price in LKR. When set and higher than priceLkr, it is shown struck through next to the launch price. */
  listPriceLkr?: number;
  /** Short line under the price, e.g. who the launch price is for. */
  offerNote?: string;
  popular?: boolean;
  features: Feature[];
}

/** Based on the project's "Free / Standard / Premium" plan doc. `soon` = designed but not in the app yet. */
export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    blurb: "Use it daily and see if it fits.",
    priceLkr: 0,
    features: [
      { text: "Official past papers and marking schemes" },
      { text: "Save up to 50 papers for offline" },
      { text: "New-paper alerts" },
      { text: "A sample of tutor notes and practice" },
      { text: "Exam countdown and exam timer", soon: true },
      { text: "Mark your paper and see your history", soon: true },
    ],
  },
  {
    id: "standard",
    name: "Standard",
    blurb: "Practise without limits.",
    priceLkr: 490,
    listPriceLkr: 600,
    offerNote: "Launch price for the first 500 students",
    popular: true,
    features: [
      { text: "Everything in Free" },
      { text: "Unlimited offline saves" },
      { text: "Tutor model papers and term-test packs" },
      { text: "MCQ quizzes with instant score and A/L grade" },
      { text: "Formula sheets and short notes, full set" },
      { text: "Unit-wise practice and mark-by-question", soon: true },
    ],
  },
  // Premium is hidden until its features are ready to deliver. Uncomment to bring it back.
  // {
  //   id: "premium",
  //   name: "Premium",
  //   blurb: "Personal feedback from your tutors.",
  //   priceLkr: 790,
  //   features: [
  //     { text: "Everything in Standard" },
  //     {
  //       text: "Worked solutions for structured and essay questions",
  //       soon: true,
  //     },
  //     { text: "Weak-topic report and error log", soon: true },
  //     { text: "Revision plan built from your exam date", soon: true },
  //     {
  //       text: "Tutor marking of your answer script (monthly quota)",
  //       soon: true,
  //     },
  //     { text: "Offline video lessons", soon: true },
  //   ],
  // },
];

export interface Stream {
  id: string;
  name: string;
  subjects: string;
  live: boolean;
}
/** `live` = subjects are already in the app. The others open as a waitlist. */
export const STREAMS: Stream[] = [
  {
    id: "maths",
    name: "Physical Science (Maths)",
    subjects: "Combined Maths · Physics · Chemistry",
    live: true,
  },
  {
    id: "bio",
    name: "Biological Science",
    subjects: "Biology · Chemistry · Physics",
    live: true,
  },
  // Commerce arrives in the second phase. Uncomment to show it again.
  {
    id: "commerce",
    name: "Commerce",
    subjects: "Business Studies · Accounting · Economics",
    live: false,
  },
  // { id: "arts", name: "Arts", subjects: "Join the waitlist", live: false },
  // {
  //   id: "technology",
  //   name: "Technology",
  //   subjects: "Join the waitlist",
  //   live: false,
  // },
];

export const SUBJECTS = [
  { name: "Combined Maths", icon: "functions", stream: "Maths" },
  { name: "Biology", icon: "dna", stream: "Bio" },
  { name: "Physics", icon: "bolt", stream: "Maths" },
  { name: "Chemistry", icon: "science", stream: "Maths" },
  // Commerce subjects return in the second phase.
  // { name: "Business Studies", icon: "business", stream: "Commerce" },
  // { name: "Accounting", icon: "calc", stream: "Commerce" },
  // { name: "Economics", icon: "trend", stream: "Commerce" },
] as const;

/** A/L years a student can still sit, counted from today. */
export function examYears(now = new Date()): number[] {
  const y = now.getFullYear();
  return [y + 1, y + 2, y + 3];
}

export const formatLkr = (n: number) =>
  n === 0 ? "Free" : `Rs ${n.toLocaleString("en-US")}`;

export const FAQ = [
  {
    q: "What is AuraLab?",
    a: "AuraLab is a study app for A/L students in Sri Lanka. Your tutors upload past papers, model papers, marking schemes and notes, and you read and save them on your phone, organised by subject and year.",
  },
  {
    q: "How do I join?",
    a: "Choose a plan on this site, pay by bank transfer and send the receipt to us on WhatsApp. We switch your plan on, then you sign in to the app with the same Google account you used here. The Free plan needs no payment.",
  },
  {
    q: "Which Google account should I use?",
    a: "The app signs you in with Google, so enter the email of the Google account you will use on your phone. Your plan is linked to that email.",
  },
  {
    q: "Can I use papers without internet?",
    a: "Yes. Save a paper while you are online and open it later without internet. Saved papers keep opening for 30 days after your last sync, so connect to the internet at least once a month.",
  },
  {
    q: "Which subjects and streams are available?",
    a: "Today: Combined Maths, Physics, Chemistry and Biology, so the Physical Science (Maths) and Biological Science streams. Choose your stream when you join and the app shows only your subjects. Commerce and other streams are coming.",
  },
  {
    q: "Are there ads or surprise charges?",
    a: "No ads, and nothing is ever charged to your phone bill. You pay only for the plan you choose, by bank transfer now and by card online soon.",
  },
  {
    q: "Is there an iPhone app?",
    a: "The Android app comes first. Tell us your phone when you join and we will let you know when the iPhone app is ready.",
  },
  {
    q: "What happens to my saved papers if I sign out?",
    a: "Signing out removes saved papers from that phone, so nobody else can open them. Sign back in and save them again whenever you like.",
  },
] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
