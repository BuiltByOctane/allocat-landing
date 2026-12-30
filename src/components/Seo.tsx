import { Head } from "vite-react-ssg";
import { SITE, organizationLd, websiteLd, type PageInfo } from "@/lib/site";

interface SeoProps {
  page: Pick<PageInfo, "path" | "title" | "description"> & Partial<PageInfo>;
  /** Extra JSON-LD nodes, joined to the organization and website in one graph. */
  ld?: object[];
  noindex?: boolean;
}

/**
 * Per-page title, description, canonical, robots, social tags and structured data. Prerendered into
 * each route's HTML by vite-react-ssg, so crawlers see the right head without JS.
 * index.html deliberately carries none of these, to avoid duplicates.
 */
const Seo = ({ page, ld = [], noindex }: SeoProps) => {
  const url = `${SITE}${page.path}`;
  const article = page.kind === "article";
  return (
    <Head>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="robots" content={noindex ? "noindex" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"} />
      {!noindex && <link rel="canonical" href={url} />}
      <meta property="og:type" content={article ? "article" : "website"} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      {article && <meta property="article:published_time" content={page.published} />}
      {article && <meta property="article:modified_time" content={page.updated} />}
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      {!noindex && (
        <script type="application/ld+json">
          {JSON.stringify({ "@context": "https://schema.org", "@graph": [organizationLd, websiteLd, ...ld] })}
        </script>
      )}
    </Head>
  );
};

export default Seo;
