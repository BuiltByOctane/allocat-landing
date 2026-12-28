import Icon, { type IconName } from "@/components/kit/Icon";
import { cn } from "@/lib/utils";

/** iOS system colours, as the app's `.row-icon.tone-*` tiles use them. */
export const TONES = {
  blue: "#0a84ff",
  green: "#30d158",
  orange: "#ff9f0a",
  red: "#ff453a",
  purple: "#bf5af2",
  indigo: "#5e5ce6",
  teal: "#40c8e0",
  pink: "#ff375f",
  yellow: "#ffd60a",
  gray: "#8e8e93",
} as const;

export type Tone = keyof typeof TONES;

/** Solid rounded tile with a white glyph: the app's settings-row icon. */
const IconTile = ({
  icon,
  tone = "blue",
  size = "md",
  className,
}: {
  icon: IconName;
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  className?: string;
}) => {
  const box = { sm: "h-7 w-7 rounded-[7px]", md: "h-10 w-10 rounded-tile", lg: "h-12 w-12 rounded-[12px]" }[size];
  const glyph = { sm: "h-4 w-4", md: "h-5 w-5", lg: "h-6 w-6" }[size];
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center text-white", box, className)}
      style={{
        background: `linear-gradient(180deg, color-mix(in srgb, ${TONES[tone]} 88%, white), ${TONES[tone]})`,
      }}
      aria-hidden
    >
      <Icon name={icon} className={glyph} />
    </span>
  );
};

export default IconTile;
