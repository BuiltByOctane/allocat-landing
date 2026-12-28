import { useState } from "react";
import { ArrowRight, Bell, Share, Plus, X } from "lucide-react";
import { Capsule, type CapsuleSize, type CapsuleVariant } from "@/components/kit/Capsule";
import WaitlistForm from "@/components/WaitlistForm";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { usePlatform } from "@/hooks/use-platform";
import { LOGIN_URL, PLAY_STORE_URL } from "@/lib/links";
import { track, trackClick } from "@/lib/track";
import { cn } from "@/lib/utils";

/** Google Play mark. */
export const PlayIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 512 512" className={className} fill="currentColor" aria-hidden>
    <path d="M325.3 234.3 104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l220.7-221.3 60.1 60.1L104.6 499z" />
  </svg>
);

interface ButtonProps {
  variant?: CapsuleVariant;
  size?: CapsuleSize;
  label?: string;
  className?: string;
}

const PlayStoreButton = ({ variant = "primary", size = "lg", label = "Get it on Google Play", className }: ButtonProps) => (
  <Capsule asChild variant={variant} size={size} className={className}>
    <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" onClick={trackClick("cta_play_click")}>
      <PlayIcon className="h-4 w-4" /> {label}
    </a>
  </Capsule>
);

const WebAppButton = ({ variant = "gray", size = "lg", label = "Open the web app", className }: ButtonProps) => (
  <Capsule asChild variant={variant} size={size} className={className}>
    <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" onClick={trackClick("cta_login_click")}>
      {label} <ArrowRight className="h-4 w-4" />
    </a>
  </Capsule>
);

/**
 * iOS "install the web app" button. iOS Safari has no programmatic install prompt,
 * so it reveals the manual Add-to-Home-Screen steps and a link to open the app.
 */
const IosInstallButton = ({ variant = "gray", size = "lg", label = "Use on iPhone", className }: ButtonProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <Capsule
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={() =>
          setOpen((v) => {
            if (!v) track("pwa_ios_help");
            return !v;
          })
        }
        aria-expanded={open}
      >
        <Share className="h-4 w-4" /> {label}
      </Capsule>

      {open && (
        <div className="absolute bottom-[calc(100%+0.75rem)] left-1/2 z-50 w-[288px] -translate-x-1/2 rounded-card bg-popover p-4 text-left text-popover-foreground shadow-2xl ring-1 ring-border">
          <div className="mb-3 flex items-center justify-between">
            <span className="t-headline">Install on iPhone</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-muted text-muted-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <ol className="t-subhead space-y-2.5 text-muted-foreground">
            {[
              <>
                Tap <Share className="inline h-3.5 w-3.5 text-foreground" /> Share in Safari
              </>,
              <>
                Choose <Plus className="inline h-3.5 w-3.5 text-foreground" /> Add to Home Screen
              </>,
            ].map((step, i) => (
              <li key={i} className="flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-[12px] font-semibold text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <WebAppButton variant="primary" size="md" label="Open AlloCat" className="mt-4 w-full" />
        </div>
      )}
    </div>
  );
};

/** Waitlist for a native iPhone app; the form opens in a dialog. */
export const IosWaitlistButton = ({ variant = "primary", size = "lg", label = "Join the iOS waitlist", className }: ButtonProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (v) track("cta_waitlist_open");
        setOpen(v);
      }}
    >
      <Capsule type="button" variant={variant} size={size} className={className} onClick={() => setOpen(true)}>
        <Bell className="h-4 w-4" /> {label}
      </Capsule>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-sheet border-border bg-popover p-6 sm:rounded-sheet">
        <div className="pr-6">
          <DialogTitle className="t-title mb-1.5 text-foreground">A native iPhone app</DialogTitle>
          <DialogDescription className="t-subhead text-muted-foreground">
            Tell us you want one. We'll send a single email when it launches.
          </DialogDescription>
        </div>
        <WaitlistForm source="cta" />
      </DialogContent>
    </Dialog>
  );
};

/** For people reading on a computer: the shortest way onto their phone. */
export const PlayQr = ({ className }: { className?: string }) => (
  <div className={cn("items-center gap-3 text-left", className)}>
    <img src="/qr-play.svg" alt="QR code for AlloCat on Google Play" width={64} height={64} className="h-16 w-16 rounded-[14px] bg-white p-1.5" />
    <span className="text-[14px] leading-[18px]">
      Scan to get it
      <br />
      on your phone
    </span>
  </div>
);

/**
 * One store button for a pricing card: iOS → web app, Android/desktop → Play Store.
 */
export const AppStoreButton = ({ variant = "gray", size = "lg", label = "Get the app", className }: ButtonProps) => {
  const platform = usePlatform();
  if (platform === "ios") return <WebAppButton variant={variant} size={size} className={className} />;
  return <PlayStoreButton variant={variant} size={size} className={className} label={label} />;
};

/**
 * Primary download pair. Adapts to the visitor's device:
 * - Android → Play Store + open in browser
 * - iOS     → add the web app to the Home Screen + iOS waitlist
 * - Desktop → Play Store + try on the web
 * `tone="photo"` is for the hero image: white primary, dark secondary.
 */
export const DownloadCTA = ({ size = "lg", tone = "page" }: { size?: CapsuleSize; tone?: "page" | "photo" }) => {
  const platform = usePlatform();
  const primary: CapsuleVariant = tone === "photo" ? "white" : "primary";
  const secondary: CapsuleVariant = tone === "photo" ? "photo" : "gray";

  if (platform === "ios") {
    return (
      <>
        <IosInstallButton variant={primary} size={size} />
        <IosWaitlistButton variant={secondary} size={size} />
      </>
    );
  }

  return (
    <>
      <PlayStoreButton variant={primary} size={size} />
      <WebAppButton variant={secondary} size={size} label={platform === "android" ? "Open in browser" : "Open the web app"} />
    </>
  );
};
