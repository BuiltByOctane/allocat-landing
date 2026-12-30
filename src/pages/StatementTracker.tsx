import { Link } from "react-router-dom";
import ContentPage from "@/components/content/ContentPage";
import { Faqs, Table } from "@/components/content/parts";
import { PAGES, appLd } from "@/lib/site";

const StatementTracker = () => (
  <ContentPage
    page={PAGES.statement}
    title="Turn your bank statement into a budget"
    ld={[appLd]}
    screen={{ src: "/app/bill-3.webp", alt: "AlloCat showing the lines of a bill sorted into budget items" }}
    lead={<p>Upload a bank statement or snap a bill. AlloCat reads each line, skips the spends you've already logged, and sorts the rest into your budget.</p>}
    related={[PAGES.smsRule, PAGES.trackUpi, PAGES.sms, PAGES.voice]}
  >
    <h2>How to import a statement</h2>
    <ol>
      <li><strong>Download it.</strong> Get last month's statement from your bank's app or net banking, as a PDF or CSV.</li>
      <li><strong>Attach it in AlloCat.</strong> Open Bill log and pick the file. If the PDF is locked, type its password. The password stays on your phone.</li>
      <li><strong>Review the list.</strong> Each spend comes with a suggested budget item. Edit what you like, then allocate them one by one or all together.</li>
    </ol>

    <h2>What it reads</h2>
    <Table
      caption="File types AlloCat can read"
      head={["File", "Good to know"]}
      rows={[
        ["PDF statement", "Up to 30 pages. Password-protected files work."],
        ["CSV statement", "Exported from net banking"],
        ["Photo of a bill", "Splits one bill across several budget items"],
        ["Scanned PDF", "Read as page images"],
      ]}
    />

    <h2>Why it doesn't count things twice</h2>
    <p>
      AlloCat compares each debit with what's already in your budget. If the same amount was logged within a day of it, the line is
      marked as logged. That matters if you also use <Link to={PAGES.sms.path}>SMS tracking</Link>, which will already have most of your
      bigger spends.
    </p>

    <h2>What happens to account numbers</h2>
    <p>
      For PDF and CSV statements with real text, AlloCat hides account, card and phone numbers on your device before the text is sent
      for reading. Only the last four digits remain, and email addresses and UPI IDs are removed. Photos and scans are sent as images, so
      they can't be masked this way. Use the PDF or CSV when you have one.
    </p>

    <h2>What it costs</h2>
    <p>
      Every account can read one bill or statement free. After that it's part of Premium, at ₹199 a month or ₹1,799 a year in India, with
      a lower first price. A bill uses 2 credits and a statement 15, out of 150 a month. <Link to="/#pricing">See pricing</Link>.
    </p>

    <Faqs
      items={[
        { q: "Why upload a statement if I have SMS tracking?", a: <>Because SMS misses things. From 1 January 2027 banks may <Link to={PAGES.smsRule.path}>stop sending SMS for payments up to ₹500</Link>. A statement has every payment, whatever the size.</> },
        { q: "Can I use it on iPhone?", a: "Yes, in the web app at allocat.xyz." },
        { q: "Does AlloCat need my net banking login?", a: "No. You download the statement yourself and choose the file." },
      ]}
    />
  </ContentPage>
);

export default StatementTracker;
