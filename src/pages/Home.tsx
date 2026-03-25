import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Zap, BarChart2, Globe, Bot, Search, PenTool } from "lucide-react";
import { SEO, Button, Card, CardLink } from "@/components/Shared";
import { reviewsData, comparisonsData, guidesData } from "@/lib/data";

const featuredCategories = [
  { title: "Best AI Tools",      url: "/best-ai-tools",          icon: Zap,       desc: "Top picks across all categories" },
  { title: "AI Marketing",       url: "/ai-marketing-tools",     icon: BarChart2, desc: "Campaigns, content & analytics" },
  { title: "Website Builders",   url: "/ai-website-builders",    icon: Globe,     desc: "Launch a site in minutes" },
  { title: "Automation",         url: "/ai-automation-tools",    icon: Zap,       desc: "Save hours every week" },
  { title: "AI Chatbots",        url: "/ai-chatbots",            icon: Bot,       desc: "24/7 customer support" },
  { title: "SEO Tools",          url: "/ai-seo-tools",           icon: Search,    desc: "Rank higher, grow faster" },
];

const featuredReviewSlugs = [
  "semrush-review",
  "hostinger-ai-website-builder-review",
  "tidio-review",
  "writesonic-review",
];

const featuredComparisonSlugs = [
  "hostinger-vs-wix-ai",
  "semrush-vs-surfer",
  "tidio-vs-intercom",
  "writesonic-vs-jasper",
];

