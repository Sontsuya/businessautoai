import { Link } from "wouter";
import { CheckCircle2, ArrowRight, Star, ExternalLink, TrendingUp, Shield, Zap, BookOpen, GitCompareArrows } from "lucide-react";
import { SEO, Breadcrumbs, Card, Button } from "@/components/Shared";

// ─── Tool data curated for this SEO page ─────────────────────────────────────
const tools = [
  {
    rank: 1,
    name: "Semrush",
    slug: "semrush-review",
    affiliateUrl: "https://www.semrush.com",
    category: "SEO & Marketing",
    categoryColor: "bg-violet-100 text-violet-700",
    rating: 4.9,
    pricing: "From $129.95/mo",
    freePlan: false,
    bestFor: "Agencies, marketing teams, and businesses serious about SEO growth",
    badge: "Best for SEO",
    badgeColor: "bg-violet-600",
    description: "Semrush is the most comprehensive SEO and digital marketing platform available to small businesses. It gives you a 360-degree view of your competitive landscape — from the keywords your competitors are ranking for, to the backlinks driving their authority, to the technical issues holding your site back. If organic search is a priority for your business, Semrush is the tool that makes the difference.",
    pros: [
      "Largest keyword database in the industry (25B+ keywords)",
      "Complete competitor intelligence across SEO, PPC, and social",
      "All-in-one platform replacing multiple separate tools"
    ],
    useCases: ["SEO", "Content Strategy", "PPC Research", "Competitor Analysis"]
  },
  {
    rank: 2,
    name: "Hostinger AI Website Builder",
    slug: "hostinger-ai-website-builder-review",
    affiliateUrl: "https://www.hostinger.com",
    category: "Website Building",
    categoryColor: "bg-blue-100 text-blue-700",
    rating: 4.8,
    pricing: "From $2.99/mo",
    freePlan: false,
    bestFor: "Small business owners and local services who need a professional site fast",
    badge: "Best Value",
    badgeColor: "bg-blue-600",
    description: "Hostinger AI Website Builder is the fastest and most affordable route to a professional small business website in 2026. Describe your business in two sentences and Hostinger's AI generates a complete, multi-page site — including copy, layout, and imagery — in under two minutes. With all-in-one pricing that bundles hosting, a free domain, and SSL, it is the most cost-effective option for businesses on a tight budget.",
    pros: [
      "AI generates a complete site in under 2 minutes",
      "Most affordable option — includes hosting, domain, and SSL",
      "No technical or design skills required whatsoever"
    ],
    useCases: ["Small Business Websites", "Local Services", "Portfolio Sites", "Landing Pages"]
  },
  {
    rank: 3,
    name: "Grammarly",
    slug: "grammarly-review",
    affiliateUrl: "https://www.grammarly.com",
    category: "Writing & Communication",
    categoryColor: "bg-green-100 text-green-700",
    rating: 4.8,
    pricing: "Free · Premium from $12/mo",
    freePlan: true,
    bestFor: "Every professional who communicates in writing — which is almost everyone",
    badge: "Best Free Option",
    badgeColor: "bg-green-600",
    description: "Grammarly is arguably the most universally useful AI tool on this list — it improves literally everything you write, across every platform you use. From client emails to social media posts to website copy, Grammarly's real-time grammar, tone, and clarity suggestions ensure your business always communicates professionally. The free plan is genuinely excellent, making it the obvious first AI tool for any small business.",
    pros: [
      "Works across email, docs, social media, and web browsers",
      "Genuinely useful free plan — no credit card required",
      "Tone detection prevents costly miscommunications"
    ],
    useCases: ["Email Communication", "Content Editing", "Proposal Writing", "Client Communication"]
  },
  {
    rank: 4,
    name: "Shopify",
    slug: "shopify-review",
    affiliateUrl: "https://www.shopify.com",
    category: "E-commerce",
    categoryColor: "bg-emerald-100 text-emerald-700",
    rating: 4.9,
    pricing: "From $29/mo",
    freePlan: false,
    bestFor: "Any business selling physical or digital products online",
    badge: "Best for E-commerce",
    badgeColor: "bg-emerald-600",
    description: "Shopify is the undisputed best e-commerce platform for small businesses — and its AI-powered features in 2026 make it more powerful than ever. From AI-generated product descriptions to intelligent inventory forecasting and automated marketing flows, Shopify now uses AI throughout the entire selling process. If your business sells anything online, Shopify is the platform to build on.",
    pros: [
      "Purpose-built for selling — everything a store needs in one place",
      "8,000+ app integrations for any business requirement",
      "Multi-channel selling across TikTok, Instagram, Amazon, and more"
    ],
    useCases: ["Online Retail", "Dropshipping", "Digital Products", "Subscriptions"]
  },
  {
    rank: 5,
    name: "Tidio",
    slug: "tidio-review",
    affiliateUrl: "https://www.tidio.com",
    category: "Customer Support",
    categoryColor: "bg-cyan-100 text-cyan-700",
    rating: 4.6,
    pricing: "Free · Paid from $29/mo",
    freePlan: true,
    bestFor: "E-commerce stores and service businesses wanting 24/7 automated support",
    badge: "Best for Support",
    badgeColor: "bg-cyan-600",
    description: "Tidio brings enterprise-level customer support automation to small businesses at a price that makes sense. Its Lyro AI chatbot handles up to 70% of common customer queries automatically — answering order status questions, product inquiries, and FAQs around the clock without any human involvement. The result is fewer support hours, faster response times, and customers who feel genuinely taken care of.",
    pros: [
      "Lyro AI resolves up to 70% of queries without human agents",
      "Native Shopify integration with real-time order data access",
      "Live in under one hour — no technical setup required"
    ],
    useCases: ["E-commerce Support", "Lead Capture", "FAQ Automation", "Appointment Booking"]
  },
  {
    rank: 6,
    name: "Jasper",
    slug: "jasper-review",
    affiliateUrl: "https://www.jasper.ai",
    category: "AI Writing",
    categoryColor: "bg-orange-100 text-orange-700",
    rating: 4.7,
    pricing: "From $49/mo",
    freePlan: false,
    bestFor: "Marketing teams and agencies producing high-volume branded content",
    badge: "Best for Content Teams",
    badgeColor: "bg-orange-600",
    description: "Jasper is the AI writing tool that marketing professionals actually trust for client-facing content. Its Brand Voice feature trains Jasper on your existing content so every output — whether it is a blog post, email, ad, or social caption — sounds unmistakably like your brand. For businesses that publish content regularly, Jasper dramatically reduces the time from brief to publication-ready draft.",
    pros: [
      "Brand Voice training produces on-brand content consistently",
      "50+ purpose-built marketing templates for every format",
      "Team collaboration and approval workflows built in"
    ],
    useCases: ["Blog Content", "Ad Copy", "Email Marketing", "Social Media"]
  },
  {
    rank: 7,
    name: "Surfer SEO",
    slug: "surfer-review",
    affiliateUrl: "https://surferseo.com",
    category: "SEO & Content",
    categoryColor: "bg-indigo-100 text-indigo-700",
    rating: 4.7,
    pricing: "From $89/mo",
    freePlan: false,
    bestFor: "Content marketers and bloggers focused on ranking articles in Google",
    badge: "Best for Content SEO",
    badgeColor: "bg-indigo-600",
    description: "Surfer SEO solves the hardest part of content marketing: getting your articles to actually rank on Google. Its Content Editor analyzes the top-ranking pages for your target keyword and tells you exactly what to write — which words and phrases to include, which topics to cover, and the ideal article length. Pair it with any AI writer and you have a content production system built for search dominance.",
    pros: [
      "Real-time NLP content scoring against actual top-ranking pages",
      "Direct integration with Google Docs and WordPress",
      "Topical Map builder for comprehensive content strategy"
    ],
    useCases: ["SEO Content Writing", "Content Optimization", "Blog Strategy", "Traffic Growth"]
  },
  {
    rank: 8,
    name: "Writesonic",
    slug: "writesonic-review",
    affiliateUrl: "https://writesonic.com",
    category: "AI Writing",
    categoryColor: "bg-amber-100 text-amber-700",
    rating: 4.5,
    pricing: "From $16/mo",
    freePlan: true,
    bestFor: "Solopreneurs and budget-conscious teams who need quality AI writing",
    badge: "Best Budget Pick",
    badgeColor: "bg-amber-600",
    description: "Writesonic delivers impressive AI writing quality at a fraction of the price of premium alternatives. Its web-connected Chatsonic feature keeps content current — essential for fast-moving industries where information changes weekly. With 50+ templates covering everything from blog posts to product descriptions, plus a direct Surfer SEO integration, Writesonic is the smart choice for businesses that need capable AI writing without the enterprise price tag.",
    pros: [
      "Most affordable full-featured AI writing tool in its class",
      "Web-connected Chatsonic stays current with real-time information",
      "Direct Surfer SEO integration for optimized content production"
    ],
    useCases: ["Blog Articles", "Product Descriptions", "Social Media", "Ad Copy"]
  },
  {
    rank: 9,
    name: "Wix AI Website Builder",
    slug: "wix-ai-website-builder-review",
    affiliateUrl: "https://www.wix.com",
    category: "Website Building",
    categoryColor: "bg-blue-100 text-blue-700",
    rating: 4.7,
    pricing: "Free · Paid from $17/mo",
    freePlan: true,
    bestFor: "Creative businesses and service companies needing design control",
    badge: "Most Design Flexible",
    badgeColor: "bg-blue-700",
    description: "Wix offers the most design freedom of any mainstream website builder — its drag-and-drop editor gives you pixel-level control that hosted alternatives cannot match. The Wix ADI (AI Design Intelligence) generates a complete site automatically, which you can then fully customize. With 500+ apps in its marketplace and built-in booking, payments, and membership features, Wix suits service businesses with more complex needs.",
    pros: [
      "Greatest design flexibility in the website builder category",
      "500+ app marketplace for advanced functionality",
      "Built-in Bookings and Payments for service businesses"
    ],
    useCases: ["Service Businesses", "Creative Portfolios", "Booking-Based Businesses", "Restaurants"]
  },
  {
    rank: 10,
    name: "Pictory",
    slug: "pictory-review",
    affiliateUrl: "https://pictory.ai",
    category: "Video Creation",
    categoryColor: "bg-rose-100 text-rose-700",
    rating: 4.6,
    pricing: "From $19/mo",
    freePlan: false,
    bestFor: "Content marketers and businesses adding video without a production team",
    badge: "Best for Video",
    badgeColor: "bg-rose-600",
    description: "Pictory removes every barrier between your ideas and professional marketing video. Paste a blog post or script, and Pictory automatically selects matching stock footage, adds your branding, generates captions, and exports in any format — in under 15 minutes. For businesses that know video is essential but lack the time, budget, or skills for traditional production, Pictory is the most practical solution available.",
    pros: [
      "Converts any text or blog post into a professional video",
      "Automatic captions for accessibility and social media engagement",
      "Exports in all formats: YouTube, Instagram Reels, TikTok, LinkedIn"
    ],
    useCases: ["Social Media Video", "YouTube Content", "Blog Repurposing", "Product Demos"]
  }
];

