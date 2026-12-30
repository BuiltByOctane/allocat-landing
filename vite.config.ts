import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { writeFileSync } from "fs";
import { componentTagger } from "lovable-tagger";
import { sitemapXml } from "./src/lib/site";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
  ssgOptions: {
    formatting: "minify",
    // Head tags are injected before the charset, which browsers only look for in the first 1024 bytes.
    onPageRendered: (_route: string, html: string) =>
      html.replace(/\s*<meta charset="utf-8">/i, "").replace("<head>", '<head><meta charset="UTF-8">'),
    onFinished: () => writeFileSync(path.resolve(__dirname, "dist/sitemap.xml"), sitemapXml()),
  },
}));
