import { Link } from "react-router-dom";
import ContentPage from "@/components/content/ContentPage";
import { Ext, Faqs, Sources, Table } from "@/components/content/parts";
import { PAGES, articleLd } from "@/lib/site";

const RBI = "https://www.rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=13543";
const OUTLOOK = "https://www.outlookmoney.com/banking/bank-sms-alerts-to-change-from-january-2027-what-customers-need-to-know";
const GIZBOT = "https://www.gizbot.com/news/hdfc-icici-canara-bank-stop-sms-alerts-upi-payments-rs-500-january-2027-130341.html";
const BT = "https://www.businesstoday.in/india/story/making-small-upi-payments-your-bank-may-stop-sms-alerts-from-january-heres-why-574883-2026-12-22";

const SmsRule = () => (
  <ContentPage
    page={PAGES.smsRule}
    title="Bank SMS alerts under ₹500 are going away. Here's what to do"
    ld={[articleLd(PAGES.smsRule)]}
    lead={
      <p>
        From 1 January 2027, banks in India don't have to send an SMS for electronic payments of ₹500 or less. SMS stays compulsory above
        ₹500. HDFC Bank and Canara Bank change on 1 January, and ICICI Bank on 7 January. Email alerts continue for every amount if the
        bank has your email address.
      </p>
    }
    related={[PAGES.trackUpi, PAGES.statement, PAGES.sms, PAGES.bestApps]}
  >
    <h2>What the RBI rule says</h2>
    <p>
      The change is in the <Ext href={RBI}>RBI's directions of 24 June 2026</Ext> to commercial banks. They apply to electronic banking
      transactions made on or after 1 January 2027, not only UPI.
    </p>
    <Table
      caption="RBI rules for transaction alerts from 1 January 2027"
      head={["Transaction", "SMS", "Email"]}
      rows={[
        ["More than ₹500", "Compulsory", "Compulsory if the bank has your address"],
        ["₹500 or less", "The bank decides. If it sends one, it can't charge you.", "Compulsory if the bank has your address"],
      ]}
    />
    <p>So the RBI hasn't banned small SMS alerts. Each bank can choose to keep them.</p>

    <h2>Which banks are changing, and when</h2>
    <Table
      caption="Bank dates and limits for SMS alerts, as reported in December 2026"
      head={["Bank", "From", "What changes"]}
      rows={[
        ["HDFC Bank", "1 January 2027", "No SMS for UPI payments up to ₹500"],
        ["Canara Bank", "1 January 2027", "SMS only for debits above ₹200 and credits above ₹500"],
        ["Airtel Payments Bank", "1 January 2027", "SMS only above ₹500. App notifications for smaller payments"],
        ["ICICI Bank", "7 January 2027", "No SMS for any electronic transaction up to ₹500"],
        ["Axis Bank", "15 January 2027", "New policy reported. We haven't seen its limit confirmed"],
      ]}
    />
    <p>
      Dates are from <Ext href={OUTLOOK}>Outlook Money</Ext>, <Ext href={GIZBOT}>Gizbot</Ext> and <Ext href={BT}>Business Today</Ext>, as
      of 30 December 2026. Business Today says SBI, Kotak Mahindra and IndusInd are also revising their policies. Check your own bank's
      notice, because limits can change.
    </p>

    <h2>What this means for you</h2>
    <p>
      Chai, autos, parking and quick groceries are mostly under ₹500. Ten payments of ₹150 make ₹1,500, and you may not get a single text
      about them. Two things get harder: spotting a payment you didn't make, and knowing where the money went.
    </p>

    <h2>Do these four things now</h2>
    <ol>
      <li><strong>Check your email address with the bank.</strong> Email alerts cover every amount, but only if the address is right.</li>
      <li><strong>Turn on notifications</strong> in your bank's app and your UPI app.</li>
      <li><strong>Look at your UPI history once a week.</strong> Report anything you don't recognise to your bank straight away.</li>
      <li><strong>Change how you track small spends.</strong> The next section covers this.</li>
    </ol>

    <h2>How to track spends under ₹500 without SMS</h2>
    <p>Any app that relies on bank SMS alone will miss these payments. That includes AlloCat's own SMS tracking. These still work:</p>
    <Table
      caption="Ways to track small payments without bank SMS"
      head={["Method", "Effort", "Catches everything?"]}
      rows={[
        ["Type each spend into an app", "A few taps every time", "Only if you never forget"],
        [<Link key="v" to={PAGES.voice.path}>Say the day's spends</Link>, "One sentence a day", "Most of it, cash too"],
        [<Link key="s" to={PAGES.statement.path}>Upload your bank statement</Link>, "Once a month", "Every bank payment, but not cash"],
        ["Read email alerts", "None, once set up", "Every payment, if your address is registered and the app reads email"],
      ]}
    />
    <p>
      In AlloCat, SMS tracking still logs payments your bank texts you about, on Android and for free. Voice and statement reading are
      part of Premium, and you can try each one free. When you upload a statement, AlloCat skips the spends it already has.
    </p>

    <Faqs
      items={[
        { q: "Will I still get an SMS for payments above ₹500?", a: "Yes. Banks covered by the RBI's directions must send one for every electronic transaction above ₹500." },
        { q: "Is a payment of exactly ₹500 covered?", a: "It counts as a small payment. The RBI text makes SMS compulsory for amounts of more than ₹500." },
        { q: "Can I ask my bank to keep sending SMS for small payments?", a: "The RBI leaves the choice to the bank, and we didn't find a right for customers to demand it. Some banks may offer a setting, so look in your bank's app." },
        { q: "Will banks charge for these SMS?", a: "No. If a bank chooses to send SMS for payments up to ₹500, the RBI says it must be free." },
      ]}
    />

    <Sources
      items={[
        { label: "RBI: Responsible Business Conduct, Third Amendment Directions, 24 June 2026", href: RBI },
        { label: "Outlook Money, 21 December 2026", href: OUTLOOK },
        { label: "Gizbot, 14 December 2026", href: GIZBOT },
        { label: "Business Today, 22 December 2026", href: BT },
      ]}
    />
  </ContentPage>
);

export default SmsRule;
