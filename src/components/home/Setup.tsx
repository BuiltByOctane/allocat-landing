import type { ReactNode } from "react";
import { AppStoreButton } from "@/components/DownloadCTA";
import { TONES } from "@/components/kit/IconTile";
import { usePlatform } from "@/hooks/use-platform";
import { PLAN } from "@/lib/demo";
import { inr } from "@/lib/format";
import { cn } from "@/lib/utils";

const SalaryPic = () => (
  <div className="rounded-[20px] bg-white/10 p-4">
    <p className="text-[40px] font-medium leading-none tracking-[-0.045em]">₹65,000</p>
    {PLAN.map((c) => (
      <p key={c.name} className="mt-3 flex items-center gap-2.5 text-[15px]">
        <span className="h-3 w-3 rounded-full" style={{ background: TONES[c.tone] }} />
        {c.name} <span className="ml-auto font-medium">{inr(c.amount)}</span>
      </p>
    ))}
  </div>
);

const Step = ({ n, title, body, className, children }: { n: number; title: string; body: string; className?: string; children: ReactNode }) => (
  <li className={cn("flex min-h-[400px] flex-col rounded-[36px] bg-white p-7 text-black shadow-[0_30px_70px_-30px_rgba(0,30,90,0.6)]", className)}>
    <span className="text-[17px] font-medium opacity-60">Step {n}</span>
    <h3 className="mt-3 text-[34px] font-medium leading-[1.02] tracking-[-0.045em]">{title}</h3>
    <p className="mt-3 text-[17px] leading-[1.4] opacity-75">{body}</p>
    <div className="mt-auto pt-8">{children}</div>
  </li>
);

/** Right after the tour, while the idea is fresh: how little there is to do. */
const Setup = () => {
  const ios = usePlatform() === "ios";
  return (
    <section id="setup" className="relative py-20 text-white md:py-28">
      <div className="container">
        <h2 className="t-display mx-auto mb-12 max-w-[13ch] text-balance text-center md:mb-20">Set it up tonight, in three steps</h2>
        <ol className="grid gap-5 md:grid-cols-3 md:gap-4" data-cta>
          <Step n={1} title="Get AlloCat" body={ios ? "Open it in Safari and add it to your Home Screen. No card needed." : "Free on Google Play. No card needed."} className="lg:-rotate-3">
            <img src="/icon-192.png" alt="" className="mb-6 h-20 w-20" />
            <AppStoreButton variant="black" label="Get AlloCat free" className="w-full" />
          </Step>
          <Step n={2} title="Enter your salary" body="Pick a split like 50/30/20 and your budget is ready." className="!bg-black !text-white lg:translate-y-6 lg:rotate-1">
            <SalaryPic />
          </Step>
          <Step n={3} title="Say your first spend" body="Or snap a bill. AlloCat AI puts it where it belongs." className="lg:rotate-[4deg]">
            <img src="/app/crop-voice.webp" alt="Voice log in the app, with chai, metro and vegetables each filed in the budget" width={760} height={524} loading="lazy" className="-mx-3 -mb-3 w-[calc(100%+1.5rem)] max-w-none rounded-[24px]" />
          </Step>
        </ol>
      </div>
    </section>
  );
};

export default Setup;
