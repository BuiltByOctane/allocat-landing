import Navbar from "@/components/Navbar";
import Sky from "@/components/Sky";
import Seo from "@/components/Seo";
import StickyDownload from "@/components/StickyDownload";
import Story from "@/components/story/Story";
import Smart from "@/components/home/Smart";
import Setup from "@/components/home/Setup";
import Wealth from "@/components/home/Wealth";
import Pricing from "@/components/home/Pricing";
import FaqSection from "@/components/FaqSection";
import { FAQS } from "@/lib/faqs";
import { PAGES, appLd, faqLd } from "@/lib/site";
import Footer from "@/components/Footer";

/**
 * One page with one job: understand AlloCat, then download it. The order follows a visitor's
 * questions: what is it (Story), can I trust an AI with this (Smart), how hard is it (Setup), what else does it do (Wealth), what does it cost.
 */
const Index = () => (
  <>
    <Seo page={PAGES.home} ld={[appLd, faqLd(FAQS)]} />
    <Sky />
    <Navbar />
    <main>
      <Story />
      <Smart />
      <Setup />
      <Wealth />
      <Pricing />
      <FaqSection />
    </main>
    <Footer />
    <StickyDownload />
  </>
);

export default Index;