const categories = [
  {
    name: "SEO & Marketing",
    icon: TrendingUp,
    color: "bg-violet-50 border-violet-200",
    iconColor: "text-violet-600 bg-violet-100",
    description: "Tools to grow your organic search traffic, outrank competitors, and produce content that ranks.",
    tools: ["Semrush", "Surfer SEO", "Writesonic"],
    slugs: ["semrush-review", "surfer-review", "writesonic-review"]
  },
  {
    name: "Website Building",
    icon: Zap,
    color: "bg-blue-50 border-blue-200",
    iconColor: "text-blue-600 bg-blue-100",
    description: "AI-powered builders that generate professional websites and online stores from a short description.",
    tools: ["Hostinger AI", "Wix AI", "Shopify"],
    slugs: ["hostinger-ai-website-builder-review", "wix-ai-website-builder-review", "shopify-review"]
  },
  {
    name: "Customer Support & Automation",
    icon: Shield,
    color: "bg-cyan-50 border-cyan-200",
    iconColor: "text-cyan-600 bg-cyan-100",
    description: "Automate customer support, qualify leads, and respond to queries 24/7 without additional headcount.",
    tools: ["Tidio"],
    slugs: ["tidio-review"]
  },
  {
    name: "AI Content Creation",
    icon: BookOpen,
    color: "bg-orange-50 border-orange-200",
    iconColor: "text-orange-600 bg-orange-100",
    description: "Write, edit, and produce written and video content faster — while maintaining quality and brand voice.",
    tools: ["Jasper", "Grammarly", "Pictory"],
    slugs: ["jasper-review", "grammarly-review", "pictory-review"]
  }
];

