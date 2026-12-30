import { Link } from "react-router-dom";
import ContentPage from "@/components/content/ContentPage";
import { PAGES, pagesOf } from "@/lib/site";

const Blog = () => (
  <ContentPage
    page={PAGES.blog}
    title="Guides for the money you spend every day"
    lead={<p>Short, practical guides to UPI spends, salaries and budgets in India. Written by the team that makes AlloCat.</p>}
    related={[...pagesOf("article"), ...pagesOf("tool"), ...pagesOf("feature")]}
  >
    <p>
      New here? Start with <Link to={PAGES.smsRule.path}>the ₹500 rule for bank SMS alerts</Link>. From January 2027, some banks stop texting you about small payments.
    </p>
  </ContentPage>
);

export default Blog;
