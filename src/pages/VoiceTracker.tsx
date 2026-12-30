import { Link } from "react-router-dom";
import ContentPage from "@/components/content/ContentPage";
import { Faqs, Table } from "@/components/content/parts";
import { PAGES, appLd } from "@/lib/site";

const VoiceTracker = () => (
  <ContentPage
    page={PAGES.voice}
    title="Track expenses by voice, in your language"
    ld={[appLd]}
    screen={{ src: "/app/voice-4.webp", alt: "AlloCat's Voice log with spoken spends sorted into budget items" }}
    lead={<p>Say "chai 20, auto 60, groceries 450" and AlloCat logs three spends in the right places. It understands ten languages, mixed with English the way people really talk.</p>}
    related={[PAGES.sms, PAGES.statement, PAGES.trackUpi, PAGES.calculator]}
  >
    <h2>How voice logging works</h2>
    <ol>
      <li><strong>Talk.</strong> Say one spend or the whole day's. No fixed phrases to learn.</li>
      <li><strong>Check the list.</strong> AlloCat shows each amount and the budget item it picked. If nothing fits, it offers to make a new item.</li>
      <li><strong>Tap Allocate.</strong> A spend goes into your budget only when you tap, and you can undo it.</li>
    </ol>

    <h2>Things you can say</h2>
    <Table
      caption="Example phrases and what AlloCat logs"
      head={["You say", "AlloCat logs"]}
      rows={[
        ["\"Chai 20, auto 60\"", "₹20 and ₹60, as two spends"],
        ["\"Sabzi pe 180 aur doodh 64\"", "₹180 vegetables and ₹64 milk"],
        ["\"Petrol 500 and lunch 220\"", "₹500 fuel and ₹220 eating out"],
      ]}
    />

    <h2>Languages</h2>
    <p>
      English, Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati and Punjabi. Pick one, or leave it on Auto.
    </p>

    <h2>When voice beats typing</h2>
    <ul>
      <li><strong>Cash.</strong> No bank SMS exists for the ₹30 you gave the parking attendant.</li>
      <li><strong>Small UPI payments.</strong> Banks can <Link to={PAGES.smsRule.path}>stop texting you about spends up to ₹500</Link> from January 2027.</li>
      <li><strong>Catching up.</strong> Five spends at the end of the day take one breath.</li>
    </ul>

    <h2>What it costs</h2>
    <p>
      Every account gets one voice log free. After that, voice is part of Premium, at ₹199 a month or ₹1,799 a year in India, with a
      lower first price. A voice log uses 1 of your 150 monthly credits. <Link to="/#pricing">See pricing</Link>.
    </p>

    <Faqs
      items={[
        { q: "Can I mix Hindi and English?", a: "Yes. Say it the way you normally would. AlloCat listens for amounts and what they were for." },
        { q: "Does it work on iPhone?", a: "Yes, in the web app at allocat.xyz." },
        { q: "What if it hears an amount wrong?", a: "Don't allocate that one, and say it again. If you've already tapped Allocate, tap Undo." },
      ]}
    />
  </ContentPage>
);

export default VoiceTracker;
