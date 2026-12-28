import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { DownloadCTA } from "@/components/DownloadCTA";
import HeroLogo, { type Stop } from "@/components/home/HeroLogo";
import Icon from "@/components/kit/Icon";
import { cn } from "@/lib/utils";
import { BEATS, STEPS, STOPS, reached } from "./steps";
import StoryPhone from "./StoryPhone";

const clamp = (n: number) => Math.min(Math.max(n, 0), 1);
const ease = (t: number) => t * t * (3 - 2 * t);
type Spot = [x: number, y: number];

/** Phones get their own positions: the edges are close and the captions sit on top. */
const useMedia = (query: string, initial: boolean) => {
  const [wide, setWide] = useState(initial);
  useEffect(() => {
    const q = window.matchMedia(query);
    const read = () => setWide(q.matches);
    read();
    q.addEventListener("change", read);
    return () => q.removeEventListener("change", read);
  }, [query]);
  return wide;
};

/**
 * Something from real life that ends up in the app: it waits beside the phone, then flies in
 * and lands at `land`, when the phone's step changes. `show` is when it turns up (0 = from the start).
 * Function transforms on purpose: range arrays use the native scroll timeline, which misplaced fades.
 */
const Flyer = ({ p, spot, show = 0, land, tilt = 0, className, children }: {
  p: MotionValue<number>; spot: Spot; show?: number; land: number; tilt?: number; className?: string; children: ReactNode;
}) => {
  const TRIP = 0.045;
  const trip = (v: number) => ease(clamp((v - (land - TRIP)) / TRIP));
  const arrive = (v: number) => (show === 0 ? 1 : ease(clamp((v - show) / 0.03)));
  const x = useTransform(p, (v) => spot[0] * (1 - trip(v)) + (1 - arrive(v)) * Math.sign(spot[0] || 1) * 120);
  const y = useTransform(p, (v) => spot[1] * (1 - trip(v)) + trip(v) * 90 - Math.sin(trip(v) * Math.PI) * 70 - v * (show === 0 ? 60 : 0));
  const scale = useTransform(p, (v) => 1 - 0.72 * trip(v));
  const rotate = useTransform(p, (v) => tilt * (1 - trip(v)) + trip(v) * 14);
  const opacity = useTransform(p, (v) => arrive(v) * (1 - clamp((trip(v) - 0.72) / 0.28)));
  const visibility = useTransform(opacity, (o) => (o <= 0.001 ? "hidden" : "visible"));
  return (
    <motion.div className="absolute left-1/2 top-1/2 z-20 h-0 w-0 will-change-transform" style={{ x, y, scale, rotate, opacity, visibility }}>
      <div className={cn("absolute -translate-x-1/2 -translate-y-1/2", className)}>{children}</div>
    </motion.div>
  );
};

const Thing = ({ name }: { name: string }) => (
  <img src={`/objects/${name}.webp`} alt="" className="block h-auto w-full max-w-none drop-shadow-[0_24px_24px_rgba(0,20,80,0.35)]" />
);

