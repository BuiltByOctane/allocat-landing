import { useEffect, useState } from "react";
import { AppStoreButton } from "@/components/DownloadCTA";
import { cn } from "@/lib/utils";

/** Phones: one download button always in reach, except where the page already shows its own (`data-cta`). */
const StickyDownload = () => {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setShown(visible.size === 0);
    });
    document.querySelectorAll("[data-cta]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-[transform,visibility] duration-500 ease-ios-out md:hidden",
        shown ? "visible translate-y-0" : "invisible translate-y-full",
      )}
    >
      <AppStoreButton variant="black" label="Get AlloCat free" className="w-full ring-1 ring-white/25" />
    </div>
  );
};

export default StickyDownload;