const featuredGuideSlugs = [
  "how-to-build-a-small-business-website-with-ai",
  "how-to-automate-customer-support-with-ai",
  "how-to-automate-marketing-with-ai",
];

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <SEO
        title="Find the Best AI Tools for Your Business"
        description="Compare AI software for marketing, websites, automation, customer support, SEO, and productivity."
      />

      {/* ── 1. HERO ────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-32 overflow-hidden border-b border-border bg-slate-50">
        <div className="absolute inset-0 z-0">
          <img
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt=""
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-50/90" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Find the <span className="text-primary">Best AI Tools</span>
            <br />for Your Business
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Compare AI software for marketing, websites, automation, customer support, SEO, and productivity.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button as={Link} href="/best-ai-tools-for-small-business" variant="primary" className="text-lg px-8">
              Explore Top Tools
            </Button>
            <Button as={Link} href="/comparisons" variant="secondary" className="text-lg px-8">
              Compare Tools
            </Button>
          </div>
        </div>
      </section>

      {/* ── 2. CATEGORIES ──────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Browse by Category</h2>
            <p className="text-slate-600">Find the right type of AI tool for your specific business need.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <CardLink
                  key={cat.url}
                  href={cat.url}
                  className="p-6 text-center hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/[0.02]"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3 group-hover:bg-primary group-hover:text-white transition-all duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-800 block text-sm mb-1 group-hover:text-primary transition-colors">{cat.title}</span>
                  <span className="text-xs text-slate-500 leading-tight">{cat.desc}</span>
                </CardLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. FEATURED REVIEWS ────────────────────────────────── */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Reviews</h2>
              <p className="text-slate-600">In-depth analysis of industry-leading AI software.</p>
            </div>
            <Link href="/reviews" className="hidden sm:flex text-primary font-semibold items-center gap-1 hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredReviewSlugs.map((slug) => {
              const review = reviewsData[slug];
              if (!review) return null;
              return (
                <CardLink
                  key={slug}
                  href={`/${slug}`}
                  className="flex flex-col hover:-translate-y-1 hover:border-primary/40"
                >
                  <div className="bg-slate-100 aspect-video flex items-center justify-center border-b border-border group-hover:bg-primary/5 transition-colors">
                    <span className="text-xl font-bold text-slate-400 group-hover:text-primary transition-colors">
                      {review.name}
                    </span>
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded">
                        Review
                      </span>
                      <span className="text-sm font-semibold text-slate-600">⭐ {review.rating}/5</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                      {review.name} Review
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-3 mb-4">{review.verdict}</p>
                    <div className="mt-auto text-primary font-semibold text-sm flex items-center gap-1">
                      Read Full Review <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </CardLink>
              );
            })}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Button as={Link} href="/reviews" variant="outline">
              View All Reviews
            </Button>
          </div>
        </div>
      </section>

      {/* ── 4. FEATURED COMPARISONS ────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Head-to-Head Comparisons</h2>
              <p className="text-slate-600">Find out which tool is exactly right for your specific needs.</p>
            </div>
            <Link href="/comparisons" className="hidden sm:flex text-primary font-semibold items-center gap-1 hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredComparisonSlugs.map((slug) => {
              const comp = comparisonsData[slug];
              if (!comp) return null;
              return (
                <CardLink
                  key={slug}
                  href={`/${slug}`}
                  className="flex flex-col sm:flex-row items-center p-6 hover:-translate-y-0.5 hover:border-primary/40"
                >
                  <div className="flex items-center justify-center gap-3 mb-4 sm:mb-0 sm:mr-6 flex-shrink-0">
                    <div className="w-16 h-16 bg-slate-100 group-hover:bg-primary/5 rounded-xl flex items-center justify-center font-bold text-slate-600 text-xs text-center p-2 border border-slate-200 transition-colors">
                      {comp.toolA}
                    </div>
                    <span className="text-slate-300 font-black italic text-lg">VS</span>
                    <div className="w-16 h-16 bg-slate-100 group-hover:bg-primary/5 rounded-xl flex items-center justify-center font-bold text-slate-600 text-xs text-center p-2 border border-slate-200 transition-colors">
                      {comp.toolB}
                    </div>
                  </div>
                  <div className="flex-grow min-w-0">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors leading-snug">
                      {comp.title}
                    </h3>
                    <p className="text-sm text-slate-600 mb-3 line-clamp-2">{comp.verdict}</p>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        Winner: {comp.winner}
                      </span>
                      <span className="text-primary text-sm font-semibold flex items-center gap-1">
                        Read Comparison <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </CardLink>
              );
            })}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Button as={Link} href="/comparisons" variant="outline">
              View All Comparisons
            </Button>
          </div>
        </div>
      </section>

      {/* ── 5. WORKFLOW GUIDES ─────────────────────────────────── */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold mb-4 text-white">Workflow Automation Guides</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Step-by-step tutorials on how to implement AI tools to save time and scale your operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredGuideSlugs.map((slug) => {
              const guide = guidesData[slug];
              if (!guide) return null;
              return (
                <Link
                  key={slug}
                  href={`/${slug}`}
                  className="block rounded-2xl border border-slate-700 bg-slate-800 hover:border-primary/60 hover:bg-slate-750 hover:-translate-y-1 transition-all duration-300 cursor-pointer group overflow-hidden"
                >
                  <div className="p-8 flex flex-col h-full">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-200">
                      <PenTool className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-6 flex-grow line-clamp-3">{guide.intro}</p>
                    <div className="text-primary font-semibold flex items-center gap-1 text-sm">
                      Read Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Button as={Link} href="/guides" className="border border-slate-600 bg-transparent text-white hover:bg-slate-800 hover:border-primary/50">
              View All Guides
            </Button>
          </div>
        </div>
      </section>

      {/* ── 6. WHY TRUST US ────────────────────────────────────── */}
      <section className="py-20 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Why Trust BusinessAutoAI?</h2>
              <div className="space-y-6">
                {[
                  { title: "Independent Editorial", body: "We are not owned by any software company. Our reviews are based solely on our testing and editorial guidelines." },
                  { title: "Hands-on Testing", body: "We sign up for, pay for, and rigorously test every tool using real-world business scenarios before writing a single word." },
                  { title: "Business-First Approach", body: "Every tool is evaluated on ROI, scalability, and ease-of-use for serious teams — not consumer toy metrics." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-slate-600">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200">
              <h3 className="text-2xl font-bold mb-4">Our Testing Methodology</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Evaluating software is complex. That's why we've developed a standardized 5-point evaluation framework
                covering Feature Depth, Usability, Pricing Value, Integration Ecosystem, and Customer Support.
              </p>
              <Button as={Link} href="/how-we-test" variant="outline" className="w-full sm:w-auto">
                Read How We Test
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. NEWSLETTER + FAQ ────────────────────────────────── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
          <h2 className="text-3xl font-bold mb-4">Get AI Business Insights</h2>
          <p className="text-slate-600 mb-8">
            Join thousands of founders and agencies receiving our weekly breakdown of new tools and automation strategies.
          </p>
          {/* [Newsletter integration placeholder] — wire up form action before launch */}
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
            <Button variant="primary" type="submit">
              Subscribe
            </Button>
          </form>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: "What is BusinessAutoAI?",
                a: "BusinessAutoAI is an independent review and comparison platform dedicated to helping modern businesses find the best AI software to automate and scale their operations.",
              },
              {
                q: "How do you review AI tools?",
                a: "We evaluate every tool on standardized real-world business scenarios covering usability, features, pricing, integrations, and support. See our How We Test page for full details.",
              },
              {
                q: "Do I need technical skills to use these tools?",
                a: "Most tools we recommend are designed specifically for non-technical founders and marketers, with intuitive interfaces and plain-language prompts.",
              },
              {
                q: "Are your reviews paid for or sponsored?",
                a: "No. Our editorial recommendations are independent. Some links on this site are affiliate links, which means we may earn a commission at no extra cost to you — this never influences our ratings or verdicts.",
              },
            ].map((faq, i) => (
              <details key={i} className="bg-white border border-slate-200 rounded-xl group overflow-hidden">
                <summary className="font-semibold px-6 py-4 cursor-pointer hover:bg-slate-50 list-none flex justify-between items-center">
                  {faq.q}
                  <span className="text-slate-400 group-open:rotate-180 transition-transform text-xs">▼</span>
                </summary>
                <div className="px-6 pb-5 pt-2 text-slate-600 border-t border-slate-100 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. FINAL CTA ───────────────────────────────────────── */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to automate your business?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Stop doing repetitive work manually. Discover the tools that can save your team dozens of hours every single week.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button as={Link} href="/best-ai-tools-for-small-business" className="bg-white text-primary hover:bg-slate-100 text-lg px-8 py-4">
              View the Top Tools of 2026
            </Button>
            <Button as={Link} href="/comparisons" className="border-2 border-white/40 text-white hover:bg-white/10 text-lg px-8 py-4">
              Compare Tools
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
