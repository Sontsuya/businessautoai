import { Link } from "wouter";
import { ArrowRight, CheckCircle2, BarChart3, PenTool, Mail, Zap, Video, Star, Users, Globe, MessageSquare, ShoppingBag } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { Button } from "@/components/ui/button";
import { ToolCard } from "@/components/shared/ToolCard";
import { tools } from "@/data/tools";
import { blogPosts } from "@/data/blog";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Home() {
  // Pick one featured tool from each of 4 different categories for variety
  const featuredTools = [
    tools.find(t => t.slug === "jasper")!,
    tools.find(t => t.slug === "canva")!,
    tools.find(t => t.slug === "zapier")!,
    tools.find(t => t.slug === "shopify")!,
  ].filter(Boolean);
  const latestPosts = blogPosts.slice(0, 3);

  const categories = [
    { name: "AI Website Builders", icon: Globe, count: "3 tools", slug: "AI Website Builders" },
    { name: "AI Writing & Content", icon: PenTool, count: "3 tools", slug: "AI Writing & Content" },
    { name: "AI Video Tools", icon: Video, count: "3 tools", slug: "AI Video Tools" },
    { name: "Automation", icon: Zap, count: "3 tools", slug: "Automation" },
    { name: "Design", icon: Star, count: "2 tools", slug: "Design" },
    { name: "Chatbots & Support", icon: MessageSquare, count: "3 tools", slug: "Chatbots & Support" },
    { name: "Marketing & SEO", icon: BarChart3, count: "6 tools", slug: "Marketing & SEO" },
    { name: "Business & Platforms", icon: ShoppingBag, count: "5 tools", slug: "Business & Platforms" },
  ];

  return (
    <Layout>
      <SeoMeta 
        title="Best AI Tools for Small Businesses in 2025" 
        description="Discover, compare, and choose the best artificial intelligence tools to grow your small business, save time, and increase revenue."
      />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 pt-24 pb-32">
        <div className="absolute inset-0 opacity-40">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero background pattern" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/90"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Badge className="mb-6 bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 border border-blue-500/30 backdrop-blur-sm py-1.5 px-4">
            Updated for 2025
          </Badge>
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
            Discover the Best AI Tools to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Grow Your Small Business</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop wasting hours on manual tasks. We test and review the top artificial intelligence software so you can find the perfect solution to save time and boost revenue.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button asChild size="lg" className="h-14 px-8 text-base rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] border-none">
              <Link href="/best-ai-tools">
                Explore Top Tools <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-14 px-8 text-base rounded-full border-slate-700 bg-slate-900/50 text-white hover:bg-slate-800 hover:text-white backdrop-blur-sm">
              <Link href="/comparison">
                Compare Options
              </Link>
            </Button>
          </div>
          <div className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-400">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Unbiased Reviews
            <span className="mx-2 text-slate-700">•</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Regularly Updated
            <span className="mx-2 text-slate-700">•</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Small Business Focus
          </div>
        </div>
      </section>

      {/* Featured Tools Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Top Rated AI Tools</h2>
              <p className="text-slate-600 max-w-2xl text-lg">Our highest recommended software solutions that are delivering real ROI for small businesses today.</p>
            </div>
            <Link href="/best-ai-tools" className="hidden md:flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors">
              View all tools <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredTools.map((tool, idx) => (
              <ToolCard key={tool.id} tool={tool} featured={idx === 0} />
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Button asChild variant="outline" className="w-full">
              <Link href="/best-ai-tools">View all tools</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Find Tools by Category</h2>
            <p className="text-slate-600">Solve specific business bottlenecks with targeted AI solutions.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {categories.map((category, idx) => {
              const Icon = category.icon;
              return (
                <Link key={idx} href={`/best-ai-tools?category=${encodeURIComponent(category.slug)}`}>
                  <Card className="hover-elevate cursor-pointer border-slate-200 hover:border-blue-300 transition-colors group h-full">
                    <CardContent className="p-6 flex flex-col items-center text-center justify-center h-full gap-3">
                      <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform group-hover:bg-blue-600 group-hover:text-white">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{category.name}</h3>
                        <p className="text-xs text-slate-500 mt-1">{category.count}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Teaser */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-blue-900/10 blur-3xl opacity-50 rounded-full w-full h-full transform scale-150"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Not sure which tool is right for you?</h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                We've done the heavy lifting. Compare features, pricing, and our expert ratings side-by-side to make an informed decision for your business.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-slate-200">Side-by-side feature comparison</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-slate-200">Transparent pricing breakdowns</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-slate-200">Pros and cons analysis</span>
                </li>
              </ul>
              <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-slate-100 rounded-full h-12 px-8 font-semibold">
                <Link href="/comparison">View Full Comparison Table</Link>
              </Button>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6 shadow-2xl relative">
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg transform rotate-6">
                Most Popular
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-700 mb-4">
                <div className="font-medium text-slate-300">Tool</div>
                <div className="font-medium text-slate-300">Category</div>
                <div className="font-medium text-slate-300">Rating</div>
              </div>
              {[tools[0], tools[1], tools[2]].map((t) => (
                <div key={t.id} className="flex justify-between items-center py-4 border-b border-slate-700/50 last:border-0 hover:bg-slate-800/50 px-2 rounded-lg transition-colors cursor-pointer">
                  <div className="font-bold flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${t.color}`}></div>
                    {t.name}
                  </div>
                  <div className="text-sm text-slate-400">{t.category}</div>
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-bold text-white">{t.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Latest Insights & Strategies</h2>
              <p className="text-slate-600 max-w-2xl">Practical guides and reviews to help you leverage AI effectively.</p>
            </div>
            <Link href="/blog" className="hidden md:flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors">
              Read the blog <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <Card key={post.id} className="h-full flex flex-col hover-elevate border-slate-200 overflow-hidden">
                <div className="h-48 bg-slate-200 relative">
                  {/* Unsplash placeholder since blog post images weren't in requirements */}
                  {/* blog post aesthetic office tech desk */}
                  <img src={`https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&h=400&fit=crop`} alt={post.title} className="w-full h-full object-cover" />
                  <Badge className="absolute top-4 left-4 bg-white/90 text-slate-900 hover:bg-white backdrop-blur-sm border-none shadow-sm">
                    {post.category}
                  </Badge>
                </div>
                <CardContent className="p-6 flex-grow flex flex-col">
                  <div className="text-xs text-slate-500 mb-3 flex items-center gap-2">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-slate-900 line-clamp-2 leading-snug">
                    <Link href={`/blog/${post.slug}`} className="hover:text-blue-600 transition-colors">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <Link href={`/blog/${post.slug}`} className="text-blue-600 font-medium hover:text-blue-700 inline-flex items-center text-sm">
                      Read Article <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/newsletter-bg.png`} 
            alt="Newsletter Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-blue-50/80"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Card className="border-none shadow-xl bg-white/90 backdrop-blur-xl p-8 md:p-12 text-center rounded-3xl">
            <Mail className="w-12 h-12 text-blue-500 mx-auto mb-6" />
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Stay Ahead of the Curve</h2>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto text-lg">
              Join 10,000+ small business owners getting weekly updates on the best new AI tools, exclusive discounts, and automation strategies.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address..." 
                className="flex-grow h-12 px-5 rounded-full border border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-slate-900"
                required
              />
              <Button type="submit" size="lg" className="h-12 rounded-full bg-blue-600 hover:bg-blue-700 px-8">
                Subscribe Free
              </Button>
            </form>
            <p className="text-xs text-slate-500 mt-4">We respect your privacy. Unsubscribe at any time.</p>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600">Everything you need to know about adopting AI for your business.</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left text-lg font-medium">Are these AI tools too complex for beginners?</AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                Not at all! We specifically select and review tools that are user-friendly and designed for small business owners, not data scientists. Tools like Canva and Jasper require almost zero technical knowledge to start seeing immediate value.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left text-lg font-medium">Do I need to replace my existing software?</AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                Usually, no. Most modern AI tools integrate seamlessly with the software you already use (like Gmail, Shopify, or WordPress). We always highlight integration capabilities in our full reviews.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left text-lg font-medium">Are the free plans actually useful?</AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                It depends on the tool. Some (like HubSpot) offer incredible free value forever. Others use free plans simply as limited trials. We break down exactly what you get for free vs. paid in our pricing sections so you know what to expect.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left text-lg font-medium">Is AI content bad for SEO?</AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                Google's official stance is that they reward high-quality content, regardless of how it is produced. However, purely AI-generated content without human editing often lacks depth. We recommend using AI to outline and draft, then adding your own expertise and voice before publishing.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left text-lg font-medium">How do you make money from this site?</AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                We use affiliate links. If you click a link and purchase a premium plan, we may earn a small commission at no additional cost to you. This helps fund our testing and review process, but it never influences our unbiased ratings.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </Layout>
  );
}

// Badge helper component for Home
function Badge({ className, children }: { className?: string, children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-full text-xs font-medium px-2.5 py-0.5 ${className}`}>
      {children}
    </span>
  )
}
