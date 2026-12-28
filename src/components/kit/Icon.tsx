import icons from "@/lib/solar.json";

/** Solar icons, the app's icon set. Copy more from allocat-web/lib/icons/solar-subset.json. */
export type IconName = keyof typeof icons;

const Icon = ({ name, className }: { name: IconName; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden dangerouslySetInnerHTML={{ __html: icons[name] }} />
);

export default Icon;
