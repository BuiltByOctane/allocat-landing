# AlloCat SEO and AI search plan

Written 2026-12-30. Site: grow.allocat.xyz. Goal: more Play Store installs from people who have never heard of AlloCat.

## Where we stand

| Check | Result on 2026-12-30 |
|---|---|
| Google, last 3 months | 9 clicks, 184 impressions |
| Queries | Brand name and misspellings only ("allocat", "alloc", "allo cat") |
| Indexed pages | 2 across allocat.xyz |
| Sitemap in Search Console | "Couldn't fetch" since 30 July 2026 |
| Missing pages | Return 200 instead of 404 (soft 404) |
| FAQ answers | Not in the page's HTML, so crawlers and AI tools can't read them |
| Pages that can rank | 1 (the home page) |
| Search for "AlloCat budget app" | Returns other apps (Alloc, Allocate, BudgetCat) |

One page can only answer one kind of search. Nobody finds AlloCat today unless they already know its name.

## Who we want to reach

| Search intent | Page | Why we can win |
|---|---|---|
| ai budget app, upi expense tracker | `/` | The product itself |
| what is allocat, is allocat safe | `/about` | Only we can answer it. Gives AI tools one page of plain facts |
| sms expense tracker | `/sms-expense-tracker` | Read on the phone, never the old inbox |
| voice expense tracker (Hindi, Tamil, Malayalam) | `/voice-expense-tracker` | Ten spoken languages |
| bank statement expense tracker | `/bank-statement-expense-tracker` | Few rivals offer it, and demand should rise in January |
| 50 30 20 calculator in rupees | `/50-30-20-calculator` | A working tool, not an article |
| bank sms alerts 500 rule 2027 | `/blog/bank-sms-alerts-500-rule` | News from 1 January 2027, with a direct product answer |
| how to track upi expenses | `/blog/track-upi-expenses` | Compares every method, including free ones |
| budget from salary day | `/blog/budget-from-salary-day` | AlloCat cycles start on payday |
| best expense tracker app india | `/blog/best-expense-tracker-apps-india` | Checked store facts, and says who each app suits |

Each page answers one search. No two target the same one.

## Work

1. **Technical.** Real 404s, noindex on the 404 page, FAQ answers in the HTML, all pages in the sitemap, crawlable links in the nav and footer.
2. **Identity.** One set of linked structured data: AlloCat the organization, the site and the app, tied to Google Play, Instagram and X. This separates us from the similar names.
3. **Content.** The ten pages above, with sources and visible dates.
4. **AI search.** `/llms.txt` and `/pricing.md`, answer-first paragraphs, comparison tables, every AI crawler allowed. Google says it needs none of these files. They are for other AI tools and cost nothing to keep.
5. **Speed.** Fonts no longer hold up the first paint, and phones get smaller cloud images. On the same test machine the home page went from 62 to 82 in Lighthouse mobile, and its largest paint from 7.7 s to 4.1 s. Guides score 100.
6. **Consoles.** Google Search Console: sitemap and indexing requests. Bing Webmaster Tools: Bing's index feeds ChatGPT and Copilot. IndexNow: tells Bing about new pages at once.

## Rules

- Facts come from the product, Google Play or the RBI. No invented reviews, ratings or user numbers.
- iPhone visitors are never promised SMS logging.
- Prices live in `src/lib/pricing.ts`. Update `public/pricing.md` and `public/llms.txt` with it.
- Change a page's date only when its content really changed.
- No em dashes.

## Telling Bing about a new or changed page

After a deploy, run this with the page's address. The key file is `public/e83d9deb1ed5b28dac398778222fa54f.txt`.

```bash
curl "https://api.indexnow.org/indexnow?url=https://grow.allocat.xyz/blog/bank-sms-alerts-500-rule&key=e83d9deb1ed5b28dac398778222fa54f"
```

## After launch

| When | What |
|---|---|
| Week 1 | Check that all pages are indexed in Search Console |
| Weeks 2 to 4 | Add new banks to the ₹500 SMS article as they announce dates |
| Monthly | Search Console: improve any page sitting at positions 8 to 20 |
| Monthly | Ask ChatGPT, Gemini, Perplexity and Claude the prompts below and note who gets named |

Prompts: "best expense tracker app in India that reads SMS", "app to log expenses by voice in Hindi", "how do I track UPI spends under 500 rupees now that banks stopped SMS", "app that reads my bank statement and makes a budget", "what is AlloCat".

## What the website can't do alone

AI tools recommend apps that other sites also mention, and AlloCat has about 100 installs and no public rating yet. These matter as much as the pages:

1. **Play Store reviews.** Ask active users inside the app, after a good moment.
2. **Play listing.** The text predates voice, bill and statement logging, and mentions a 40-day trial that should be checked against current pricing.
3. **Listings.** Product Hunt, AlternativeTo, SaaSHub, Indie Hackers.
4. **Reddit and Quora.** Honest answers about the ₹500 SMS change, saying you make the app.
5. **YouTube.** Short how-to videos with full descriptions. Google's AI answers often cite them.

## What to expect

Brand searches should improve within weeks. Non-brand rankings on a new site usually take 3 to 6 months. The ₹500 SMS article is the one page with a chance of early traffic, because the news is fresh.
