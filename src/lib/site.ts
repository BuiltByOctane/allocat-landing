/**
 * Every indexable page, in one list. Titles, canonicals, the blog index, related links,
 * breadcrumbs and sitemap.xml (vite.config.ts) are all built from it.
 * Keep this file free of React and browser code: the build config imports it.
 */
export const SITE = "https://grow.allocat.xyz";
const PLAY = "https://play.google.com/store/apps/details?id=com.octane.allocat";

export interface PageInfo {
  path: string;
  /** The <title>. Under about 60 characters, so Google shows all of it. */
  title: string;
  description: string;
  /** Short name for breadcrumbs, cards and link lists. */
  name: string;
  kind: "home" | "about" | "feature" | "tool" | "blog" | "article";
  published: string;
  /** Change only when the page's content really changed. */
  updated: string;
}

const LAUNCH = "2026-12-30";

export const PAGES = {
  home: {
    path: "/",
    title: "AlloCat: AI Budget App and UPI Expense Tracker",
    description:
      "Say what you spent, snap a bill, or ask if you can afford it. AlloCat sorts it into your budget and logs UPI and card spends from bank SMS. Free, no ads.",
    name: "AlloCat",
    kind: "home",
    published: LAUNCH,
    updated: LAUNCH,
  },
  about: {
    path: "/about",
    title: "What is AlloCat? Features, price and privacy",
    description:
      "AlloCat is a budget and expense tracker app made in India. What it does, what it costs, which phones it works on, and what happens to your data.",
    name: "What is AlloCat?",
    kind: "about",
    published: LAUNCH,
    updated: LAUNCH,
  },
  sms: {
    path: "/sms-expense-tracker",
    title: "SMS Expense Tracker for UPI and Cards | AlloCat",
    description:
      "AlloCat reads new bank SMS on your Android phone and logs UPI and card spends for you. The message text never leaves your phone. Free, no bank login.",
    name: "SMS expense tracker",
    kind: "feature",
    published: LAUNCH,
    updated: LAUNCH,
  },
  voice: {
    path: "/voice-expense-tracker",
    title: "Voice Expense Tracker in 10 Languages | AlloCat",
    description:
      "Say your spends in Hindi, Tamil, Telugu, Kannada, Malayalam, English and more. AlloCat picks out each amount and files it in your budget. Try it free.",
    name: "Voice expense tracker",
    kind: "feature",
    published: LAUNCH,
    updated: LAUNCH,
  },
  statement: {
    path: "/bank-statement-expense-tracker",
    title: "Bank Statement Expense Tracker: PDF to Budget | AlloCat",
    description:
      "Upload a bank statement as a PDF, CSV or photo. AlloCat finds the spends you haven't logged, skips the ones you have, and sorts the rest into your budget.",
    name: "Bank statement and bill reader",
    kind: "feature",
    published: LAUNCH,
    updated: LAUNCH,
  },
  calculator: {
    path: "/50-30-20-calculator",
    title: "50/30/20 Rule Calculator in Rupees | AlloCat",
    description:
      "Enter your in-hand salary to see your needs, wants and savings in rupees. Add your rent and EMIs to check if 50/30/20 fits you, and what to use if it doesn't.",
    name: "50/30/20 calculator",
    kind: "tool",
    published: LAUNCH,
    updated: LAUNCH,
  },
  blog: {
    path: "/blog",
    title: "Money guides for India: UPI, budgets, salary | AlloCat",
    description: "Plain guides to tracking UPI spends, budgeting a monthly salary, and picking an expense tracker in India.",
    name: "Guides",
    kind: "blog",
    published: LAUNCH,
    updated: LAUNCH,
  },
  smsRule: {
    path: "/blog/bank-sms-alerts-500-rule",
    title: "Bank SMS Alerts Under ₹500: What Changes in January 2027",
    description:
      "From 1 January 2027 banks can stop SMS alerts for payments up to ₹500. The RBI rule, dates for HDFC, ICICI, Canara and Axis, and how to track small spends.",
    name: "Bank SMS alerts under ₹500 are going away",
    kind: "article",
    published: LAUNCH,
    updated: LAUNCH,
  },
  trackUpi: {
    path: "/blog/track-upi-expenses",
    title: "How to Track UPI Expenses: 5 Ways Compared",
    description:
      "Five ways to track UPI spends in India, from your payment app's history to SMS trackers and bank statements. What each one misses, and which to pick.",
    name: "How to track UPI expenses",
    kind: "article",
    published: LAUNCH,
    updated: LAUNCH,
  },
  salaryDay: {
    path: "/blog/budget-from-salary-day",
    title: "Budget From Your Salary Day, Not the 1st",
    description:
      "Paid on the 25th or the 7th? A calendar-month budget splits your salary in two. How to run your budget from payday to payday, with a worked ₹50,000 example.",
    name: "Budget from your salary day",
    kind: "article",
    published: LAUNCH,
    updated: LAUNCH,
  },
  bestApps: {
    path: "/blog/best-expense-tracker-apps-india",
    title: "Expense Tracker Apps in India: 7 Compared (2027)",
    description:
      "axio, FinArt, Money Manager, Monefy, Vrid, Koshly and AlloCat compared on SMS tracking, ads, loans and ratings, using their Google Play listings.",
    name: "7 expense tracker apps for India, compared",
    kind: "article",
    published: LAUNCH,
    updated: LAUNCH,
  },
} satisfies Record<string, PageInfo>;

