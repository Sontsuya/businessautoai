import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { AlertCircle } from "lucide-react";

export default function AffiliateDisclosure() {
  return (
    <Layout>
      <SeoMeta
        title="Affiliate Disclosure – AISmallBiz"
        description="AISmallBiz participates in affiliate programs. Read our full disclosure about how we earn commissions and how it affects our editorial independence."
      />

      <section className="bg-slate-900 pt-20 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-display font-bold text-white mb-4">Affiliate Disclosure</h1>
          <p className="text-slate-300">Last updated: January 1, 2025</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-10 flex gap-4">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-amber-900 mb-1">Important Notice</h2>
              <p className="text-amber-800 text-sm leading-relaxed">
                AISmallBiz participates in various affiliate marketing programs. This means we may receive a commission if you click on a link and purchase a product or service at no extra cost to you. This disclosure is made in accordance with the FTC's guidelines concerning the use of endorsements and testimonials in advertising.
              </p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <h2>What Is Affiliate Marketing?</h2>
            <p>
              Affiliate marketing is a type of performance-based marketing in which a business (like AISmallBiz) receives a commission for referring customers to another business's products or services. The commission is typically a small percentage of the sale price or a fixed fee per lead.
            </p>
            <p>
              When you click on a link on our site marked with words like "Check Price," "View Deal," or "Get Started," you may be taken to a third-party website. If you purchase a product through that link, we may receive compensation.
            </p>

            <h2>What Programs Do We Participate In?</h2>
            <p>
              We participate in affiliate programs for many of the tools we review on this website, including (but not limited to):
            </p>
            <ul>
              <li>Jasper (formerly Jarvis) Affiliate Program</li>
              <li>Semrush Affiliate Program</li>
              <li>HubSpot Affiliate Program</li>
              <li>Canva Creator Program</li>
              <li>ConvertKit Affiliate Program</li>
              <li>Zapier Affiliate Program</li>
              <li>Runway ML Affiliate Program</li>
              <li>n8n Affiliate Program</li>
              <li>Other AI and SaaS affiliate programs as they are added</li>
            </ul>

            <h2>Does Affiliate Compensation Affect Our Reviews?</h2>
            <p>
              <strong>No.</strong> Our reviews are written based on our genuine assessment of each product after hands-on testing. We maintain strict editorial independence and will not give a product a higher rating simply because we have an affiliate relationship with the company.
            </p>
            <p>
              We regularly review tools we earn nothing from, and we provide honest cons and criticisms even for tools we do earn commissions on. Our goal is to be the most trusted resource for small business owners, which means integrity must come before monetization.
            </p>
            <p>
              If we change our rating or recommendation for a product, it is always based on changes to the product or our evaluation criteria — never based on commercial considerations.
            </p>

            <h2>How to Identify Affiliate Links</h2>
            <p>
              Affiliate links on our site include HTML attributes <code>rel="nofollow sponsored"</code> as required by Google's webmaster guidelines and in the spirit of transparency. In practice, you can identify them as buttons labeled with action words like:
            </p>
            <ul>
              <li>Check Price</li>
              <li>View Deal</li>
              <li>Get Started</li>
              <li>Try for Free</li>
              <li>Visit Website</li>
            </ul>
            <p>
              We also include a small notice near these buttons that reads "Contains affiliate links" to ensure you are always aware.
            </p>

            <h2>No Extra Cost to You</h2>
            <p>
              Clicking our affiliate links does <strong>not</strong> increase the price you pay. In many cases, our affiliate relationships allow us to negotiate exclusive discounts or extended trial periods for our readers.
            </p>

            <h2>FTC Compliance</h2>
            <p>
              This disclosure is made in accordance with the Federal Trade Commission's (FTC) 16 CFR, Part 255 — "Guides Concerning the Use of Endorsements and Testimonials in Advertising." We are committed to full transparency with our readers and comply with all applicable laws and regulations.
            </p>
            <p>
              If you have any questions about our affiliate relationships or editorial policies, please do not hesitate to{" "}
              <a href="/contact" className="text-blue-600 hover:underline">contact us</a>.
            </p>

            <h2>Changes to This Disclosure</h2>
            <p>
              We may update this disclosure from time to time. We will notify you of any changes by updating the "Last updated" date at the top of this page. We encourage you to review this page periodically.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
