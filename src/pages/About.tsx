import { Link } from "react-router-dom";
import ContentPage from "@/components/content/ContentPage";
import { Ext, Faqs, Table } from "@/components/content/parts";
import { PLAY_STORE_URL, PRIVACY_URL } from "@/lib/links";
import { PAGES, appLd } from "@/lib/site";

/** Plain facts in one place, for people checking us out and for AI tools describing us. */
const About = () => (
  <ContentPage
    page={PAGES.about}
    title="What is AlloCat?"
    ld={[appLd]}
    lead={
      <p>
        AlloCat is a budget and expense tracker app for Android and the web, made in India by Octane Innovations. It logs UPI and
        card spends from bank SMS, and its AI logs what you say, snap or upload. Budgeting is free. The AI is part of Premium.
      </p>
    }
    related={[PAGES.sms, PAGES.voice, PAGES.statement, PAGES.bestApps]}
  >
    <h2>AlloCat at a glance</h2>
    <Table
      caption="AlloCat facts"
      head={["", "Details"]}
      rows={[
        ["What it is", "Personal budget planner and expense tracker"],
        ["Works on", "Android app, and any browser at allocat.xyz. On iPhone it runs as a web app you add to your Home Screen."],
        ["Free", "Budgets, SMS logging on Android, goals, debts, lent money and net worth. No ads and no trial clock."],
        ["Premium", "₹199 a month or ₹1,799 a year in India, with a lower price for new subscribers. Adds AlloCat AI with 150 credits a month."],
        ["Free AI tries", "5 chat messages, 1 voice log and 1 bill on every account"],
        ["Voice languages", "English, Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati and Punjabi"],
        ["Files it reads", "Bill photos, and bank statements as PDF, CSV or photo"],
        ["Bank login", "Never asked for"],
        ["Made by", <Ext key="o" href="https://octane.team/">Octane Innovations</Ext>],
      ]}
    />

    <h2>Who is AlloCat for?</h2>
    <p>
      People in India who pay by UPI all day and lose track by the 15th. It suits you if you earn a monthly salary, want spends to
      log themselves, and like planning a budget rather than only looking at charts afterwards.
    </p>
    <p>
      It's a poor fit if you want to track stocks and mutual funds in detail, split bills with flatmates, or use a native iPhone app
      today.
    </p>

    <h2>How it works</h2>
    <ol>
      <li><strong>Plan.</strong> Enter your salary and split it across Needs, Wants, Savings and Other. The month starts on your payday.</li>
      <li><strong>Log.</strong> New bank SMS turn into spends on Android. Say cash spends out loud, or snap the bill.</li>
      <li><strong>Check.</strong> Ask "can I afford this?" and get an answer from your own budget. AlloCat warns you before an item runs out.</li>
    </ol>

    <h2>What happens to your data</h2>
    <ul>
      <li>On Android, bank SMS are read on your phone. The message text is never uploaded.</li>
      <li>AlloCat only sees new messages. It can't read your existing inbox.</li>
      <li>The amount, currency, merchant, type and date sync to your account, so your budget matches on every device.</li>
      <li>Your data is not sold or shared with advertisers.</li>
      <li>If you use the AI, what you say or upload is sent for reading. The <Ext href={PRIVACY_URL}>privacy policy</Ext> explains each case.</li>
    </ul>

    <h2>What AlloCat doesn't do</h2>
    <p>
      It doesn't hold your money, make payments, sell loans or give investment advice. It never asks for a bank password or UPI PIN.
    </p>

    <Faqs
      items={[
        { q: "Is AlloCat free?", a: "Yes. Budgets, SMS logging on Android, goals, debts and net worth are free, with no ads. Only AlloCat AI needs Premium, and every account can try it first." },
        { q: "Is AlloCat the same as Allocate or Alloc?", a: "No. Those are other apps with similar names. AlloCat is spelled with a cat at the end, and its Android app is \"AlloCat: Budget & Expenses\" by Octane Innovations." },
        { q: "Is there an iPhone app?", a: "Not in the App Store yet. AlloCat works in Safari and can be added to the Home Screen. There is a waitlist for the iPhone app on the home page." },
        { q: "Where can I get it?", a: <>On <Ext href={PLAY_STORE_URL}>Google Play</Ext>, or in a browser at <Ext href="https://allocat.xyz">allocat.xyz</Ext>. See <Link to="/#pricing">pricing</Link> for Premium.</> },
      ]}
    />
  </ContentPage>
);

export default About;