export type PageKey = keyof typeof PAGES;

export const pagesOf = (kind: PageInfo["kind"]): PageInfo[] => Object.values(PAGES).filter((p) => p.kind === kind);

/** sitemap.xml, written into dist after the pages are rendered. */
export const sitemapXml = () =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(PAGES)
    .map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${p.updated}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`;

// Structured data. Only facts that are also on the pages; no ratings until Google Play shows real ones.
const ORG = { "@id": `${SITE}/#organization` };
const WEBSITE = { "@id": `${SITE}/#website` };

export const organizationLd = {
  "@type": "Organization",
  ...ORG,
  name: "AlloCat",
  alternateName: "Allocat",
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  description: "AlloCat is a budget and expense tracker app for Android and the web, made in India.",
  parentOrganization: { "@type": "Organization", name: "Octane Innovations", url: "https://octane.team/" },
  sameAs: [PLAY, "https://www.instagram.com/allocat.xyz", "https://x.com/allocatxyz"],
};

export const websiteLd = {
  "@type": "WebSite",
  ...WEBSITE,
  name: "AlloCat",
  alternateName: "Allocat",
  url: `${SITE}/`,
  inLanguage: "en-IN",
  publisher: ORG,
};

export const appLd = {
  "@type": "MobileApplication",
  "@id": `${SITE}/#app`,
  name: "AlloCat",
  alternateName: ["Allocat", "AlloCat: Budget & Expenses"],
  applicationCategory: "FinanceApplication",
  operatingSystem: "Android, Web",
  url: `${SITE}/`,
  installUrl: PLAY,
  image: `${SITE}/icon-512.png`,
  publisher: ORG,
  description:
    "A budget and expense tracker. AlloCat logs UPI and card spends from bank SMS on Android, and tracks budgets, goals, debts and net worth for free. AlloCat AI logs spends by voice, bill photo or bank statement, and answers questions about your budget.",
  featureList: [
    "Budgets that start on your payday",
    "UPI and card spends logged from bank SMS, read on the phone (Android)",
    "Savings goals, debts, lent money and net worth",
    "Voice log in ten languages (Premium)",
    "Bill photo and bank statement reading (Premium)",
    "AI chat that can answer questions and suggest budget changes (Premium)",
    "Multiple currencies",
  ],
  offers: [
    { "@type": "Offer", name: "Free", price: "0", priceCurrency: "INR" },
    { "@type": "Offer", name: "Premium, monthly", price: "199", priceCurrency: "INR" },
    { "@type": "Offer", name: "Premium, yearly", price: "1799", priceCurrency: "INR" },
  ],
};

export const breadcrumbLd = (page: PageInfo) => {
  const trail = [PAGES.home as PageInfo, ...(page.kind === "article" ? [PAGES.blog as PageInfo] : []), page];
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, item: `${SITE}${p.path}` })),
  };
};

export const articleLd = (page: PageInfo) => ({
  "@type": "BlogPosting",
  headline: page.title,
  description: page.description,
  image: `${SITE}/og-image.jpg`,
  datePublished: page.published,
  dateModified: page.updated,
  inLanguage: "en-IN",
  mainEntityOfPage: `${SITE}${page.path}`,
  author: { ...ORG, "@type": "Organization", name: "AlloCat", url: `${SITE}${PAGES.about.path}` },
  publisher: ORG,
});

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
