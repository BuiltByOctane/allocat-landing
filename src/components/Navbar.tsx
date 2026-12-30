import { Link, useLocation, useNavigate } from "react-router-dom";
import { AppStoreButton } from "@/components/DownloadCTA";
import BrandMark from "@/components/kit/BrandMark";
import { LOGIN_URL } from "@/lib/links";
import { PAGES } from "@/lib/site";
import { trackClick } from "@/lib/track";

const NAV_LINKS = [
  { label: "How it works", id: "how-it-works" },
  { label: "AlloCat AI", id: "ai" },
  { label: "Pricing", id: "pricing" },
  { label: "FAQ", id: "faq" },
];
const LINK = "rounded-pill px-3.5 py-2 text-[15px] font-medium text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

/** One short bar, frosted glass over whatever scrolls behind it (.nav-glass in index.css). On phones it's only the logo and the download button. */
const Navbar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const go = (id?: string) => {
    if (pathname !== "/") return navigate(id ? `/#${id}` : "/");
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav id="main-nav" className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-4">
      <div className="pointer-events-auto flex h-14 w-full max-w-[760px] items-center justify-between rounded-pill nav-glass pl-4 pr-2 text-white">
        <button type="button" onClick={() => go()} className="flex items-center gap-2 rounded-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="AlloCat home">
          <BrandMark tone="white" />
          <span className="font-brand text-[20px] font-bold tracking-[-0.03em]">allocat</span>
        </button>
        <div className="hidden items-center md:flex">
          {NAV_LINKS.map((l) => (
            <button key={l.id} type="button" onClick={() => go(l.id)} className={LINK}>
              {l.label}
            </button>
          ))}
          <Link to={PAGES.blog.path} className={LINK}>
            {PAGES.blog.name}
          </Link>
        </div>
        <div className="flex items-center gap-1">
          <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" onClick={trackClick("cta_login_click")} className={LINK}>
            Log in
          </a>
          <AppStoreButton variant="white" size="sm" className="hidden md:inline-flex" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