const Sms = ({ to, amount }: { to: string; amount: string }) => (
  <div className="flex w-[284px] items-center gap-3 rounded-[22px] bg-white p-3.5 text-left text-black shadow-[0_20px_40px_-16px_rgba(0,20,80,0.6)]">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-tile bg-[#34c759] text-white">
      <Icon name="chat-round-dots-bold" className="h-5 w-5" />
    </span>
    <p className="text-[14px] leading-[18px]">
      <b className="font-semibold">Your bank</b>
      <br />
      Rs {amount} debited to {to}
    </p>
  </div>
);

/** The same bill the app reads in its bill screens. */
const BILL = [["Masala Dosa", 180], ["Filter Coffee", 80], ["Atta 5 kg", 265], ["Milk 1 L", 136], ["Shampoo", 199]] as const;

const Bill = () => (
  <div className="w-[200px] bg-[#fffdf6] p-4 text-[13px] leading-[1.75] text-black shadow-[0_24px_40px_-18px_rgba(0,20,80,0.7)]">
    <p className="mb-1.5 text-center font-bold">Sri Ganesh Stores</p>
    {BILL.map(([name, amount]) => (
      <p key={name} className="flex justify-between">
        <span>{name}</span> <span>{amount}</span>
      </p>
    ))}
    <p className="mt-1.5 flex justify-between border-t border-dashed border-black/40 pt-1.5 font-bold">
      <span>Total</span> <span>860</span>
    </p>
  </div>
);

/**
 * Hero and product tour in one. The promise and the download button first, with the phone rising
 * under them; then the phone stays put and the real app plays inside it as you scroll.
 */
const Story = () => {
  const track = useRef<HTMLDivElement>(null);
  const wide = useMedia("(min-width: 1024px)", true);
  const tablet = useMedia("(min-width: 700px)", true);
  const reduce = useMedia("(prefers-reduced-motion: reduce)", false);
  const { scrollYProgress: p } = useScroll({ target: track, offset: ["start start", "end end"] });

  const [step, setStep] = useState(0);
  const [beat, setBeat] = useState(-1);
  const read = (v: number) => {
    setStep(Math.max(reached(STEPS.map((s) => s.at), v), 0));
    setBeat(reached(BEATS.map((b) => b.from), v));
  };
  useMotionValueEvent(p, "change", read);
  useEffect(() => read(p.get()), [p]);

  // Tablets have room beside the phone, so what hugs its edge on a phone moves clear of it.
  const at = (desktop: Spot, phone: Spot): Spot => (wide ? desktop : tablet && Math.abs(phone[0]) > 100 ? [phone[0] * 1.72, phone[1]] : phone);

  /** Scroll to a section, or to a moment in the tour. */
  const visit = (to: Stop) => {
    const behavior = reduce ? "auto" : "smooth";
    if (typeof to === "string") return document.getElementById(to)?.scrollIntoView({ behavior });
    const el = track.current;
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + to * (el.offsetHeight - window.innerHeight), behavior });
  };

  return (
    <section id="how-it-works" className="relative">
      <div className="relative flex min-h-[100svh] flex-col items-center px-5 pb-24 pt-[104px] text-center text-white md:pb-28 md:pt-[112px]">
        <h1 className="hero-title">
          <span className="serif">The budget app</span> <span className="fade-down pb-[0.24em]">you can talk to.</span>
        </h1>
        <HeroLogo onPick={visit} />
        <p className="mt-5 max-w-[24rem] text-pretty text-[18px] leading-[1.4] md:mt-6 md:text-[21px]">Say what you spent. AlloCat AI sorts it into your budget.</p>
        <div className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row" data-cta>
          <DownloadCTA tone="photo" />
        </div>
      </div>

      <div ref={track} id="tour" className="relative h-[640svh]">
        {STOPS.map((p) => (
          <i key={p} className="tour-stop" style={{ top: `calc(${p} * (100% - 100svh))` }} aria-hidden />
        ))}
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {/* Captions: left of the phone, or above it on small screens */}
          <div className="absolute inset-x-5 top-[84px] z-10 grid text-center text-white lg:inset-y-0 lg:left-[max(1.5rem,calc(50%-600px))] lg:right-auto lg:top-0 lg:w-[min(380px,calc(50vw-220px))] lg:content-center lg:text-left">
            {BEATS.map((b, i) => (
              <div
                key={b.title}
                className={cn(
                  "transition-[opacity,transform] duration-500 ease-ios-out [grid-area:1/1] lg:self-center",
                  i === beat ? "opacity-100" : "opacity-0",
                  i < beat && "-translate-y-6",
                  i > beat && "translate-y-6",
                )}
              >
                <h2 className="t-display text-balance max-lg:!text-[27px]">{b.title}</h2>
                <p className="mx-auto mt-2 max-w-[22rem] text-pretty text-[15px] leading-[1.4] text-white lg:mx-0 lg:mt-5 lg:text-[19px]">{b.body}</p>
              </div>
            ))}
          </div>

          <div className="absolute inset-0" aria-hidden>
            <div className="story-phone absolute left-1/2 z-10">
              <StoryPhone step={step} />
            </div>
            {!reduce && (
              <>
                <Flyer p={p} spot={at([330, -150], [168, 0])} land={0.095} tilt={5} className="w-[176px] max-lg:w-[96px]"><Thing name="chai" /></Flyer>
                <Flyer p={p} spot={at([480, 40], [168, 130])} land={0.175} tilt={-4} className="w-[210px] max-lg:w-[112px]"><Thing name="bag" /></Flyer>
                <Flyer p={p} spot={at([330, 190], [160, 262])} show={wide || tablet ? 0 : 0.545} land={0.655} tilt={6} className="w-[190px] max-lg:w-[104px]"><Thing name="coin" /></Flyer>
                <Flyer p={p} spot={at([370, -90], [40, 60])} show={0.245} land={0.31} tilt={5}><Bill /></Flyer>
                <Flyer p={p} spot={at([390, -60], [14, 175])} show={0.85} land={0.91} tilt={2}><Sms to="ZEPTO" amount="486" /></Flyer>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
