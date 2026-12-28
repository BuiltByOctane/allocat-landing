import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { fadeUp } from "@/lib/motionVariants";

const FAQS = [
  {
    q: "What is free, and what is Premium?",
    a: "Budgets, automatic logging from bank SMS, goals, debts and net worth are free, with no trial clock. AlloCat AI is Premium: chat, budget planning, voice log and bill log. Every account can try the AI first, with 5 chat messages, 1 voice log and 1 bill.",
  },
  {
    q: "Can the AI change my budget by itself?",
    a: "No. It shows you a card with each change, and nothing moves until you tap Apply. You can edit the card first, and undo it afterwards.",
  },
  {
    q: "How do AI credits work?",
    a: "Premium includes 150 credits a month, up to 30 a day. A voice log uses 1, a bill 2, a chat message 3, a budget plan 6 and a bank statement 15. Unused credits don't carry over. If you run low, Premium members can buy extra ones that don't reset monthly.",
  },
  {
    q: "Can I cancel?",
    a: "Yes, any time in Google Play. Premium stays on until the end of the period you paid for, and your budgets and data stay where they are.",
  },
  {
    q: "I'm a founding member. What do I get?",
    a: "Half off your first year of Premium: ₹899 for the year, or ₹99 a month for 12 months. The price shows up by itself when you open Premium in the Android app.",
  },
  {
    q: "Is my bank SMS data safe?",
    a: "On Android, messages are read on your phone and the text never leaves it. AlloCat only receives new messages, never your existing inbox. The amount, currency, merchant and date sync to your account, with a one-way code that prevents duplicates.",
  },
  {
    q: "What if my bank doesn't text me about a payment?",
    a: "Add it from Home in a few taps, say it with voice log, or upload your bank statement at the end of the month and AlloCat picks up what's missing.",
  },
  {
    q: "Do you show ads or sell my data?",
    a: "No. There are no ads, and your data is never sold or shared with advertisers. We count which features get used, anonymously, and never your amounts or merchants.",
  },
  {
    q: "Does it work on iPhone?",
    a: "Yes, as a web app: open allocat.xyz in Safari and add it to your Home Screen. Automatic logging from bank SMS is on Android only for now. Join the iOS waitlist and we'll email you when the iPhone app is ready.",
  },
];

/** Home FAQ, as an inset-grouped list with iOS-style disclosure rows. */
const FaqSection = () => (
  <section id="faq" className="py-20 md:py-28">
    <div className="container max-w-[820px]">
      <h2 className="t-display mb-10 text-balance text-center text-white md:mb-14">Questions, answered plainly.</h2>

      <motion.div {...fadeUp}>
        <AccordionPrimitive.Root type="single" collapsible className="surface overflow-hidden rounded-card">
          {FAQS.map(({ q, a }, i) => (
            <AccordionPrimitive.Item key={q} value={q} className={i ? "border-t border-separator" : ""}>
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="t-headline group flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-foreground transition-colors hover:bg-muted md:px-6">
                  {q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition-transform duration-300 ease-spring group-data-[state=open]:rotate-45 group-data-[state=open]:bg-brand group-data-[state=open]:text-white">
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <p className="t-subhead px-5 pb-5 pr-14 text-muted-foreground md:px-6">{a}</p>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>
      </motion.div>
    </div>
  </section>
);

export default FaqSection;
