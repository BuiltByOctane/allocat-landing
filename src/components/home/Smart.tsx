import type { ReactNode } from "react";
import { AppStoreButton } from "@/components/DownloadCTA";
import Icon, { type IconName } from "@/components/kit/Icon";
import { cn } from "@/lib/utils";

const TRIES: { icon: IconName; text: string }[] = [
  { icon: "chat-round-dots-bold", text: "5 chat messages" },
  { icon: "microphone-bold", text: "1 voice log" },
  { icon: "bill-list-bold", text: "1 bill, read for you" },
];

const Card = ({ title, body, className, children }: { title: string; body: string; className?: string; children: ReactNode }) => (
  <li className={cn("flex h-[560px] flex-col overflow-hidden rounded-[36px] bg-white px-7 pt-8 text-black shadow-[0_30px_70px_-30px_rgba(0,30,90,0.6)]", className)}>
    <h3 className="text-[34px] font-medium leading-[1.02] tracking-[-0.045em]">{title}</h3>
    <p className="mt-3 text-[17px] leading-[1.4] opacity-75">{body}</p>
    {children}
  </li>
);

/** What makes people hesitate about AI with their money, answered one card at a time. */
const Smart = () => (
  <section id="ai" className="relative py-20 text-white md:py-28">
    <div className="container">
      <h2 className="t-display mx-auto mb-12 max-w-[14ch] text-balance text-center md:mb-20">Smart with money. You stay in charge.</h2>
      <ul className="mx-auto grid max-w-[480px] gap-5 lg:max-w-none lg:grid-cols-3 lg:gap-4">
        <Card title="It asks first" body="Every change waits for your tap. Edit it, switch it off, or undo it later." className="lg:-rotate-3">
          <img src="/app/crop-review.webp" alt="A change waiting for approval in AlloCat: move ₹2,000 from Shopping to Goa trip" width={760} height={796} loading="lazy" className="-mx-3 mt-auto w-[calc(100%+1.5rem)] max-w-none rounded-t-[30px]" />
        </Card>
        <Card title="It speaks your language" body="Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi and English." className="!bg-black !text-white lg:translate-y-6 lg:rotate-1">
          <img src="/app/crop-languages.webp" alt="The language list in Voice log" width={752} height={868} loading="lazy" className="mt-7 w-full rounded-t-[26px]" />
        </Card>
        <Card title="Try it free" body="Every account gets a taste of AlloCat AI. No card needed." className="lg:rotate-[4deg]">
          <ul className="mt-8 space-y-3">
            {TRIES.map((t) => (
              <li key={t.text} className="flex items-center gap-3.5 rounded-[20px] bg-black/[0.05] p-3.5 text-[18px] font-medium">
                <span className="flex h-11 w-11 items-center justify-center rounded-tile bg-[#0a66e0] text-white">
                  <Icon name={t.icon} className="h-6 w-6" />
                </span>
                {t.text}
              </li>
            ))}
          </ul>
          <div className="mt-auto pb-7" data-cta>
            <AppStoreButton variant="black" label="Try AlloCat AI free" className="w-full" />
          </div>
        </Card>
      </ul>
    </div>
  </section>
);

export default Smart;
