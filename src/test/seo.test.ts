import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "fs";
import path from "path";
import { splitFor } from "@/lib/budgetSplit";
import { PREMIUM } from "@/lib/pricing";
import { PAGES, SITE, appLd, sitemapXml } from "@/lib/site";

const root = path.resolve(__dirname, "../..");
const read = (f: string) => readFileSync(path.join(root, f), "utf8");
const pages = Object.values(PAGES);
const files = (dir: string): string[] =>
  readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(`${dir}/${e.name}`) : [`${dir}/${e.name}`],
  );

describe("pages", () => {
  it("have unique paths, titles and descriptions that fit in a search result", () => {
    for (const key of ["path", "title", "description"] as const) {
      expect(new Set(pages.map((p) => p[key])).size).toBe(pages.length);
    }
    for (const p of pages) {
      expect(p.title.length, p.title).toBeLessThanOrEqual(60);
      expect(p.description.length, p.description).toBeLessThanOrEqual(160);
    }
  });

  it("are all in the sitemap, and the guides and product pages in llms.txt", () => {
    const llms = read("public/llms.txt");
    for (const p of pages) {
      expect(sitemapXml()).toContain(`<loc>${SITE}${p.path}</loc>`);
      if (p.kind !== "home" && p.kind !== "blog") expect(llms).toContain(`(${SITE}${p.path})`);
    }
  });
});

describe("prices", () => {
  it("match the pricing section everywhere they are repeated", () => {
    const md = read("public/pricing.md");
    for (const plan of Object.values(PREMIUM)) {
      expect(md).toContain(plan.regular);
      expect(md).toContain(plan.first);
      expect(read("public/llms.txt")).toContain(plan.regular);
      expect(appLd.offers.map((o) => o.price)).toContain(plan.regular.replace(/\D/g, ""));
      for (const page of ["About", "VoiceTracker", "StatementTracker"]) {
        expect(read(`src/pages/${page}.tsx`)).toContain(plan.regular);
      }
    }
  });
});

describe("copy", () => {
  it("has no em dashes", () => {
    const text = [...files("src/pages"), ...files("src/components/content"), "src/lib/site.ts", "src/lib/faqs.ts", "public/llms.txt", "public/pricing.md"];
    for (const f of text) expect(read(f), f).not.toContain("\u2014");
  });
});

describe("splitFor", () => {
  it("loosens the split as fixed costs grow", () => {
    expect(splitFor(50000, 0)?.needs).toBe(50);
    expect(splitFor(50000, 25000)?.needs).toBe(50);
    expect(splitFor(50000, 28000)).toEqual({ needs: 60, wants: 20, savings: 20 });
    expect(splitFor(50000, 35000)?.needs).toBe(70);
    expect(splitFor(50000, 36000)).toBeNull();
    expect(splitFor(0, 0)?.needs).toBe(50);
  });
});
