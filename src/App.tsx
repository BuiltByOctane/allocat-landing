import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet } from "react-router-dom";
import type { RouteRecord } from "vite-react-ssg";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { useLenis } from "@/hooks/useLenis";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageViewOnce } from "@/lib/track";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import About from "./pages/About.tsx";
import SmsTracker from "./pages/SmsTracker.tsx";
import VoiceTracker from "./pages/VoiceTracker.tsx";
import StatementTracker from "./pages/StatementTracker.tsx";
import Calculator from "./pages/Calculator.tsx";
import Blog from "./pages/blog/Blog.tsx";
import SmsRule from "./pages/blog/SmsRule.tsx";
import TrackUpi from "./pages/blog/TrackUpi.tsx";
import SalaryDay from "./pages/blog/SalaryDay.tsx";
import BestApps from "./pages/blog/BestApps.tsx";
import { PAGES } from "@/lib/site";

const queryClient = new QueryClient();

// Root layout: all app-wide providers, plus Lenis smooth scroll, wrap whichever route matched.
const Layout = () => {
  useLenis();
  // One anonymous page_view per browser session (see src/lib/track.ts).
  useEffect(trackPageViewOnce, []);

  // Client-side navigation keeps the old scroll offset; start each page at its top
  // unless the link targets an anchor.
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Outlet />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

const routes: RouteRecord[] = [
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Index },
      { path: PAGES.about.path, Component: About },
      { path: PAGES.sms.path, Component: SmsTracker },
      { path: PAGES.voice.path, Component: VoiceTracker },
      { path: PAGES.statement.path, Component: StatementTracker },
      { path: PAGES.calculator.path, Component: Calculator },
      { path: PAGES.blog.path, Component: Blog },
      { path: PAGES.smsRule.path, Component: SmsRule },
      { path: PAGES.trackUpi.path, Component: TrackUpi },
      { path: PAGES.salaryDay.path, Component: SalaryDay },
      { path: PAGES.bestApps.path, Component: BestApps },
      // Rendered to dist/404.html, which Cloudflare serves with a real 404 status (wrangler.jsonc).
      { path: "/404", Component: NotFound },
      // ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE
      { path: "*", Component: NotFound },
    ],
  },
];

export default routes;
