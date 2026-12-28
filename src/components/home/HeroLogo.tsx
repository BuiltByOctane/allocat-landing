import { useEffect, useRef, useState, type CSSProperties } from "react";

/** Where a sticker leads: a point in the product tour (0 to 1), or a section id. */
export type Stop = number | string;

/**
 * Resting places around the logo. Small screens: `m`, x is a side, y is in % of the logo's width.
 * Large screens: `d`, x as a share of the free half-width, y in % of the logo's width.
 */
const STICKERS: { name: string; label: string; to: Stop; m: [number, number]; d: [number, number]; tilt: number }[] = [
  { name: "voice", label: "Voice log", to: 0.07, m: [-1, -37], d: [-0.62, -20], tilt: -7 },
  { name: "chat", label: "Chat", to: 0.515, m: [1, -37], d: [0.62, -20], tilt: 6 },
  { name: "bill", label: "Bill log", to: 0.405, m: [-1, -2], d: [-0.98, 12], tilt: 5 },
  { name: "plan", label: "Planning", to: 0.8, m: [1, -2], d: [0.98, 12], tilt: -5 },
  { name: "goals", label: "Goals", to: "wealth", m: [-1, 33], d: [-0.66, 48], tilt: -4 },
  { name: "worth", label: "Net worth", to: "wealth", m: [1, 33], d: [0.66, 48], tilt: 7 },
];

/** The app icon in 3D. Tap it and the features burst out as stickers; tap a sticker to see that feature. */
const HeroLogo = ({ onPick }: { onPick: (to: Stop) => void }) => {
  const [open, setOpen] = useState(false);
  const meow = useRef<HTMLAudioElement>();

  // The app's own cat notification sound, fetched ahead so it plays the moment the logo is tapped.
  useEffect(() => {
    const sound = new Audio("/sounds/meow.mp3");
    sound.preload = "auto";
    sound.volume = 0.6;
    meow.current = sound;
    return () => sound.pause();
  }, []);

  const tap = () => {
    setOpen(!open);
    const sound = meow.current;
    if (!sound) return;
    sound.currentTime = 0;
    sound.play().catch(() => {}); // blocked or unsupported: the stickers still open
  };

  return (
    <div className="hero-logo relative z-10 -mt-[8px] w-[min(74vw,300px,32svh)] md:-mt-[16px] xl:-mt-[38px] md:w-[min(400px,39svh)]" data-open={open}>
      <button
        type="button"
        onClick={tap}
        aria-expanded={open}
        aria-controls="hero-stickers"
        aria-label={open ? "Hide the features" : "Show what AlloCat does"}
        className="hero-mark relative z-10 block w-full rounded-[24%] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
      >
        <img src="/objects/logo.webp" alt="" width={900} height={900} fetchPriority="high" className="block h-auto w-full" />
        <span className="hero-hint absolute right-[2%] top-[6%] rounded-pill bg-white px-3.5 py-1.5 text-[14px] font-semibold text-black md:text-[16px]">Tap me</span>
      </button>
      <ul id="hero-stickers">
        {STICKERS.map((s, i) => (
          <li
            key={s.name}
            className="hero-sticker"
            style={{ "--mx": s.m[0], "--my": s.m[1], "--dx": s.d[0], "--dy": s.d[1], "--tilt": `${s.tilt}deg`, "--i": i } as CSSProperties}
          >
            <button type="button" onClick={() => onPick(s.to)} className="group block w-full rounded-[22%] text-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white">
              <img src={`/objects/stickers/${s.name}.webp`} alt="" width={288} height={288} decoding="async" className="block h-auto w-full transition-transform duration-300 ease-ios-out group-hover:scale-110" />
              <span className="relative -mt-1.5 inline-block whitespace-nowrap rounded-pill bg-white px-2.5 py-0.5 text-[12px] font-semibold text-black lg:px-3.5 lg:py-1 lg:text-[15px]">{s.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HeroLogo;
