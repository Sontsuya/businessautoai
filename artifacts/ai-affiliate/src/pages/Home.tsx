import { Link } from "wouter";
import { ArrowRight, CheckCircle2, BarChart3, PenTool, Mail, Zap, Video, Star, Globe, MessageSquare, ShoppingBag, TrendingUp, Shield, Clock, Users } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { ToolCard } from "@/components/shared/ToolCard";
import { tools } from "@/data/tools";
import { blogPosts } from "@/data/blog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const CATEGORY_CONFIG: Record<string, { icon: React.ElementType; bg: string; iconColor: string; border: string }> = {
  "AI Website Builders":  { icon: Globe,         bg: "bg-violet-50",  iconColor: "text-violet-600",  border: "border-violet-100" },
  "AI Writing & Content": { icon: PenTool,       bg: "bg-pink-50",    iconColor: "text-pink-600",    border: "border-pink-100" },
  "AI Video Tools":       { icon: Video,         bg: "bg-indigo-50",  iconColor: "text-indigo-600",  border: "border-indigo-100" },
  "Automation":           { icon: Zap,           bg: "bg-orange-50",  iconColor: "text-orange-600",  border: "border-orange-100" },
  "Design":               { icon: Star,          bg: "bg-cyan-50",    iconColor: "text-cyan-600",    border: "border-cyan-100" },
  "Chatbots & Support":   { icon: MessageSquare, bg: "bg-blue-50",    iconColor: "text-blue-600",    border: "border-blue-100" },
  "Marketing & SEO":      { icon: BarChart3,     bg: "bg-amber-50",   iconColor: "text-amber-600",   border: "border-amber-100" },
  "Business & Platforms": { icon: ShoppingBag,   bg: "bg-emerald-50", iconColor: "text-emerald-600", border: "border-emerald-100" },
};

const CATEGORY_LIST = [
  { name: "AI Website Builders",  count: 3,  slug: "AI Website Builders" },
  { name: "AI Writing & Content", count: 3,  slug: "AI Writing & Content" },
  { name: "AI Video Tools",       count: 3,  slug: "AI Video Tools" },
  { name: "Automation",           count: 3,  slug: "Automation" },
  { name: "Design",               count: 2,  slug: "Design" },
  { name: "Chatbots & Support",   count: 3,  slug: "Chatbots & Support" },
  { name: "Marketing & SEO",      count: 6,  slug: "Marketing & SEO" },
  { name: "Business & Platforms", count: 5,  slug: "Business & Platforms" },
];

const TRUST_STATS = [
  { icon: Shield,    value: "28",     label: "Tools Reviewed" },
  { icon: TrendingUp, value: "8",    label: "Categories" },
  { icon: Clock,     value: "2025",   label: "Last Updated" },
  { icon: Users,     value: "10k+",  label: "Monthly Readers" },
];