const faqs = [
  {
    q: "What are the best AI tools for small businesses in 2026?",
    a: "The best AI tools for small businesses in 2026 are: Semrush (SEO and marketing), Hostinger AI Website Builder (fastest website creation), Grammarly (writing quality), Shopify (e-commerce), Tidio (customer support automation), Jasper (AI content writing), Surfer SEO (content ranking optimization), Writesonic (budget AI writing), Wix AI (website design flexibility), and Pictory (video creation). The right starting point depends on your primary business goal — most small businesses benefit from beginning with Grammarly (free) and an AI website builder."
  },
  {
    q: "Are AI tools affordable for small businesses?",
    a: "Yes — AI tools have become remarkably affordable for small businesses. Many offer free plans (Grammarly, Tidio, Wix) that are genuinely useful. Paid plans start as low as $2.99/mo for Hostinger AI and $12/mo for Grammarly Premium. Even more powerful tools like Writesonic ($16/mo) and Pictory ($19/mo) are accessible on small business budgets. The ROI calculation is straightforward: if a $29/mo tool saves you 5 hours per month, it pays for itself at just $6/hour."
  },
  {
    q: "Do I need technical skills to use AI tools?",
    a: "No — the AI tools on this list are specifically chosen for their ease of use. Tools like Hostinger AI Website Builder, Tidio, Grammarly, and Pictory require zero technical background. You can get started and see results within an hour of signing up. The more advanced platforms like Semrush and Surfer SEO have a learning curve, but both offer free training academies and tutorial libraries to help you get up to speed quickly."
  },
  {
    q: "Which AI tool should a small business start with?",
    a: "Start with Grammarly — it is free, takes five minutes to install, and immediately improves every piece of writing your business produces. From there, the next tool depends on your priority: if you need a website, try Hostinger AI Website Builder; if you sell products online, try Shopify; if customer support is overwhelming you, try Tidio; if you want to grow your Google ranking, start with Semrush or Surfer SEO. Pick one, master it, then add the next."
  },
  {
    q: "Can AI tools replace employees at a small business?",
    a: "AI tools multiply the output of your existing team rather than replacing people outright. Tidio's chatbot handles repetitive customer queries so your team focuses on complex issues. Jasper helps one writer produce content at the rate of three. Grammarly catches errors that would otherwise require an editor. The businesses getting the most from AI are those that see it as a productivity multiplier — not a replacement. That said, some businesses have reduced their reliance on contractors for tasks like content writing and customer support."
  },
  {
    q: "What is the best free AI tool for small businesses?",
    a: "Grammarly is the best genuinely useful free AI tool for small businesses — its free plan works across every platform and noticeably improves your professional communication immediately. Tidio also offers a useful free live chat plan. Wix has a free website plan (with subdomain). For AI writing, Writesonic's free plan provides limited credits to evaluate the platform. Note that 'free' AI tools often have meaningful limitations — upgrading even to the cheapest paid plan unlocks significantly more value."
  },
  {
    q: "How do I choose between Hostinger AI and Wix for my small business website?",
    a: "Choose Hostinger AI if you want the lowest price, the fastest launch, and a straightforward website for a local service business, portfolio, or simple information site. Choose Wix if you need more design flexibility, a larger selection of apps and integrations, or plan to add advanced features like booking systems, memberships, or complex e-commerce over time. Hostinger is better for simplicity and value; Wix is better for flexibility and growth."
  },
  {
    q: "Is it worth using AI tools for SEO as a small business?",
    a: "Yes — AI-assisted SEO through tools like Semrush and Surfer SEO has leveled the playing field for small businesses. You can now identify keyword opportunities, analyze competitors, and produce search-optimized content at a quality and speed that was previously only accessible to large teams with big budgets. Small businesses that invest in SEO tools early tend to build durable organic traffic advantages over competitors who rely solely on paid ads."
  }
];

