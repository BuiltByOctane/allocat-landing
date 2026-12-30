import { Link } from "react-router-dom";
import ContentPage from "@/components/content/ContentPage";
import { Faqs, Table } from "@/components/content/parts";
import { PAGES, articleLd } from "@/lib/site";

const TrackUpi = () => (
  <ContentPage
    page={PAGES.trackUpi}
    title="How to track UPI expenses: 5 ways compared"
    ld={[articleLd(PAGES.trackUpi)]}
    lead={
      <p>
        The easiest way to track UPI expenses is an Android app that reads your bank's SMS, plus a monthly check against your bank
        statement. SMS covers bigger payments as they happen. The statement catches small ones, which banks may stop texting about from
        January 2027.
      </p>
    }
    related={[PAGES.smsRule, PAGES.sms, PAGES.bestApps, PAGES.salaryDay]}
  >
    <h2>The five ways, side by side</h2>
    <Table
      caption="Five ways to track UPI expenses compared"
      head={["Method", "Work for you", "What it misses"]}
      rows={[
        ["UPI app history", "None", "Payments from other UPI apps, cards and cash"],
        ["SMS expense tracker", "Almost none", "Cash, and small payments your bank doesn't text about"],
        ["Bank statement", "Once a month", "Cash. You also find out late"],
        ["Voice or manual log", "A little, daily", "Whatever you forget"],
        ["Spreadsheet", "A lot", "Whatever you don't type in"],
      ]}
    />

    <h2>1. Your UPI app's history</h2>
    <p>
      Open Google Pay, PhonePe or Paytm and look at your transactions. It's free and already there. The catch is that you probably use more
      than one app, plus a card. Each app shows its own list, and none of them knows your budget.
    </p>

    <h2>2. An app that reads bank SMS</h2>
    <p>
      Your bank sends the SMS, not your UPI app, so one tracker covers every app you pay with. This only works on Android, because iPhones
      don't let apps read SMS. Before you give permission, check if the app reads your whole inbox and if it uploads the text.{" "}
      <Link to={PAGES.sms.path}>Here is how AlloCat handles it</Link>.
    </p>
    <p>
      The weak spot is new. Banks no longer have to text you about payments up to ₹500.{" "}
      <Link to={PAGES.smsRule.path}>See the dates for each bank</Link>.
    </p>

    <h2>3. Your bank statement</h2>
    <p>
      The statement is the full record: every UPI, card and ATM entry on that account. Download it as a PDF or CSV once a month. You can go
      through it by hand, or use an app that <Link to={PAGES.statement.path}>reads the statement and sorts the spends</Link>.
    </p>

    <h2>4. Saying or typing each spend</h2>
    <p>
      This is the only method that catches cash. Typing gets old in about a week for most of us.{" "}
      <Link to={PAGES.voice.path}>Speaking the day's spends in one go</Link> is easier to keep up.
    </p>

    <h2>5. A spreadsheet</h2>
    <p>
      Free, flexible and completely yours. Good if you enjoy it. If you've already given up on one, a better template won't fix that.
    </p>

    <h2>Which one should you pick?</h2>
    <ul>
      <li><strong>Android, mostly UPI and cards:</strong> SMS tracker, plus the statement once a month.</li>
      <li><strong>iPhone:</strong> bank statement, plus voice or manual entry for cash.</li>
      <li><strong>Mostly cash:</strong> voice or manual entry.</li>
      <li><strong>You only want a rough idea:</strong> your UPI app's history is enough.</li>
    </ul>

    <h2>Tracking alone won't save money</h2>
    <p>
      A list of spends tells you what happened. To change it, give each kind of spend a limit before the month starts. The{" "}
      <Link to={PAGES.calculator.path}>50/30/20 calculator</Link> gives you a first split in a few seconds.
    </p>

    <Faqs
      items={[
        { q: "Can an app track UPI payments without SMS access?", a: "Yes, from a bank statement you upload, or from spends you type or say. Some apps also read alert emails or app notifications." },
        { q: "Is it safe to share a bank statement with an app?", a: "Prefer apps that hide account numbers before uploading, and never share your net banking password. AlloCat masks numbers in PDF and CSV files on your device, but can't mask photos." },
        { q: "Can I track Google Pay and PhonePe together?", a: "Yes, if both use a bank account that sends you SMS. The SMS comes from the bank, so a tracker sees both." },
      ]}
    />
  </ContentPage>
);

export default TrackUpi;
