import type Lenis from "lenis";
import type { VirtualScrollData } from "lenis";
import { STOPS } from "@/components/story/steps";

const EXPO = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));
const CUBIC = (t: number) => 1 - Math.pow(1 - t, 3);

/** Never let go of a stop sooner than this, and always let go after the longer one, in ms. */
const MIN_REST = 650;
const MAX_REST = 1700;

/**
 * Paces wheel and trackpad scrolling through the product tour, so a caption gets read before the
 * next one arrives. One push glides as far as the next stop and rests there; what is left of that
 * push is dropped, and the next push carries on. Scrolling back up is never held.
 * Touch screens get the same from CSS scroll snapping (.tour-stop in index.css).
 */
export const tourPace = (lenis: () => Lenis | null) => {
  let restedAt = 0; // when the current stop became the target; 0 while free
  let lastAt = 0;
  let lastDelta = 0;

  return (data: VirtualScrollData) => {
    const l = lenis();
    const track = document.getElementById("tour");
    if (!l || !track || !data.event.type.includes("wheel")) return true;

    const now = performance.now();
    const at = data.event.timeStamp; // when the hand moved, not when a busy page got round to it
    const newPush = at - lastAt > 180 || Math.abs(data.deltaY) > Math.abs(lastDelta) * 1.3 + 4;
    lastAt = at;
    lastDelta = data.deltaY;

    const top = track.getBoundingClientRect().top + window.scrollY;
    const run = track.offsetHeight - window.innerHeight;
    const from = l.targetScroll;
    const inTour = from > top - window.innerHeight * 1.05 && from < top + run;
    l.options.duration = inTour ? 1.5 : 1.1;
    l.options.easing = inTour ? CUBIC : EXPO;
    if (!inTour || data.deltaY <= 0) {
      restedAt = 0;
      return true;
    }

    if (restedAt) {
      const rested = now - restedAt;
      const settled = Math.abs(l.animatedScroll - from) < 40;
      if (rested < MIN_REST || !(rested > MAX_REST || (settled && newPush))) {
        if (data.event.cancelable) data.event.preventDefault();
        return false;
      }
      restedAt = 0;
    }

    const next = STOPS.map((p) => top + p * run).find((y) => y > from + 2);
    if (next !== undefined && from + data.deltaY >= next) {
      data.deltaY = next - from;
      restedAt = now;
    }
    return true;
  };
};
