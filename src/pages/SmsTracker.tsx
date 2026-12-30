import { Link } from "react-router-dom";
import ContentPage from "@/components/content/ContentPage";
import { Faqs, Table } from "@/components/content/parts";
import { PAGES, appLd } from "@/lib/site";

const SmsTracker = () => (
  <ContentPage
    page={PAGES.sms}
    title="An expense tracker that reads your bank SMS"
    ld={[appLd]}
    screen={{ src: "/app/sms.webp", alt: "AlloCat's Transactions screen with Zepto ₹486, Swiggy ₹320 and Namma Metro ₹90 logged from SMS, each with a suggested budget item" }}
    lead={<p>Pay by UPI or card, and AlloCat logs it from the bank's SMS. It works on Android, it's free, and the message text never leaves your phone.</p>}
    related={[PAGES.smsRule, PAGES.trackUpi, PAGES.statement, PAGES.voice]}
  >
    <h2>How SMS tracking works</h2>
    <ol>
      <li><strong>Your bank texts you.</strong> It doesn't matter if you paid with Google Pay, PhonePe, Paytm or a card. The SMS comes from the bank.</li>
      <li><strong>AlloCat reads it on your phone.</strong> It finds the amount, the merchant and the date. OTPs, personal messages and offers are thrown away.</li>
      <li><strong>The spend goes to your budget.</strong> A new merchant shows up with a suggestion, and one tap files it. After that, AlloCat remembers the merchant.</li>
    </ol>

    <h2>What leaves your phone, and what doesn't</h2>
    <Table
      caption="What AlloCat keeps on the phone and what it syncs"
      head={["Data", "Where it goes"]}
      rows={[
        ["SMS text and sender", "Stays on your phone"],
        ["Amount, currency, merchant, type, date", "Syncs to your AlloCat account"],
        ["Older messages in your inbox", "Never read. AlloCat doesn't ask for that permission."],
        ["Bank password or UPI PIN", "Never asked for"],
      ]}
    />

    <h2>What SMS tracking misses</h2>
    <p>
      Cash, for a start. And from 1 January 2027, banks no longer have to text you about payments of ₹500 or less, so many small UPI
      spends won't reach any SMS tracker. <Link to={PAGES.smsRule.path}>See which banks are changing and when</Link>.
    </p>
    <p>You can fill the gap three ways in AlloCat:</p>
    <ul>
      <li>Add the spend by hand in a few taps. This is free.</li>
      <li><Link to={PAGES.voice.path}>Say it</Link>: "auto 60, chai 20".</li>
      <li><Link to={PAGES.statement.path}>Upload your bank statement</Link> at the end of the month. AlloCat skips what it has already logged.</li>
    </ul>

    <Faqs
      items={[
        { q: "Does SMS tracking work on iPhone?", a: "Not by itself. Apple doesn't let apps read SMS. On iPhone you can add spends by hand, by voice, or from a bill or statement." },
        { q: "Is it safe to give an expense app SMS permission?", a: "Check two things: whether the app reads your whole inbox or only new messages, and whether the text is uploaded. AlloCat only receives new messages, and the text stays on your phone." },
        { q: "Do I need to link my bank account?", a: "No. AlloCat works from the SMS your bank already sends, so there is no bank login." },
        { q: "Can I turn it off?", a: "Yes. Remove the SMS permission in Android settings and the rest of the app keeps working." },
      ]}
    />
  </ContentPage>
);

export default SmsTracker;
