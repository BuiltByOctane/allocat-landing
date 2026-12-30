import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Things in the sky that pass as you scroll, behind the page.
 * `at` is [section id, how far down it (0 to 1)]: when that point is mid-screen, so is the object.
 * `speed` is its depth: under 1 is far away and slow, over 1 is close and quick.
 * `x` is the distance from the middle of the screen in px at 1440 wide, `phone` the same at 390;
 * leave `phone` out to skip small screens. `side` pins a cloud bank to a screen edge instead.
 */
type Item = {
  src: string;
  at: [string, number];
  speed: number;
  x?: number;
  phone?: number;
  side?: "left" | "right";
  size: string;
  /** Sideways travel in px, and turn in degrees, over one screen of movement. */
  slide?: number;
  turn?: number;
  /** Extra push outwards, in px over one screen, once past the middle. */
  exit?: number;
  /** Screens from 700px up need at least this width; narrower ones have no room for it. */
  from?: number;
};

const thing = (name: string) => `/objects/drift/${name}.webp`;
const LEFT = thing("cloud-left");
const RIGHT = thing("cloud-right");
const CLOUD = "w-[max(26vw,250px)] opacity-60";

const ITEMS: Item[] = [
  // Clouds first, so everything else flies in front of them.
  { src: RIGHT, at: ["how-it-works", 0.3], speed: 0.5, side: "right", from: 700, size: CLOUD },
  { src: LEFT, at: ["how-it-works", 0.55], speed: 0.5, side: "left", from: 1400, size: "w-[13vw] opacity-60" },
  { src: RIGHT, at: ["how-it-works", 0.84], speed: 0.6, side: "right", from: 700, size: CLOUD },
  { src: LEFT, at: ["ai", 0.5], speed: 1.25, side: "left", size: CLOUD },
  { src: RIGHT, at: ["setup", 0.6], speed: 1.25, side: "right", size: CLOUD },
  { src: LEFT, at: ["wealth", 0.55], speed: 0.8, side: "left", size: CLOUD },
  { src: RIGHT, at: ["pricing", 0.62], speed: 1.25, side: "right", size: CLOUD },

  // The tour: the phone stands still, so these are what moves past it. They leave sideways, clear of the captions.
  { src: thing("kite-pink"), at: ["how-it-works", 0.5], speed: 0.34, x: 500, phone: 160, exit: 260, turn: 10, size: "w-[230px] max-lg:w-[120px]" },
  { src: thing("kite-green"), at: ["how-it-works", 0.64], speed: 0.26, x: -690, phone: -172, exit: 300, turn: -8, from: 1400, size: "w-[136px] max-lg:w-[92px]" },
  { src: thing("balloon"), at: ["how-it-works", 0.76], speed: 0.3, x: 530, phone: 172, exit: 260, size: "w-[250px] max-lg:w-[120px]" },

  // Planes cross in the gap above a heading, at the page's own speed, so they never fly behind the words.
  { src: thing("plane"), at: ["ai", 0], speed: 1, x: 420, phone: 90, slide: -420, turn: -6, size: "w-[230px] max-lg:w-[110px]" },
  { src: "/objects/coin.webp", at: ["ai", 0.99], speed: 1.3, x: 500, phone: 178, turn: 26, size: "w-[130px] max-lg:w-[70px]" },
  { src: thing("kite-green"), at: ["setup", 0.12], speed: 0.72, x: -450, phone: -186, slide: -60, turn: 10, size: "w-[210px] max-lg:w-[84px]" },
  { src: thing("balloon"), at: ["wealth", 0.05], speed: 0.62, x: 470, phone: 186, size: "w-[260px] max-lg:w-[112px]" },
  { src: thing("balloon"), at: ["wealth", 0.02], speed: 0.45, x: -500, size: "w-[110px] opacity-90" },
  { src: "/objects/coin.webp", at: ["pricing", 0.08], speed: 1.3, x: -430, phone: -182, turn: -26, size: "w-[150px] max-lg:w-[74px]" },
  { src: thing("kite-pink"), at: ["pricing", 0.14], speed: 0.68, x: 470, phone: 194, slide: 50, turn: 9, size: "w-[220px] max-lg:w-[100px]" },
  { src: thing("plane"), at: ["faq", 0], speed: 1, x: 420, phone: 90, slide: -420, turn: -6, size: "w-[210px] max-lg:w-[100px]" },
];

const Drift = () => {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = layer.current;
    if (!root) return;
    const els = Array.from(root.children) as HTMLElement[];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let spots: { y: number; h: number; x: number; on: boolean }[] = [];
    let vh = 1;

    const draw = () => {
      const mid = window.scrollY + vh / 2;
      els.forEach((el, i) => {
        const { y, h, x, on } = spots[i];
        const { speed, slide = 0, turn = 0, exit = 0 } = ITEMS[i];
        const away = (y - mid) * (still.matches ? 1 : speed);
        const seen = on && Math.abs(away) < (vh + h) / 2 + 40;
        if (seen !== (el.dataset.seen === "true")) el.dataset.seen = String(seen);
        if (!seen) return;
        const t = still.matches ? 0 : -away / vh;
        el.style.transform = `translate3d(${x + slide * t + Math.sign(x) * exit * Math.max(t, 0)}px, ${vh / 2 + away - h / 2}px, 0) rotate(${turn * t}deg)`;
      });
    };

    // Sizes and section positions are read here only, never while scrolling.
    const measure = () => {
      const w = window.innerWidth;
      vh = root.offsetHeight;
      const small = w < 700;
      const k = small ? w / 390 : Math.min(Math.max(w / 1440, 0.72), 1.25);
      spots = els.map((el, i) => {
        const { at, x = 0, phone, side, from = 0 } = ITEMS[i];
        const section = document.getElementById(at[0]);
        const box = section?.getBoundingClientRect();
        return {
          y: box ? box.top + window.scrollY + box.height * at[1] : 0,
          h: el.offsetHeight,
          x: side ? 0 : (small ? (phone ?? 0) : x) * k - el.offsetWidth / 2,
          on: !!box && (small ? phone !== undefined || (!!side && !from) : w >= from),
        };
      });
      draw();
    };

    measure();
    // Fires when a question opens, an image loads or the window changes size.
    const size = new ResizeObserver(measure);
    size.observe(document.body);
    size.observe(root);
    window.addEventListener("scroll", draw, { passive: true });
    still.addEventListener("change", draw);
    return () => {
      size.disconnect();
      window.removeEventListener("scroll", draw);
      still.removeEventListener("change", draw);
    };
  }, []);

  return (
    <div ref={layer} className="absolute inset-0">
      {ITEMS.map(({ src, side, size }, i) => (
        <div
          key={i}
          className={cn("drift absolute top-0", side === "left" ? "left-0" : side === "right" ? "right-0" : "left-1/2", size)}
        >
          <img {...{ fetchpriority: "low" }} src={src} alt="" decoding="async" className={cn("block w-full", side ? "aspect-[1100/1460]" : "drift-sway")} style={{ animationDelay: `${-i * 1.7}s` }} />
        </div>
      ))}
    </div>
  );
};

export default Drift;
