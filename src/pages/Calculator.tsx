import { useState } from "react";
import { Link } from "react-router-dom";
import ContentPage from "@/components/content/ContentPage";
import { Faqs, Table } from "@/components/content/parts";
import { splitFor } from "@/lib/budgetSplit";
import { inr } from "@/lib/format";
import { PAGES, SITE } from "@/lib/site";

const PARTS = [
  { key: "needs", label: "Needs", hint: "Rent, EMIs, groceries, bills, travel to work", color: "#0a66e0" },
  { key: "wants", label: "Wants", hint: "Eating out, shopping, subscriptions, trips", color: "#ff9500" },
  { key: "savings", label: "Savings", hint: "Emergency fund, SIPs, paying loans off early", color: "#248a3d" },
] as const;

const SALARIES = [20000, 30000, 40000, 50000, 75000, 100000, 150000];
const digits = (s: string) => Number(s.replace(/\D/g, "").slice(0, 9));

const Money = ({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (n: number) => void }) => (
  <label htmlFor={id} className="block">
    <span className="mb-2 block text-[16px] font-medium">{label}</span>
    <span className="flex items-center rounded-control bg-[#f2f2f7] px-4 focus-within:ring-2 focus-within:ring-[#0a66e0]">
      <span className="text-[20px]" aria-hidden>₹</span>
      <input
        id={id}
        inputMode="numeric"
        autoComplete="off"
        value={value ? value.toLocaleString("en-IN") : ""}
        placeholder="0"
        onChange={(e) => onChange(digits(e.target.value))}
        className="h-14 w-full min-w-0 bg-transparent pl-2 text-[22px] font-semibold tabular-nums outline-none"
      />
    </span>
  </label>
);

const Calculator = () => {
  const [salary, setSalary] = useState(50000);
  const [fixed, setFixed] = useState(0);
  const split = splitFor(salary, fixed);
  const share = salary ? Math.round((fixed / salary) * 100) : 0;

  return (
    <ContentPage
      page={PAGES.calculator}
      title="50/30/20 calculator, in rupees"
      ld={[
        {
          "@type": "WebApplication",
          name: "50/30/20 rule calculator in rupees",
          url: `${SITE}${PAGES.calculator.path}`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        },
      ]}
      lead={<p>The 50/30/20 rule splits your in-hand salary into 50% needs, 30% wants and 20% savings. On ₹50,000 a month, that's ₹25,000, ₹15,000 and ₹10,000.</p>}
      related={[PAGES.salaryDay, PAGES.trackUpi, PAGES.about, PAGES.voice]}
    >
      <section aria-label="Calculator" className="!mt-0">
        <div className="grid gap-5 md:grid-cols-2">
          <Money id="salary" label="In-hand salary a month" value={salary} onChange={setSalary} />
          <Money id="fixed" label="Rent, EMIs and fixed bills (optional)" value={fixed} onChange={setFixed} />
        </div>
        <div className="mt-6" aria-live="polite">
          {split ? (
            <>
              <div className="flex h-4 gap-1 overflow-hidden rounded-pill" aria-hidden>
                {PARTS.map((p) => (
                  <div key={p.key} style={{ width: `${split[p.key]}%`, background: p.color }} />
                ))}
              </div>
              <dl className="mt-5 grid gap-5 md:grid-cols-3">
                {PARTS.map((p) => (
                  <div key={p.key}>
                    <dt className="flex items-center gap-2 font-medium">
                      <span className="h-3 w-3 rounded-full" style={{ background: p.color }} aria-hidden />
                      {p.label}, {split[p.key]}%
                    </dt>
                    <dd className="mt-1 text-[32px] font-semibold leading-tight tracking-[-0.04em] tabular-nums">{inr((salary * split[p.key]) / 100)}</dd>
                    <dd className="mt-1 text-[15px] leading-snug opacity-75">{p.hint}</dd>
                  </div>
                ))}
              </dl>
              {split.needs > 50 && (
                <p className="mt-5">
                  Your fixed costs are {share}% of your salary, so 50/30/20 won't fit. This is a {split.needs}/{split.wants}/{split.savings} split instead.
                </p>
              )}
            </>
          ) : (
            <p>
              Your fixed costs are {share}% of your salary. No split will feel comfortable at that level. Look at the biggest one first,
              usually rent or an EMI, and save a small fixed amount until it comes down.
            </p>
          )}
        </div>
      </section>

      <h2>50/30/20 for common salaries</h2>
      <Table
        caption="50/30/20 split for monthly in-hand salaries in rupees"
        head={["In-hand salary", "Needs (50%)", "Wants (30%)", "Savings (20%)"]}
        rows={SALARIES.map((s) => [inr(s), inr(s * 0.5), inr(s * 0.3), inr(s * 0.2)])}
      />

      <h2>What counts as a need, a want or savings</h2>
      <ul>
        <li><strong>Needs</strong> are what you'd still pay in a bad month: rent, groceries, electricity, school fees, minimum EMIs, travel to work.</li>
        <li><strong>Wants</strong> are choices: Swiggy, movies, a better phone, weekend trips.</li>
        <li><strong>Savings</strong> are for later: an emergency fund, SIPs, PPF, or paying a loan off early.</li>
      </ul>

      <h2>Use in-hand salary, not CTC</h2>
      <p>
        Split what reaches your bank account, after PF and tax. CTC includes money you never see in the month, so a budget built on it
        is too big from day one.
      </p>

      <h2>When 50/30/20 doesn't fit</h2>
      <p>
        Rent in a big city can take most of the 50% on its own. If your fixed costs pass half your salary, loosen the needs part and
        shrink wants first. 60/20/20 keeps savings whole. 70/15/15 is a stopgap. These are rules of thumb, not advice for your exact
        situation.
      </p>

      <h2>Turn the split into a budget</h2>
      <p>
        AlloCat is built around the same idea. Your salary goes into Needs, Wants, Savings and Other, and each spend comes out of the
        right one. The month can <Link to={PAGES.salaryDay.path}>start on your payday</Link>, and budgeting is free.
      </p>

      <Faqs
        items={[
          { q: "Is an EMI a need or savings?", a: "The minimum EMI is a need, because you have to pay it. Anything extra you pay to close the loan early counts as savings." },
          { q: "Where does money sent to parents go?", a: "If they depend on it, treat it as a need. If it changes from month to month, treat it as a want so it doesn't squeeze rent and bills." },
          { q: "Does the 20% include PF?", a: "Not if you start from in-hand salary, because PF is already taken out. Your real savings rate is then a little higher than 20%." },
        ]}
      />
    </ContentPage>
  );
};

export default Calculator;
