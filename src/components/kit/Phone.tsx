import { cn } from "@/lib/utils";

/**
 * A phone showing a real v2 app screen (demo data), cut off by whatever holds it.
 * Screens come from allocat-web/play-assets/v2/phone, cropped to the display.
 */
export type Screen = "net-worth" | "goals" | "debt";

const Phone = ({ screen, alt, className }: { screen: Screen; alt: string; className?: string }) => (
  // Corners are sized from the phone's own width (cqw), so every size keeps the same shape.
  <div className={cn("w-full p-[1.5px] pb-0 [container-type:inline-size]", className)}>
    <div className="rounded-t-[12.6cqw] bg-[#17171a] p-[2.2cqw] pb-0 shadow-[0_0_0_1.5px_#55555c]">
      <div className="overflow-hidden rounded-t-[10.8cqw]">
        <img
          src={`/screens/${screen}.webp`}
          alt={alt}
          width={800}
          height={1410}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
    </div>
  </div>
);

export default Phone;