const comparisons = [
  { slug: "hostinger-ai-vs-wix-ai", label: "Hostinger AI vs Wix AI", winner: "Hostinger AI" },
  { slug: "semrush-vs-surfer", label: "Semrush vs Surfer SEO", winner: "Semrush" },
  { slug: "writesonic-vs-jasper", label: "Writesonic vs Jasper", winner: "Jasper" },
  { slug: "shopify-vs-wix", label: "Shopify vs Wix", winner: "Shopify" },
  { slug: "tidio-vs-intercom", label: "Tidio vs Intercom", winner: "Tidio" },
  { slug: "jasper-vs-grammarly", label: "Jasper vs Grammarly", winner: "Jasper" }
];

const guides = [
  { slug: "how-to-build-a-small-business-website-with-ai", label: "How to Build a Small Business Website with AI" },
  { slug: "how-to-automate-customer-support-with-ai", label: "How to Automate Customer Support with AI" },
  { slug: "how-to-automate-marketing-with-ai", label: "How to Automate Marketing with AI" },
  { slug: "how-to-create-seo-content-with-ai", label: "How to Create SEO Content with AI" },
  { slug: "how-to-create-marketing-videos-with-ai", label: "How to Create Marketing Videos with AI" }
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i}
          className={`w-3.5 h-3.5 ${i <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"}`} />
      ))}
      <span className="text-sm font-bold text-slate-900 ml-1">{rating}</span>
    </div>
  );
}

