import Phone, { type Screen } from "@/components/kit/Phone";
import { cn } from "@/lib/utils";

const CARDS: { id: Screen; title: string; body: string; alt: string; look: string }[] = [
  {
    id: "net-worth",
    title: "See what you're worth",
    body: "Bank, funds, gold and cash, minus what you owe. One number, and which way it's moving.",
    alt: "Wealth screen, Net worth: ₹5,53,300, up ₹47,383 this month",
    look: "bg-white text-black lg:-rotate-[1.6deg]",
  },
  {
    id: "debt",
    title: "Watch loans shrink",
    body: "EMIs count down as you pay, next to the money friends still owe you. We never sell you a loan.",
    alt: "Wealth screen, Debt: ₹1,23,600 outstanding, friends owe ₹6,500",
    look: "bg-black text-white lg:rotate-[1.4deg]",
  },
  {
    id: "goals",
    title: "Fill up a goal",
    body: "An emergency fund, Goa, that new laptop. Put money aside each month and watch each one grow.",
    alt: "Wealth screen, Goals: ₹1,66,000 saved toward three goals",
    look: "bg-white text-black lg:-rotate-[1deg]",
  },
];

/** Beyond the monthly budget: three cards that pile up as you scroll. */
const Wealth = () => (
  <section id="wealth" className="py-20 md:py-28">
    <div className="container">
      <h2 className="t-display mx-auto mb-12 text-white max-w-[16ch] text-balance text-center md:mb-16">Your whole money picture, also free.</h2>
      {CARDS.map((c, i) => (
        <article
          key={c.id}
          className={cn("sticky mb-6 grid h-[540px] overflow-hidden rounded-[36px] shadow-[0_30px_70px_-30px_rgba(0,30,90,0.6)] px-6 pt-8 md:h-[520px] md:grid-cols-2 md:gap-10 md:px-14 md:pt-0", c.look)}
          style={{ top: `calc(max(84px, 50svh - 260px) + ${i * 14}px)` }}
        >
          <div className="md:self-center">
            <h3 className="font-display text-[34px] font-medium leading-[1.04] tracking-[-0.035em] md:text-[52px]">{c.title}</h3>
            <p className="mt-3 max-w-[26rem] text-[16px] leading-[1.45] md:mt-5 md:text-[19px]">{c.body}</p>
          </div>
          <div className="mx-auto mt-6 w-full max-w-[270px] md:mt-14 md:max-w-[340px]">
            <Phone screen={c.id} alt={c.alt} />
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Wealth;
