import type { IconName } from "@/components/kit/Icon";
import type { Tone } from "@/components/kit/IconTile";

/** The demo month behind every app screen in public/app (allocat-web/play-assets/v2/tools/seed.mjs). */
export const SALARY = 65000;
export const PLAN: { name: string; amount: number; icon: IconName; tone: Tone }[] = [
  { name: "Needs", amount: 32500, icon: "home-2-bold", tone: "blue" },
  { name: "Wants", amount: 14500, icon: "bag-heart-bold", tone: "pink" },
  { name: "Savings", amount: 15000, icon: "safe-2-bold", tone: "green" },
];
