import { cn } from "@/lib/utils";

/**
 * The AlloCat cat mark (vector, from allocat-marketing/logo/svg).
 * `tone="auto"` follows the theme; `tone="white"` is for the hero image.
 */
const BrandMark = ({ tone = "auto", className }: { tone?: "auto" | "white"; className?: string }) =>
  tone === "white" ? (
    <img src="/brand/allocat-mark-white.svg" alt="" className={cn("h-7 w-auto", className)} />
  ) : (
    <>
      <img src="/brand/allocat-mark.svg" alt="" className={cn("h-7 w-auto dark:hidden", className)} />
      <img src="/brand/allocat-mark-white.svg" alt="" className={cn("hidden h-7 w-auto dark:block", className)} />
    </>
  );

export default BrandMark;
