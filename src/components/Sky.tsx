import { motion, useScroll, useTransform } from "framer-motion";
import Drift from "@/components/Drift";

const clamp = (n: number) => Math.min(Math.max(n, 0), 1);
// The page is pre-rendered, where there is no window.
const vh = () => (typeof window === "undefined" ? 1 : window.innerHeight || 1);

/**
 * One sky behind the whole page. The cloud banks frame the hero, part as you scroll into it,
 * and the light goes down before the closing scene (`#closing`), which starts in the same navy.
 * Three transparent layers moved with transforms only; no blur or blend modes, so it stays smooth.
 */
const Sky = () => {
  const { scrollY } = useScroll();
  const part = (y: number) => clamp(y / (vh() * 0.9));
  const leftX = useTransform(scrollY, (y) => `${-74 * part(y)}%`);
  const rightX = useTransform(scrollY, (y) => `${74 * part(y)}%`);
  const rise = useTransform(scrollY, (y) => `${-y * 0.012}px`);
  const grow = useTransform(scrollY, (y) => 1 + 0.22 * part(y));
  const floorY = useTransform(scrollY, (y) => `${46 * part(y)}%`);
  const night = useTransform(scrollY, (y) => {
    const end = typeof document === "undefined" ? null : document.getElementById("closing");
    return end ? clamp(1 - (end.offsetTop - y - vh() * 0.7) / (vh() * 1.1)) : 0;
  });

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[100lvh] overflow-hidden bg-[linear-gradient(180deg,#0455cd_0%,#0c6bdc_45%,#1f86ec_100%)]" aria-hidden>
      <motion.div className="absolute -left-[12%] bottom-[-6%] w-[62vh] origin-bottom-left md:-left-[3%] md:w-[max(40vw,72vh)]" style={{ x: leftX, y: rise, scale: grow }}>
        <picture>
          <source media="(max-width: 767px)" srcSet="/sky/left-small.webp" />
          <img src="/sky/left.webp" alt="" className="cloud-drift block w-full opacity-60" />
        </picture>
      </motion.div>
      <motion.div className="absolute -right-[14%] bottom-[-6%] w-[62vh] origin-bottom-right md:-right-[3%] md:w-[max(40vw,72vh)]" style={{ x: rightX, y: rise, scale: grow }}>
        <picture>
          <source media="(max-width: 767px)" srcSet="/sky/right-small.webp" />
          <img src="/sky/right.webp" alt="" className="cloud-drift block w-full opacity-60 [animation-delay:-14s]" />
        </picture>
      </motion.div>
      <motion.img src="/sky/floor.webp" alt="" className="absolute bottom-[-17%] opacity-50 left-1/2 -ml-[max(56vw,560px)] w-[max(112vw,1120px)] max-w-none" style={{ y: floorY }} />
      {/* Open sky behind the hero copy, so white text stays readable. */}
      <div className="absolute inset-0 bg-[radial-gradient(46%_42%_at_50%_80%,rgba(12,100,214,0.92),rgba(12,100,214,0)_100%)] max-md:bg-[radial-gradient(90%_40%_at_50%_78%,rgba(12,100,214,0.92),rgba(12,100,214,0)_100%)]" />
      {/* Under the night layer, so they go dark with the sky. */}
      <Drift />
      <motion.div className="absolute inset-0 bg-[#050d24]" style={{ opacity: night }} />
    </div>
  );
};

export default Sky;
