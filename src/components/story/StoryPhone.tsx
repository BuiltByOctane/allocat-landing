import { useEffect } from "react";
import { STEPS } from "./steps";

const src = (i: number) => `/app/${STEPS[i].frame}.webp`;

/**
 * The real app, screen by screen, in a phone drawn at 340 x 690 and scaled by the caller.
 * Only the current screen and its neighbours are mounted, so a phone never holds all of them
 * decoded. Later screens fade in over earlier ones, which makes scrolling back work the same way.
 */
const StoryPhone = ({ step }: { step: number }) => {
  useEffect(() => {
    const load = () => STEPS.forEach((_, i) => { new Image().src = src(i); });
    const t = window.setTimeout(load, 1500); // after the hero has what it needs
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="h-[690px] w-[340px] rounded-[54px] bg-[#17171a] p-2.5 shadow-[0_0_0_1.5px_#55555c,0_50px_80px_-30px_rgba(0,20,70,0.6)]">
      <div className="relative h-full overflow-hidden rounded-[45px] bg-[#f2f2f7] text-black">
        {STEPS.map((s, i) =>
          Math.abs(i - step) > 1 ? null : (
            <img
              key={s.frame}
              src={src(i)}
              alt=""
              width={800}
              height={1676}
              decoding="sync"
              className="absolute inset-0 h-full w-full transition-opacity duration-300 ease-ios-out"
              style={{ zIndex: i, opacity: i <= step ? 1 : 0 }}
            />
          ),
        )}
        <div className="absolute inset-x-0 top-0 z-50 flex items-center justify-between px-7 pt-2.5 text-[14px] font-semibold">
          <span>9:41</span>
          <span className="h-6 w-6 rounded-full bg-black" />
          <span className="w-8 text-right">5G</span>
        </div>
      </div>
    </div>
  );
};

export default StoryPhone;