export default function Home() {
  const featuredTools = [
    tools.find(t => t.slug === "jasper")!,
    tools.find(t => t.slug === "canva")!,
    tools.find(t => t.slug === "zapier")!,
    tools.find(t => t.slug === "shopify")!,
  ].filter(Boolean);

  const latestPosts = blogPosts.slice(0, 3);

  const BLOG_IMAGES = [
    "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&h=340&fit=crop",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=340&fit=crop",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop",
  ];

  return (
    <Layout>
      <SeoMeta
        title="Best AI Tools for Small Businesses in 2025"
        description="Discover, compare, and choose the best AI software tools to grow your small business, save time, and increase revenue. 28 tools reviewed across 8 categories."
      />

      {/* ── Hero ── */}
      <section className="relative bg-slate-950 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-28 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-500/25 text-blue-300 text-xs font-semibold px-4 py-1.5 rounded-full backdrop-blur-sm mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Updated for 2025 · 28 Tools Reviewed
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-[3.75rem] font-display font-extrabold text-white tracking-tight leading-[1.08] mb-6">
            Discover the Best AI Tools to{" "}
            <span className="text-gradient-blue">Grow Your Small Business</span>
          </h1>

          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
            Stop wasting hours on manual tasks. We test and review the top AI software so you can find the perfect solution to save time and boost revenue.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/best-ai-tools"
              className="inline-flex items-center gap-2 h-13 px-8 bg-blue-600 hover:bg-blue-500 text-white text-base font-semibold rounded-xl shadow-lg shadow-blue-900/40 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              Explore Top Tools <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/comparison"
              className="inline-flex items-center gap-2 h-13 px-8 border border-white/20 bg-white/8 hover:bg-white/14 text-white text-base font-semibold rounded-xl backdrop-blur-sm transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              Compare Options
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-sm text-slate-400">
            {[
              "Unbiased Reviews",
              "Regularly Updated",
              "Small Business Focus",
            ].map(item => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust Stats Bar ── */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-100">
            {TRUST_STATS.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-col items-center gap-1 py-6 px-4">
                <Icon className="w-5 h-5 text-blue-600 mb-1" />
                <span className="font-display font-extrabold text-2xl text-slate-900">{value}</span>
                <span className="text-xs text-slate-500 font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Featured Tools ── */}
      <section className="section-pad bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Editor's Picks</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900">Top Rated AI Tools</h2>
              <p className="text-slate-500 mt-2 max-w-lg">
                Our highest-rated solutions delivering real ROI for small businesses right now.
              </p>
            </div>
            <Link href="/best-ai-tools" className="hidden md:inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group">
              View all 28 tools <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTools.map((tool, idx) => (
              <ToolCard key={tool.id} tool={tool} featured={idx === 0} rank={idx + 1} />
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <Link href="/best-ai-tools" className="flex items-center justify-center gap-2 w-full h-11 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 hover:bg-white transition-colors">
              View all 28 tools <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="section-pad bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">All Categories</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-3">Browse by Business Need</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Every category is curated for small business owners — no enterprise jargon, no bloated tools.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {CATEGORY_LIST.map(cat => {
              const cfg = CATEGORY_CONFIG[cat.name] ?? { icon: Star, bg: "bg-slate-50", iconColor: "text-slate-600", border: "border-slate-100" };
              const Icon = cfg.icon;
              return (
                <Link
                  key={cat.name}
                  href={`/best-ai-tools?category=${encodeURIComponent(cat.slug)}`}
                  className={`group flex flex-col items-start gap-3 p-5 rounded-2xl border ${cfg.bg} ${cfg.border} hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-white shadow-sm ${cfg.iconColor} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm leading-snug group-hover:text-blue-700 transition-colors">{cat.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{cat.count} tools</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Comparison Teaser ── */}
      <section className="section-pad bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/15 blur-[80px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">Side-by-Side</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-5 leading-tight">
                Not sure which tool is right for you?
              </h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                We've done the heavy lifting. Compare features, pricing, and expert ratings across all 28 tools organized by category.
              </p>
              <ul className="space-y-3.5 mb-9">
                {[
                  "Side-by-side feature comparison",
                  "Transparent pricing breakdowns",
                  "Pros, cons, and expert ratings",
                  "Best use case recommendations",
                ].map(item => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span className="text-slate-200 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/comparison"
                className="inline-flex items-center gap-2 h-12 px-8 bg-white text-slate-900 hover:bg-slate-100 text-sm font-bold rounded-xl transition-all hover:-translate-y-0.5 shadow-lg"
              >
                View Full Comparison Table <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right — mini preview table */}
            <div className="relative">
              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg rotate-3 z-10">
                All 28 Tools
              </div>
              <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl">
                <div className="grid grid-cols-3 px-5 py-3 border-b border-slate-700/50">
                  {["Tool", "Category", "Rating"].map(h => (
                    <span key={h} className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">{h}</span>
                  ))}
                </div>
                {tools.slice(0, 6).map((t, i) => (
                  <div key={t.id} className={`grid grid-cols-3 items-center px-5 py-3.5 transition-colors hover:bg-slate-700/30 ${i < 5 ? "border-b border-slate-700/30" : ""}`}>
                    <div className="flex items-center gap-2.5">
                      <div className={`w-6 h-6 rounded-md bg-gradient-to-br ${t.color} shrink-0`} />
                      <span className="text-sm font-semibold text-white truncate">{t.name}</span>
                    </div>
                    <span className="text-xs text-slate-400 truncate pr-2">{t.category.split(" ")[0]}</span>
                    <div className="flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-bold text-white">{t.rating}</span>
                    </div>
                  </div>
                ))}
                <div className="px-5 py-3 bg-slate-800/40 border-t border-slate-700/50 text-center">
                  <Link href="/comparison" className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors">
                    See all 28 tools in the full table →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Blog Posts ── */}
      <section className="section-pad bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Blog</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900">Latest Insights</h2>
              <p className="text-slate-500 mt-2">Practical guides and strategies to leverage AI in your business.</p>
            </div>
            <Link href="/blog" className="hidden md:inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group">
              Read all articles <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPosts.map((post, idx) => (
              <article key={post.id} className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
                <div className="relative h-44 bg-slate-200 overflow-hidden">
                  <img
                    src={BLOG_IMAGES[idx % BLOG_IMAGES.length]}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-slate-700 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                    {post.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-3">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 leading-snug line-clamp-2 mb-2.5 group-hover:text-blue-700 transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <Link href="/blog" className="flex items-center justify-center gap-2 w-full h-11 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 hover:bg-white transition-colors">
              Read all articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <Mail className="w-10 h-10 text-white/60 mx-auto mb-5" />
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-4">Stay Ahead of the Curve</h2>
          <p className="text-blue-100 text-lg mb-8">
            Join 10,000+ small business owners getting weekly AI tool reviews, tips, and exclusive deals.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email..."
              required
              className="flex-grow h-12 px-5 rounded-xl border-0 text-slate-900 text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-sm"
            />
            <button
              type="submit"
              className="h-12 px-7 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold rounded-xl shadow-sm transition-colors shrink-0"
            >
              Subscribe Free
            </button>
          </form>
          <p className="text-blue-200 text-xs mt-4">No spam. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section-pad bg-white border-t border-slate-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">FAQ</p>
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-3">Common Questions</h2>
            <p className="text-slate-500">Everything you need to know about adopting AI for your business.</p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {[
              {
                q: "Are these AI tools too complex for beginners?",
                a: "Not at all! We specifically select tools designed for small business owners — not data scientists. Tools like Canva and Jasper require almost zero technical knowledge to start seeing immediate value.",
              },
              {
                q: "Do I need to replace my existing software?",
                a: "Usually, no. Most modern AI tools integrate seamlessly with what you already use (Gmail, Shopify, WordPress). We highlight integration capabilities in every full review.",
              },
              {
                q: "Are the free plans actually useful?",
                a: "It depends on the tool. Some (like HubSpot) offer incredible free value forever. Others use free plans as limited trials. We break down exactly what you get free vs. paid in every pricing section.",
              },
              {
                q: "Is AI content bad for SEO?",
                a: "Google rewards high-quality content regardless of how it's produced. We recommend using AI to draft and outline, then adding your own expertise before publishing.",
              },
              {
                q: "How do you make money from this site?",
                a: "We use affiliate links. If you purchase through a link, we may earn a small commission at no extra cost to you. This never influences our unbiased ratings.",
              },
            ].map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-slate-50 border border-slate-200 rounded-xl px-5 data-[state=open]:bg-white data-[state=open]:shadow-sm transition-all">
                <AccordionTrigger className="text-left text-sm font-semibold text-slate-900 py-4 hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-500 text-sm leading-relaxed pb-4">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </Layout>
  );
}
