import { Link } from "react-router-dom";
import ContentPage from "@/components/content/ContentPage";
import { Ext, Faqs, Table } from "@/components/content/parts";
import { PAGES, SITE, articleLd } from "@/lib/site";

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

/** From each app's Google Play page (India) on 30 December 2026. Recheck every row before changing the page's date. */
const APPS = [
  { name: "axio", id: "com.daamitt.walnut.app", sms: "Yes", ads: "Not listed", rating: "4.4", installs: "1 crore+", suits: "SMS tracking from a long-running app, if you don't mind loan and credit offers" },
  { name: "FinArt", id: "com.finart", sms: "Yes, plus email and notifications", ads: "Not listed", rating: "4.4", installs: "10 lakh+", suits: "Families, and payments that arrive by email" },
  { name: "Money Manager", id: "com.realbyteapps.moneymanagerfree", sms: "Not mentioned", ads: "Yes", rating: "4.7", installs: "1 crore+", suits: "Careful manual bookkeeping with accounts" },
  { name: "Monefy", id: "com.monefy.app.lite", sms: "Not mentioned", ads: "Not listed", rating: "4.0", installs: "1 crore+", suits: "Fast manual entry, synced through your own Google Drive or Dropbox" },
  { name: "Vrid", id: "in.vrid", sms: "Yes", ads: "Not listed", rating: "4.4", installs: "10,000+", suits: "Spends and mutual funds in one place" },
  { name: "Koshly", id: "com.koshly", sms: "Yes, plus email and past SMS", ads: "Says no ads", rating: "4.6", installs: "100+", suits: "Keeping everything on your phone, with no account" },
  { name: "AlloCat", id: "com.octane.allocat", sms: "Yes, new SMS only", ads: "No ads", rating: "None yet", installs: "100+", suits: "Planning a budget from payday, and logging by voice or statement" },
];

const BestApps = () => (
  <ContentPage
    page={PAGES.bestApps}
    title="Expense tracker apps in India: 7 compared"
    ld={[
      articleLd(PAGES.bestApps),
      {
        "@type": "ItemList",
        "@id": `${SITE}${PAGES.bestApps.path}#apps`,
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: APPS.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: play(a.id) })),
      },
    ]}
    lead={
      <>
        <p>
          For automatic tracking from bank SMS, look at axio, FinArt, Vrid, Koshly or AlloCat. For careful manual entry, Money Manager is
          the best rated here. Pick by how you'll log spends, because that decides if you're still using it in March.
        </p>
        <p className="mt-4 text-[17px] leading-[1.5] md:text-[18px]">
          We make AlloCat, so read our take on it with that in mind. The list is not a ranking.
        </p>
      </>
    }
    related={[PAGES.trackUpi, PAGES.smsRule, PAGES.about, PAGES.sms]}
  >
    <h2>The seven apps at a glance</h2>
    <Table
      caption="Seven expense tracker apps compared"
      head={["App", "Reads bank SMS", "Ads", "Play rating", "Installs"]}
      rows={APPS.map((a) => [<Ext key={a.id} href={play(a.id)}>{a.name}</Ext>, a.sms, a.ads, a.rating, a.installs])}
    />
    <p>
      Everything in this table comes from each app's Google Play page in India on 30 December 2026. "Not listed" means Play doesn't show the
      "Contains ads" label. We compared listings, and did not test every app for a month.
    </p>

    <h2>Who each app suits</h2>
    <Table caption="Who each expense tracker app suits" head={["App", "Best for"]} rows={APPS.map((a) => [a.name, a.suits])} />

    <h2>axio</h2>
    <p>
      Formerly Walnut, and one of the most installed SMS trackers in India. It covers spends, bills and budgets. The same app also offers
      personal loans, pay later and fixed deposits, which you may or may not want next to your budget.
    </p>
    <h2>FinArt</h2>
    <p>
      Reads transaction SMS, emails and app notifications. That's useful now that small payments may only come by email. It also lists
      family sync, bill reminders and a custom month start.
    </p>
    <h2>Money Manager (Realbyte)</h2>
    <p>
      Double-entry bookkeeping for people who like order. You type things in yourself. The free version shows ads.
    </p>
    <h2>Monefy</h2>
    <p>Open it, enter an amount, pick a category. It syncs through your own Google Drive or Dropbox.</p>
    <h2>Vrid</h2>
    <p>
      Tracks spends from SMS and brings in mutual funds and stocks from your CAS statement. A good choice if you care about investments as
      much as spending.
    </p>
    <h2>Koshly</h2>
    <p>
      A newer app that keeps data on your phone, with no sign-up. It can also bring in past bank SMS, so you start with some history.
    </p>
    <h2>AlloCat</h2>
    <p>
      Ours. It starts with a plan: your salary goes into Needs, Wants, Savings and Other from payday, and spends come out of it. SMS
      tracking is free on Android. <Link to={PAGES.voice.path}>Voice logging</Link> in ten languages and{" "}
      <Link to={PAGES.statement.path}>statement reading</Link> are part of Premium, with free tries.
    </p>
    <p>
      It's also new, so it has few installs and no public rating yet. It doesn't import past SMS, track mutual funds in detail or split
      bills with friends.
    </p>

    <h2>What to check before you install any of them</h2>
    <ul>
      <li><strong>SMS access.</strong> Does it read the whole inbox, or only new messages? Is the text uploaded?</li>
      <li><strong>Small payments.</strong> Banks can <Link to={PAGES.smsRule.path}>stop SMS for payments up to ₹500</Link> from January 2027. How will the app catch those?</li>
      <li><strong>How it earns.</strong> Ads, a subscription, or selling you loans. All are legal. They lead to different apps.</li>
      <li><strong>Leaving.</strong> Can you delete your account and data?</li>
    </ul>

    <Faqs
      items={[
        { q: "Which expense tracker works on iPhone in India?", a: "iPhone apps can't read bank SMS, so look for good manual entry, voice or statement import. AlloCat runs on iPhone as a web app and does voice and statements." },
        { q: "Is there a completely free expense tracker?", a: "Most have a free version and charge for extras. AlloCat's budgets, SMS logging, goals, debts and net worth are free without ads. Its AI features are paid after the free tries." },
      ]}
    />
  </ContentPage>
);

export default BestApps;
