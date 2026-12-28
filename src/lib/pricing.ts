/**
 * Plans as sold on Google Play in India. Source of truth: allocat-web/docs/premium-billing.md
 * (prices, offers) and allocat-web/lib/premium/plans.ts (credits). Update both sides together.
 */
export type Billing = "yearly" | "monthly";

export const PREMIUM: Record<Billing, { first: string; firstFor: string; regular: string; per: string }> = {
  yearly: { first: "₹1,499", firstFor: "for the first year", regular: "₹1,799", per: "a year" },
  monthly: { first: "₹99", firstFor: "for the first month", regular: "₹199", per: "a month" },
};

export const FREE_FEATURES = [
  "Free AI tries: 5 chats, 1 voice log, 1 bill",
  "Budgets that start on your payday",
  "Automatic logging from bank SMS (Android)",
  "Goals, debts, lent money and net worth",
  "Every currency, on phone and web",
];

export const PREMIUM_FEATURES = [
  "Everything in Free",
  "Chat that can update your budget",
  "Budget planning in a few questions",
  "Voice log, in the language you speak",
  "Bill photos and bank statements",
  "150 AI credits every month",
];
