import Seo from "@/components/Seo";
import { Capsule } from "@/components/kit/Capsule";
import IconTile from "@/components/kit/IconTile";

const NotFound = () => (
  <div className="ink flex min-h-screen items-center justify-center px-6">
    <Seo noindex page={{ path: "/404", title: "Page not found | AlloCat", description: "This page doesn't exist." }} />
    <div className="surface w-full max-w-sm rounded-sheet p-8 text-center">
      <IconTile icon="routing-2-bold" tone="blue" size="lg" className="mb-5" />
      <h1 className="t-title mb-2 text-foreground">This page wandered off.</h1>
      <p className="t-subhead mb-7 text-muted-foreground">The link may be old. Try the home page, or one of our guides.</p>
      <Capsule asChild variant="primary" size="md" className="w-full">
        <a href="/">Back to AlloCat</a>
      </Capsule>
      <a href="/blog" className="t-subhead mt-5 inline-block text-link hover:underline">
        Read our guides
      </a>
    </div>
  </div>
);

export default NotFound;
