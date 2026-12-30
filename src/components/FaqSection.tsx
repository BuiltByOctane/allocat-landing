import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { FAQS } from "@/lib/faqs";
import { fadeUp } from "@/lib/motionVariants";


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
              {/* forceMount keeps closed answers in the HTML, for search engines and AI tools. */}
              <AccordionPrimitive.Content forceMount className="overflow-hidden data-[state=closed]:invisible data-[state=closed]:h-0 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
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
