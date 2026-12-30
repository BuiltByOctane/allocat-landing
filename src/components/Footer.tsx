import { DownloadCTA, IosWaitlistButton, PlayIcon, PlayQr } from "@/components/DownloadCTA";
import BrandMark from "@/components/kit/BrandMark";
import { PLAY_STORE_URL, PRIVACY_URL, TERMS_URL } from "@/lib/links";
import { usePlatform } from "@/hooks/use-platform";
import { PAGES } from "@/lib/site";
import { track, trackClick } from "@/lib/track";

const FOOTER_LINKS: Record<string, { label: string; href: string }[]> = {
  Product: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "AlloCat AI", href: "/#ai" },
    { label: "Wealth", href: "/#wealth" },
    { label: "Pricing", href: "/#pricing" },
  ],
  Features: [
    { label: "SMS expense tracker", href: PAGES.sms.path },
    { label: "Voice expense tracker", href: PAGES.voice.path },
    { label: "Bank statement reader", href: PAGES.statement.path },
  ],
  Guides: [
    { label: "50/30/20 calculator", href: PAGES.calculator.path },
    { label: "Track UPI expenses", href: PAGES.trackUpi.path },
    { label: "All guides", href: PAGES.blog.path },
  ],
  AlloCat: [
    { label: "What is AlloCat?", href: PAGES.about.path },
    { label: "Google Play", href: PLAY_STORE_URL },
    { label: "Web app", href: "https://allocat.xyz" },
    { label: "Privacy", href: PRIVACY_URL },
    { label: "Terms", href: TERMS_URL },
  ],
};

/** Closing call, then the links. */
const Footer = () => {
  const platform = usePlatform();

  return (
  <footer className="ink !bg-[#050d24] !bg-none pb-8">
    <div id="closing" data-cta className="relative isolate mb-16 flex min-h-[92svh] items-end overflow-hidden text-white">
      <img
        {...{ fetchpriority: "low" }}
        srcSet="/scene/stills/5-room-night-1280.webp 1280w, /scene/stills/5-room-night-2400.webp 2400w"
        sizes="100vw"
        src="/scene/stills/5-room-night-1280.webp"
        alt="Allo the cat asleep in a quiet room at night"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_50%] max-lg:h-[64%]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#050d24_38%,rgba(5,13,36,0.5)_52%,transparent_66%)] lg:bg-[linear-gradient(90deg,rgba(2,6,20,0.88)_0%,rgba(2,6,20,0.5)_48%,transparent_72%)]" aria-hidden />
      <div className="absolute inset-x-0 top-0 -z-10 h-1/3 bg-[linear-gradient(180deg,#050d24,transparent)]" aria-hidden />
      <div className="container pb-14 text-center lg:pb-24 lg:text-left">
        <h2 className="t-hero mx-auto max-w-[13ch] text-balance lg:mx-0">Know where it went. Sleep fine.</h2>
        <p className="mx-auto mb-8 mt-5 max-w-[26rem] lg:mx-0 text-[17px] leading-[1.45] md:text-[19px]">
          Set up your first budget tonight. It takes a few minutes and costs nothing.
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:max-w-[760px] lg:justify-start">
          <DownloadCTA tone="photo" />
          {/* On iPhones the pair above already includes it. */}
          {platform !== "ios" && <IosWaitlistButton variant="photo" />}
          <PlayQr className="mt-3 hidden lg:flex" />
        </div>
      </div>
    </div>

    <div className="container">
      <div className="mb-12 grid grid-cols-2 gap-10 md:grid-cols-6">
        <div className="col-span-2">
          <a href="/" className="mb-4 flex w-fit items-center gap-2 transition-opacity hover:opacity-75">
            <BrandMark tone="white" className="h-8" />
            <span className="font-brand text-xl font-bold tracking-[-0.03em] text-foreground">allocat</span>
          </a>
          <p className="t-subhead mb-6 max-w-xs text-muted-foreground">
            A private personal finance app that helps you budget every rupee. Plan your money. Live your life.
          </p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackClick("cta_play_click")}
            className="surface inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Get it on Google Play"
          >
            <PlayIcon className="h-4 w-4" />
          </a>
        </div>

        {Object.entries(FOOTER_LINKS).map(([title, links]) => (
          <div key={title}>
            <h3 className="t-caption mb-4">{title}</h3>
            <ul className="space-y-3">
              {links.map((link) => {
                const external = link.href.startsWith("http");
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      onClick={link.href === PLAY_STORE_URL ? () => track("cta_play_click") : undefined}
                      className="t-subhead text-soft transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-separator pt-8 sm:flex-row">
        <span className="t-footnote text-muted-foreground">
          Built by © {new Date().getFullYear()}{" "}
          <a
            href="https://www.devoctane.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground hover:underline"
          >
            Octane Innovations
          </a>
          . All rights reserved.
        </span>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
