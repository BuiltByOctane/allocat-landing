import { Link } from "react-router-dom";
import ContentPage from "@/components/content/ContentPage";
import { Faqs, Table } from "@/components/content/parts";
import { PAGES, articleLd } from "@/lib/site";

const SalaryDay = () => (
  <ContentPage
    page={PAGES.salaryDay}
    title="Budget from your salary day, not the 1st"
    ld={[articleLd(PAGES.salaryDay)]}
    lead={
      <p>
        Start your budget month on the day your salary arrives. If you're paid on the 25th, your month runs from the 25th to the 24th. One
        salary then covers one budget, and you always know how long the money has to last.
      </p>
    }
    related={[PAGES.calculator, PAGES.trackUpi, PAGES.about, PAGES.sms]}
  >
    <h2>Why the calendar month gets in the way</h2>
    <p>
      Say your salary comes on the 25th. By the 1st, when most budgets reset, you've already paid rent and done the big grocery run. Those
      spends land in the old month, next to a salary that was nearly gone. The new month then looks better than it is.
    </p>
    <p>Move the start to payday and that goes away. The money comes in, you plan it, you spend it, and the next salary starts a clean page.</p>

    <h2>How to set it up</h2>
    <ol>
      <li><strong>Pick your start date.</strong> Use the day the salary usually reaches your account.</li>
      <li><strong>Take out fixed costs first.</strong> Rent, EMIs, insurance, school fees and phone bills.</li>
      <li><strong>Move savings the same day.</strong> What you wait to save at the end is usually gone.</li>
      <li><strong>Divide the rest by week.</strong> A weekly number is easier to stick to than a monthly one.</li>
      <li><strong>Check in once a week.</strong> Five minutes is enough.</li>
    </ol>

    <h2>An example with ₹50,000, paid on the 25th</h2>
    <Table
      caption="Example payday budget for a ₹50,000 in-hand salary"
      head={["Part", "Amount", "When"]}
      rows={[
        ["Rent", "₹14,000", "By the 1st"],
        ["Bills, phone and insurance", "₹3,500", "By the 5th"],
        ["Two-wheeler EMI", "₹2,500", "On the 5th"],
        ["Savings", "₹10,000", "On the 25th, before anything else"],
        ["Groceries and travel", "₹8,000", "About ₹2,000 a week"],
        ["Eating out, shopping and fun", "₹12,000", "About ₹3,000 a week"],
      ]}
    />
    <p>
      That adds up to ₹50,000. Needs are ₹28,000, or 56%, which is normal with city rent. Use the{" "}
      <Link to={PAGES.calculator.path}>calculator</Link> to see your own split.
    </p>

    <h2>What if your salary date moves?</h2>
    <p>
      Paid early because of a weekend or a holiday? Keep the start date you picked and treat the money as arriving on it. If your pay date
      changes for good, change the start date once and accept one short or long month.
    </p>

    <h2>What if you have more than one income?</h2>
    <p>
      Start the month with the biggest, most regular one. Add the others when they arrive. If they vary, plan with the lowest amount you've
      had recently and send anything above it to savings.
    </p>

    <h2>Do it in an app</h2>
    <p>
      Many budget apps let you change the start day somewhere in settings. In AlloCat it's part of setup: you enter your salary and payday,
      and every budget runs from there. Spends are <Link to={PAGES.sms.path}>logged from bank SMS</Link> on Android. Both are free.
    </p>

    <Faqs
      items={[
        { q: "Which date should I use if I'm paid on the last working day?", a: "Use the earliest date it usually arrives, such as the 28th. The money is then always there when the month starts." },
        { q: "Doesn't this make monthly comparisons confusing?", a: "Not if you compare payday to payday. Each period has one salary and one rent, so they are easier to compare than calendar months." },
        { q: "Where do credit card bills fit?", a: "Count a card spend in the period you made it, not when you pay the bill. Otherwise you'll feel rich for a month and broke the next." },
      ]}
    />
  </ContentPage>
);

export default SalaryDay;