// ─── Tool Card Component ─────────────────────────────────────────────────────
function ToolCard({ tool }: { tool: (typeof tools)[number] }) {
  return (
    <div id={tool.slug} className="border border-slate-200 rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-md transition-all">
      <div className="flex items-center justify-between p-6 pb-5 border-b border-slate-100">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center text-white font-extrabold text-lg flex-shrink-0">
            {tool.rank}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl font-bold text-slate-900">{tool.name}</h3>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full text-white ${tool.badgeColor}`}>{tool.badge}</span>
              <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${tool.categoryColor}`}>{tool.category}</span>
            </div>
            <div className="mt-1"><StarRating rating={tool.rating} /></div>
          </div>
        </div>
        <div className="text-right flex-shrink-0 hidden sm:block">
          <div className="text-sm font-bold text-slate-900">{tool.pricing}</div>
          <div className="text-xs text-slate-500 mt-0.5">{tool.freePlan ? "✓ Free plan available" : "No free plan"}</div>
        </div>
      </div>
      <div className="p-6">
        <p className="text-slate-700 leading-relaxed mb-5 text-sm">{tool.description}</p>
        <div className="grid sm:grid-cols-2 gap-5 mb-5">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Key Strengths</p>
            <ul className="space-y-1.5">
              {tool.pros.map((pro, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />{pro}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Best For</p>
              <p className="text-sm text-slate-700">{tool.bestFor}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Use Cases</p>
              <div className="flex flex-wrap gap-1.5">
                {tool.useCases.map(uc => (
                  <span key={uc} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{uc}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-slate-100">
          <a href={tool.affiliateUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-primary text-white font-bold px-5 py-2.5 rounded-xl hover:bg-primary/90 hover:-translate-y-0.5 transition-all text-sm shadow-md shadow-primary/20">
            Visit {tool.name} <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <Link href={`/${tool.slug}`}
            className="inline-flex items-center justify-center gap-2 border border-slate-200 text-slate-700 font-semibold px-5 py-2.5 rounded-xl hover:border-primary/30 hover:text-primary transition-all text-sm">
            Read Full Review <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function BestAIToolsSmallBusiness() {
  return (
    <div className="pb-24 bg-white">
      <SEO
        title="Best AI Tools for Small Business (2026 Guide) — Top 10 Reviewed"
        description="The 10 best AI tools for small businesses in 2026 — independently reviewed and ranked. Covers SEO, website building, content writing, customer support, and e-commerce."
      />

      {/* ── HERO ── */}
      <div className="bg-slate-900 text-white pt-16 pb-28 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs paths={[{ name: "Best AI Tools", url: "/best-ai-tools" }]} />
          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-blue-300 text-xs font-bold px-3 py-1.5 rounded-full mb-5 uppercase tracking-wider">
              Updated March 2026 · Independent Review
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
              Best AI Tools for Small Business (2026 Guide)
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              We tested and reviewed the top AI software platforms available to small businesses today. Below are the 10 tools that deliver the most value — across website building, marketing, content creation, customer support, and e-commerce.
            </p>
            <div className="flex flex-wrap gap-3">
              {["10 Tools Reviewed", "Independent Rankings", "Pricing Compared", "Free Options Included"].map(pill => (
                <div key={pill} className="flex items-center gap-1.5 bg-white/10 text-white/80 text-sm px-3 py-1.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> {pill}
                </div>
              ))}
            </div>

            {/* ── Trust statements ── */}
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {[
                "Tested by BusinessAutoAI team",
                "Based on real use cases and performance",
                "No paid placements – independent reviews",
              ].map(stmt => (
                <div key={stmt} className="flex items-center gap-1.5 text-slate-400 text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                  <span>{stmt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Author credibility bar ── */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-extrabold text-sm flex-shrink-0">
                BA
              </div>
              <div>
                <div className="text-white text-sm font-bold leading-tight">BusinessAutoAI Editorial Team</div>
                <div className="text-slate-400 text-xs mt-0.5">Independent AI software reviewers</div>
              </div>
            </div>
            <div className="sm:ml-6 flex flex-wrap gap-x-4 gap-y-1">
              {[
                { label: "Methodology", value: "Real-world testing over multiple months" },
                { label: "Criteria", value: "Pricing · UX · Output quality · ROI" },
              ].map(({ label, value }) => (
                <div key={label} className="text-xs">
                  <span className="text-slate-500 font-semibold uppercase tracking-wider">{label}: </span>
                  <span className="text-slate-300">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── INTRO ── */}
        <div className="-mt-12 mb-16">
          <Card className="p-8 shadow-lg">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Why AI Tools Matter for Small Businesses in 2026</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <p className="text-slate-600 leading-relaxed text-sm">
                Small businesses have always competed against larger, better-resourced competitors. AI tools have fundamentally changed that equation. Tasks that previously required agencies, specialists, or full-time hires — writing SEO content, building websites, handling customer support, creating marketing videos — can now be handled by a one-person team using the right AI software.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                The key is knowing which tools to choose. Not every AI tool delivers real-world value for a small business. We have tested each platform below over multiple months, evaluating the learning curve, output quality, pricing fairness, and actual business impact. The tools on this list earned their place with results, not hype.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-100">
              {[
                { stat: "10", label: "Tools Reviewed" },
                { stat: "4", label: "Business Categories" },
                { stat: "2026", label: "Fully Updated" }
              ].map(({ stat, label }) => (
                <div key={label} className="text-center">
                  <div className="text-3xl font-extrabold text-primary">{stat}</div>
                  <div className="text-xs text-slate-500 mt-1">{label}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* ── CTA 1 — Top picks after intro ── */}
        <div className="mb-16 rounded-2xl border border-primary/20 bg-gradient-to-br from-blue-50 to-slate-50 p-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">🏆</span>
            <p className="text-xs font-bold text-primary uppercase tracking-wider">Editor's Top Picks — Start Here</p>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 mb-1">Best AI Tools to Try Today</h2>
          <p className="text-slate-500 text-sm mb-6">Three standout tools for different business needs — all vetted by our team.</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                name: "Grammarly",
                tag: "Best Free Option",
                tagColor: "bg-green-100 text-green-700",
                price: "Free — Premium from $12/mo",
                blurb: "Instantly improve every email, proposal, and social post your business produces.",
                url: "https://www.grammarly.com",
                cta: "Try Grammarly Free",
                ctaStyle: "bg-green-600 hover:bg-green-700",
              },
              {
                name: "Hostinger AI",
                tag: "Best Value",
                tagColor: "bg-blue-100 text-blue-700",
                price: "From $2.99/mo",
                blurb: "Get a complete AI-generated business website live in under two minutes.",
                url: "https://www.hostinger.com",
                cta: "Start Free Trial",
                ctaStyle: "bg-primary hover:bg-primary/90",
              },
              {
                name: "Semrush",
                tag: "Best for SEO",
                tagColor: "bg-violet-100 text-violet-700",
                price: "From $129.95/mo",
                blurb: "Dominate organic search with the industry's most powerful keyword and competitor tool.",
                url: "https://www.semrush.com",
                cta: "Try Semrush Now",
                ctaStyle: "bg-violet-600 hover:bg-violet-700",
              },
            ].map(pick => (
              <div key={pick.name} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-3 shadow-sm">
                <div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${pick.tagColor}`}>{pick.tag}</span>
                  <h3 className="font-bold text-slate-900 mt-2 mb-1">{pick.name}</h3>
                  <p className="text-xs text-slate-500 mb-1">{pick.price}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{pick.blurb}</p>
                </div>
                <a href={pick.url} target="_blank" rel="noopener noreferrer"
                  className={`mt-auto inline-flex items-center justify-center gap-2 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-all ${pick.ctaStyle}`}>
                  {pick.cta} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* ── TOOL LIST ── */}
        <div className="mb-20">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">
            The 10 Best AI Tools for Small Business
          </h2>
          <p className="text-slate-600 mb-10">
            Ranked by overall value for small business owners — considering pricing, ease of use, feature depth, and measurable business impact.
          </p>

          <div className="space-y-8">
            {tools.slice(0, 3).map(tool => <ToolCard key={tool.slug} tool={tool} />)}
          </div>

          {/* ── CTA 2 — After Tool #3 (Grammarly) ── */}
          <div className="my-10 rounded-2xl overflow-hidden bg-gradient-to-r from-primary to-blue-700 p-8 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div className="flex-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/20 text-white px-2.5 py-1 rounded-full mb-3 uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Free Plan Available
                </span>
                <h3 className="text-2xl font-extrabold mb-2">Start for free with Grammarly</h3>
                <p className="text-blue-100 text-sm leading-relaxed max-w-xl">
                  Used by over 30 million people daily — Grammarly is the most impactful free AI tool for any small business. Improve every email, proposal, and post you write, starting today.
                </p>
                <p className="text-blue-200 text-xs mt-2 font-medium">Free plan available · Premium from $12/mo</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <a href="https://www.grammarly.com" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white text-primary font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all text-sm shadow-lg">
                  Try Grammarly Now <ExternalLink className="w-4 h-4" />
                </a>
                <a href="https://www.grammarly.com" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/50 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all text-sm">
                  Start Free Trial
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {tools.slice(3).map(tool => <ToolCard key={tool.slug} tool={tool} />)}
          </div>
        </div>

        {/* ── BEST BY CATEGORY ── */}
        <div className="mb-20">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Best AI Tools by Category</h2>
          <p className="text-slate-600 mb-10">
            Not sure where to start? Here's the top-rated tool for each specific business goal — with a quick summary of why it wins its category.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                category: "Best for SEO",
                categoryColor: "bg-violet-100 text-violet-700",
                borderColor: "border-t-violet-500",
                name: "Semrush",
                slug: "semrush-review",
                affiliateUrl: "https://www.semrush.com",
                explanation: "Semrush is the industry's most complete SEO platform — giving small businesses the same keyword research, competitor intelligence, and backlink analysis tools used by Fortune 500 marketing teams. If organic search matters to your business, nothing else comes close.",
                alternatives: [
                  { name: "Surfer SEO", slug: "surfer-review" },
                  { name: "Writesonic", slug: "writesonic-review" },
                ],
              },
              {
                category: "Best for Websites",
                categoryColor: "bg-blue-100 text-blue-700",
                borderColor: "border-t-blue-500",
                name: "Hostinger AI Website Builder",
                slug: "hostinger-ai-website-builder-review",
                affiliateUrl: "https://www.hostinger.com",
                explanation: "Hostinger's AI builds a complete, professional multi-page website from a two-sentence description in under two minutes. At under $3/mo including hosting, a free domain, and SSL, it is the fastest and most affordable route to a business website in 2026.",
                alternatives: [
                  { name: "Wix AI Website Builder", slug: "wix-ai-website-builder-review" },
                  { name: "Shopify", slug: "shopify-review" },
                ],
              },
              {
                category: "Best for Customer Support",
                categoryColor: "bg-cyan-100 text-cyan-700",
                borderColor: "border-t-cyan-500",
                name: "Tidio",
                slug: "tidio-review",
                affiliateUrl: "https://www.tidio.com",
                explanation: "Tidio's AI chatbot handles customer inquiries, qualifies leads, and resolves common support requests around the clock — without human involvement. Small businesses using Tidio typically resolve over 70% of customer queries automatically, freeing their team for high-value work.",
                alternatives: [
                  { name: "Jasper", slug: "jasper-review" },
                  { name: "Grammarly", slug: "grammarly-review" },
                ],
              },
              {
                category: "Best for Content Writing",
                categoryColor: "bg-orange-100 text-orange-700",
                borderColor: "border-t-orange-500",
                name: "Jasper",
                slug: "jasper-review",
                affiliateUrl: "https://www.jasper.ai",
                explanation: "Jasper is the most capable AI writing tool for businesses that need consistent, brand-aligned content at scale. It learns your brand voice, integrates with your marketing workflows, and produces blog posts, ad copy, emails, and social content that actually converts.",
                alternatives: [
                  { name: "Writesonic", slug: "writesonic-review" },
                  { name: "Grammarly", slug: "grammarly-review" },
                  { name: "Surfer SEO", slug: "surfer-review" },
                ],
              },
              {
                category: "Best Budget Option",
                categoryColor: "bg-green-100 text-green-700",
                borderColor: "border-t-green-500",
                name: "Writesonic",
                slug: "writesonic-review",
                affiliateUrl: "https://www.writesonic.com",
                explanation: "Writesonic delivers high-quality AI-written content at the most affordable price point on this list — from $16/mo. It covers everything from SEO blog posts and product descriptions to landing pages and ad copy, making it the go-to choice for budget-conscious small business owners who still need professional results.",
                alternatives: [
                  { name: "Jasper", slug: "jasper-review" },
                  { name: "Grammarly", slug: "grammarly-review" },
                  { name: "Surfer SEO", slug: "surfer-review" },
                ],
              },
              {
                category: "Best for Video",
                categoryColor: "bg-rose-100 text-rose-700",
                borderColor: "border-t-rose-500",
                name: "Pictory",
                slug: "pictory-review",
                affiliateUrl: "https://www.pictory.ai",
                explanation: "Pictory turns blog posts, scripts, or any text into professional short-form videos in minutes — complete with stock footage, captions, and voiceovers. For small businesses trying to compete on YouTube, Instagram Reels, or TikTok without a video production team, Pictory is the clear winner.",
                alternatives: [
                  { name: "Jasper", slug: "jasper-review" },
                  { name: "Writesonic", slug: "writesonic-review" },
                ],
              },
            ].map(item => (
              <div key={item.name}
                className={`bg-white rounded-2xl border border-slate-200 border-t-4 ${item.borderColor} p-6 flex flex-col gap-4 hover:shadow-md transition-shadow`}>
                <div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${item.categoryColor}`}>
                    {item.category}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-3 mb-1 leading-snug">{item.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.explanation}</p>
                </div>
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Alternatives</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.alternatives.map(alt => (
                      <Link key={alt.slug} href={`/${alt.slug}`}
                        className="text-xs text-slate-600 hover:text-primary border border-slate-200 hover:border-primary/40 bg-slate-50 hover:bg-blue-50 px-2.5 py-1 rounded-full transition-all font-medium">
                        {alt.name} →
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="mt-auto flex flex-col gap-2">
                  <a href={item.affiliateUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-white font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-primary/90 hover:-translate-y-0.5 transition-all shadow-sm shadow-primary/20">
                    Visit {item.name} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link href={`/${item.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 text-slate-500 hover:text-primary text-sm font-medium transition-colors">
                    Read Full Review <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── COMPARISON TABLE ── */}
        <div className="mb-20">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Quick Comparison Table</h2>
          <p className="text-slate-600 mb-8">
            All 10 tools side-by-side — use this to quickly identify the best fit for your specific needs.
          </p>
          <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="text-left px-5 py-4 font-bold">Tool</th>
                    <th className="text-left px-4 py-4 font-bold">Category</th>
                    <th className="text-center px-4 py-4 font-bold">Rating</th>
                    <th className="text-left px-4 py-4 font-bold">Starting Price</th>
                    <th className="text-center px-4 py-4 font-bold">Free Plan</th>
                    <th className="px-4 py-4 font-bold text-left">Best For</th>
                  </tr>
                </thead>
                <tbody>
                  {tools.map((tool, i) => (
                    <tr key={tool.slug} className={`border-t border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"} hover:bg-primary/5 transition-colors`}>
                      <td className="px-5 py-4">
                        <Link href={`/${tool.slug}`} className="font-bold text-slate-900 hover:text-primary transition-colors">
                          {tool.name}
                        </Link>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tool.categoryColor}`}>
                          {tool.category}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="font-bold text-amber-600">⭐ {tool.rating}</span>
                      </td>
                      <td className="px-4 py-4 font-medium text-slate-700">{tool.pricing}</td>
                      <td className="px-4 py-4 text-center">
                        {tool.freePlan
                          ? <span className="text-green-600 font-bold">✓</span>
                          : <span className="text-slate-400">—</span>}
                      </td>
                      <td className="px-4 py-4 text-slate-600 text-xs max-w-xs">{tool.bestFor.split(" — ")[0]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── SEO EDITORIAL COPY — After Comparison Table ── */}
        <div className="mb-16 prose prose-slate max-w-none">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
            How to Choose the Best AI Tools for Small Business in 2026
          </h2>
          <div className="space-y-5 text-slate-600 leading-relaxed text-[15px]">
            <p>
              Choosing the best AI tools for small business in 2026 isn't about piling on the most features — it's about identifying the two or three platforms that directly remove friction from your daily workflow. For most small businesses, that means one tool handling{" "}
              <Link href="/semrush-review" className="text-primary font-medium hover:underline">SEO and content discovery</Link>
              , one for{" "}
              <Link href="/grammarly-review" className="text-primary font-medium hover:underline">writing and communication quality</Link>
              , and one for either website presence or customer engagement. Spreading budget across six tools rarely beats going deep on three. The comparison table above is designed to help you spot which categories your current stack is missing — and which tools offer the most value at your price point.
            </p>
            <p>
              For <strong className="text-slate-800">entrepreneurs and solopreneurs</strong> running lean operations, the highest-leverage AI tools are those that compress time-to-value with minimal setup. This is why{" "}
              <Link href="/grammarly-review" className="text-primary font-medium hover:underline">Grammarly</Link>{" "}
              and{" "}
              <Link href="/writesonic-review" className="text-primary font-medium hover:underline">Writesonic</Link>{" "}
              consistently appear at the top of AI tools for entrepreneurs lists — both offer meaningful free tiers, ship immediate output quality improvements, and don't require technical onboarding. If your growth depends on organic search,{" "}
              <Link href="/surfer-review" className="text-primary font-medium hover:underline">Surfer SEO</Link>{" "}
              or{" "}
              <Link href="/semrush-review" className="text-primary font-medium hover:underline">Semrush</Link>{" "}
              gives a solo operator the same keyword intelligence that agencies charge thousands to provide. See our{" "}
              <Link href="/semrush-vs-surfer" className="text-primary font-medium hover:underline">Semrush vs Surfer SEO breakdown</Link>{" "}
              if you're deciding between the two.
            </p>
            <p>
              <strong className="text-slate-800">Startups</strong> have a different set of priorities: they need AI tools that scale with headcount, integrate cleanly into existing workflows, and don't create vendor lock-in problems six months down the road. The best AI tools for startups in 2026 tend to be platforms with generous team plans and API access — making{" "}
              <Link href="/jasper-review" className="text-primary font-medium hover:underline">Jasper</Link>{" "}
              a strong fit for content-first growth teams and{" "}
              <Link href="/tidio-review" className="text-primary font-medium hover:underline">Tidio</Link>{" "}
              a natural choice for any startup that is acquiring customers and needs to scale support without adding headcount. Whatever your stage, the smartest move is to start with one tool, measure its impact over 60 days, and only then expand your AI stack.
            </p>
          </div>
        </div>

        {/* ── CTA 3 — After Comparison Table ── */}
        <div className="mb-16 rounded-2xl bg-slate-900 p-8 text-white">
          <div className="text-center mb-8">
            <p className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">Ready to Pick Your AI Stack?</p>
            <h2 className="text-2xl font-extrabold text-white mb-2">Start with the right tool for your goal</h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              Based on our full review of all 10 tools — here are the three we'd recommend most small businesses start with.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                goal: "SEO & Marketing",
                goalColor: "bg-violet-500/20 text-violet-300",
                name: "Semrush",
                rating: "⭐ 4.9",
                price: "From $129.95/mo",
                note: "No free plan",
                cta: "Try Semrush Now",
                url: "https://www.semrush.com",
                ctaColor: "bg-violet-600 hover:bg-violet-500",
              },
              {
                goal: "Website Building",
                goalColor: "bg-blue-500/20 text-blue-300",
                name: "Hostinger AI",
                rating: "⭐ 4.8",
                price: "From $2.99/mo",
                note: "30-day money-back",
                cta: "Start Free Trial",
                url: "https://www.hostinger.com",
                ctaColor: "bg-primary hover:bg-blue-500",
              },
              {
                goal: "Writing & Communication",
                goalColor: "bg-green-500/20 text-green-300",
                name: "Grammarly",
                rating: "⭐ 4.8",
                price: "Free — Premium $12/mo",
                note: "Free plan available",
                cta: "Visit Official Website",
                url: "https://www.grammarly.com",
                ctaColor: "bg-green-600 hover:bg-green-500",
              },
            ].map(item => (
              <div key={item.name} className="bg-slate-800 rounded-xl p-5 flex flex-col gap-4 border border-slate-700">
                <div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.goalColor}`}>{item.goal}</span>
                  <h3 className="font-extrabold text-white text-lg mt-3 mb-1">{item.name}</h3>
                  <div className="text-sm text-slate-300 font-medium">{item.rating} · {item.price}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{item.note}</div>
                </div>
                <a href={item.url} target="_blank" rel="noopener noreferrer"
                  className={`mt-auto inline-flex items-center justify-center gap-2 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-all ${item.ctaColor}`}>
                  {item.cta} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* ── CATEGORIES ── */}
        <div className="mb-20">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Browse by Business Need</h2>
          <p className="text-slate-600 mb-8">
            Not sure where to start? Find the right AI tools for your specific business goal.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {categories.map(cat => {
              const Icon = cat.icon;
              return (
                <div key={cat.name} className={`rounded-2xl border p-6 ${cat.color}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cat.iconColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">{cat.name}</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{cat.description}</p>
                  <div className="space-y-1.5">
                    {cat.tools.map((toolName, i) => (
                      <Link key={toolName} href={`/${cat.slugs[i]}`}
                        className="flex items-center justify-between px-3 py-2 bg-white/70 rounded-lg hover:bg-white border border-white/50 hover:border-primary/20 transition-all group">
                        <span className="font-semibold text-sm text-slate-800 group-hover:text-primary">{toolName}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="mb-20">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Frequently Asked Questions</h2>
          <p className="text-slate-600 mb-8">
            Common questions from small business owners evaluating AI tools for the first time.
          </p>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-slate-50 border border-slate-200 rounded-xl group overflow-hidden">
                <summary className="font-semibold px-6 py-4 cursor-pointer hover:bg-slate-100 list-none flex justify-between items-center gap-4">
                  <span className="text-slate-900">{faq.q}</span>
                  <span className="text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0">▼</span>
                </summary>
                <div className="px-6 pb-5 pt-3 text-slate-600 border-t border-slate-200 leading-relaxed text-sm">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* ── INTERNAL LINKS ── */}
        <div className="mb-20">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Explore Further</h2>
          <p className="text-slate-600 mb-8">
            Head-to-head comparisons and step-by-step guides to help you make the right decision and get started fast.
          </p>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Comparisons */}
            <div>
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Head-to-Head Comparisons</h3>
              <div className="space-y-2">
                {comparisons.map(comp => (
                  <Link key={comp.slug} href={`/${comp.slug}`}
                    className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl hover:border-primary/30 hover:bg-primary/5 transition-all group">
                    <div className="flex items-center gap-3">
                      <GitCompareArrows className="w-4 h-4 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm text-slate-900 group-hover:text-primary">{comp.label}</p>
                        <p className="text-xs text-slate-500 mt-0.5">Winner: {comp.winner}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Guides */}
            <div>
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Step-by-Step Guides</h3>
              <div className="space-y-2">
                {guides.map(guide => (
                  <Link key={guide.slug} href={`/${guide.slug}`}
                    className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl hover:border-primary/30 hover:bg-primary/5 transition-all group">
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-4 h-4 text-primary flex-shrink-0" />
                      <p className="font-semibold text-sm text-slate-900 group-hover:text-primary leading-snug">{guide.label}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── BOTTOM CTA ── */}
        <div className="rounded-2xl bg-slate-900 overflow-hidden">
          <div className="p-10 text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">
              Independent Reviews · No Paid Placements
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-3">
              Ready to find your perfect AI tool?
            </h2>
            <p className="text-slate-400 mb-8 max-w-lg mx-auto">
              Read our in-depth reviews for detailed feature breakdowns, pricing analysis, and real-world use case examples for each tool.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/reviews"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-primary/30 hover:bg-primary/90 hover:-translate-y-0.5 transition-all">
                Browse All Reviews <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/comparisons"
                className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/15 border border-white/20 transition-all">
                View Comparisons
              </Link>
            </div>
            <p className="text-xs text-slate-600 mt-5">
              Affiliate disclosure — we may earn a commission at no extra cost to you.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
