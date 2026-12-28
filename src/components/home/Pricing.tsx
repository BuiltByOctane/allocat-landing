import { useState } from "react";
import { motion } from "framer-motion";
import { AppStoreButton, PlayIcon } from "@/components/DownloadCTA";
import { Capsule } from "@/components/kit/Capsule";
import Icon from "@/components/kit/Icon";
import { PLAY_STORE_URL, TERMS_URL } from "@/lib/links";
import { fadeUp, fadeUpAt } from "@/lib/motionVariants";
import { FREE_FEATURES, PREMIUM, PREMIUM_FEATURES, type Billing } from "@/lib/pricing";
import { trackClick } from "@/lib/track";
import { cn } from "@/lib/utils";

const FeatureList = ({ items, light }: { items: string[]; light?: boolean }) => (
  <ul className="mb-8 flex flex-1 flex-col gap-3">
    {items.map((f) => (
      <li key={f} className="t-subhead flex items-start gap-2.5">
        <Icon name="check-circle-bold" className={cn("h-5 w-5 shrink-0", light ? "text-white" : "text-positive")} />
        {f}
      </li>
    ))}
  </ul>
);

/** Home: Free and Premium, with the real Google Play prices. Data: src/lib/pricing.ts. */
const Pricing = () => {
  const [billing, setBilling] = useState<Billing>("monthly");
  const p = PREMIUM[billing];

  return (
    <section id="pricing" data-cta className="py-20 text-white md:py-28">
      <div className="container">
        <h2 className="t-display mx-auto mb-10 max-w-[14ch] text-balance text-center md:mb-14">Budgeting is free. So is trying the AI.</h2>

        <div className="mx-auto grid max-w-[920px] items-stretch gap-4 md:grid-cols-2">
          <motion.article {...fadeUpAt(0)} className="flex flex-col rounded-[30px] bg-white text-black p-6 md:p-8">
            <h3 className="t-title mb-6">Free</h3>
            <p className="t-figure text-[52px]">₹0</p>
            <p className="t-subhead mb-7 mt-2 min-h-[40px] text-muted-foreground">No card, no trial clock.</p>
            <FeatureList items={FREE_FEATURES} />
            <AppStoreButton variant="primary" label="Get AlloCat free" className="w-full" />
          </motion.article>

          <motion.article {...fadeUpAt(1)} className="flex flex-col rounded-[30px] bg-black p-6 text-white md:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <h3 className="t-title flex items-center gap-2">
                <Icon name="crown-bold" className="h-5 w-5" /> Premium
              </h3>
              <div className="flex rounded-pill bg-white/20 p-1" role="radiogroup" aria-label="Billing">
                {(["monthly", "yearly"] as const).map((b) => (
                  <label
                    key={b}
                    className={cn(
                      "cursor-pointer rounded-pill px-3 py-1.5 text-[13px] font-semibold capitalize transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white",
                      b === billing ? "bg-white text-black" : "text-white",
                    )}
                  >
                    <input type="radio" name="billing" className="sr-only" checked={b === billing} onChange={() => setBilling(b)} />
                    {b}
                  </label>
                ))}
              </div>
            </div>
            <p className="flex flex-wrap items-baseline gap-x-3">
              <span className="t-figure text-[52px]">{p.first}</span>
              <span className="t-headline">{p.firstFor}</span>
            </p>
            <p className="t-subhead mb-7 mt-2 min-h-[40px] text-white/90">
              For new subscribers. Then {p.regular} {p.per}
              {billing === "yearly" ? ", ₹589 less than paying monthly." : ". Cancel any time."}
            </p>
            <FeatureList items={PREMIUM_FEATURES} light />
            <Capsule asChild variant="white" size="lg" className="w-full">
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" onClick={trackClick("cta_play_click")}>
                <PlayIcon className="h-4 w-4" /> Get Premium in the app
              </a>
            </Capsule>
          </motion.article>
        </div>

        <motion.div {...fadeUp} className="mx-auto max-w-[920px]">
          <p className="t-footnote mx-auto mt-5 max-w-[640px] text-center text-white">
            Premium is bought in the Android app and works everywhere you sign in. Prices are for
            India; Google Play shows yours. It renews until you cancel in Google Play.{" "}
            <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="underline">
              Terms
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
