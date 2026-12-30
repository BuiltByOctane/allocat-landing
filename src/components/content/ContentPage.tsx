import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { DownloadCTA } from "@/components/DownloadCTA";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import StickyDownload from "@/components/StickyDownload";
import { PAGES, breadcrumbLd, type PageInfo } from "@/lib/site";

const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

interface Props {
  page: PageInfo;
  /** The <h1>. */
  title: string;
  /** The answer in two or three sentences, before anything else. */
  lead: ReactNode;
  /** A real app screen from public/app, shown beside the lead. */
  screen?: { src: string; alt: string };
  ld?: object[];
  related?: PageInfo[];
  children: ReactNode;
}

/** Shell for every page except the home page: headline on the sky, then one white sheet to read. */
const ContentPage = ({ page, title, lead, screen, ld = [], related = [], children }: Props) => (
  <>
    <Seo page={page} ld={[...ld, breadcrumbLd(page)]} />
    <div className="fixed inset-x-0 top-0 -z-10 h-[100lvh] bg-[linear-gradient(180deg,#0455cd_0%,#0c6bdc_45%,#1f86ec_100%)]" aria-hidden />
    <Navbar />
    <main className="pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="container max-w-[900px]">
        <header className="text-white">
          <nav aria-label="Breadcrumb" className="mb-5 text-[15px] font-medium">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:underline">Home</Link>
              </li>
              {page.kind === "article" && (
                <li className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  <Link to={PAGES.blog.path} className="hover:underline">{PAGES.blog.name}</Link>
                </li>
              )}
              <li className="flex items-center gap-2" aria-current="page">
                <span aria-hidden>/</span>
                {page.name}
              </li>
            </ol>
          </nav>
          <h1 className="t-display text-balance">{title}</h1>
          {page.kind === "article" && (
            <p className="mt-5 text-[15px] font-medium">
              By the <Link to={PAGES.about.path} className="underline underline-offset-2">AlloCat team</Link> ·{" "}
              {page.updated === page.published ? "Published" : "Updated"} <time dateTime={page.updated}>{longDate(page.updated)}</time>
            </p>
          )}
        </header>

        <article className="mt-9 rounded-[30px] bg-white px-5 py-8 text-black shadow-[0_30px_70px_-30px_rgba(0,30,90,0.6)] md:mt-12 md:rounded-[36px] md:px-14 md:py-14">
          <div className={screen ? "grid items-center gap-8 md:grid-cols-[1fr_240px] md:gap-12" : undefined}>
            <div>
              <div className="text-[20px] font-medium leading-[1.45] tracking-[-0.02em] md:text-[23px]">{lead}</div>
              {screen && (
                <div className="mt-7 flex flex-wrap gap-3" data-cta>
                  <DownloadCTA />
                </div>
              )}
            </div>
            {screen && (
              <img
                src={screen.src}
                alt={screen.alt}
                width={800}
                height={1676}
                className="mx-auto h-auto w-[210px] rounded-[30px] ring-[7px] ring-black md:w-[240px]"
              />
            )}
          </div>
          <div className="prose-page mt-10">{children}</div>
        </article>

        {related.length > 0 && (
          <section className="mt-14 text-white" aria-labelledby="related">
            <h2 id="related" className="mb-5 text-[26px] font-medium tracking-[-0.035em]">{page.kind === "blog" ? "All guides" : "Read next"}</h2>
            <PageCards pages={related} />
          </section>
        )}
      </div>
    </main>
    <Footer />
    <StickyDownload />
  </>
);

export const PageCards = ({ pages }: { pages: PageInfo[] }) => (
  <ul className="grid gap-4 md:grid-cols-2">
    {pages.map((p) => (
      <li key={p.path}>
        <Link to={p.path} className="pressable flex h-full flex-col rounded-[26px] bg-white p-6 text-black">
          <span className="text-[22px] font-medium leading-[1.12] tracking-[-0.03em]">{p.name}</span>
          <span className="mt-2.5 text-[16px] leading-[1.45] opacity-75">{p.description}</span>
        </Link>
      </li>
    ))}
  </ul>
);

export default ContentPage;
