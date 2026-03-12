import { useParams, Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { getToolBySlug, tools } from "@/data/tools";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, CheckCircle2, XCircle, ExternalLink, ChevronRight, AlertCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import NotFound from "@/pages/not-found";

export default function ToolReview() {
  const { slug } = useParams<{ slug: string }>();
  const tool = getToolBySlug(slug || "");

  if (!tool) {
    return <NotFound />;
  }

  const relatedTools = tools
    .filter(t => t.category === tool.category && t.id !== tool.id)
    .slice(0, 3);

  // If we don't have enough related tools in the same category, just pad it
  if (relatedTools.length < 3) {
    const padded = tools.filter(t => t.id !== tool.id).slice(0, 3);
    relatedTools.push(...padded.slice(0, 3 - relatedTools.length));
  }

  return (
    <Layout>
      <SeoMeta 
        title={`${tool.name} Review (2025) - Features, Pricing & Alternatives`} 
        description={tool.description}
      />

      {/* Hero */}
      <div className={`pt-20 pb-24 bg-gradient-to-br ${tool.color} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
          <Badge className="bg-white/20 hover:bg-white/30 text-white border-none mb-6 backdrop-blur-md">
            {tool.category}
          </Badge>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 drop-shadow-md">
            {tool.name} Review
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            {tool.description}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-5 h-5 ${s <= Math.floor(tool.rating) ? "fill-amber-400 text-amber-400" : "fill-white/20 text-white/20"}`} />
                ))}
              </div>
              <span className="font-bold text-lg">{tool.rating}/5</span>
            </div>
            
            <Button asChild size="lg" className="h-14 px-8 rounded-full bg-white text-slate-900 hover:bg-slate-100 hover-elevate">
              <a href="#" rel="nofollow sponsored" target="_blank">
                View Official Website <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
          <p className="text-xs text-white/60 mt-4">We may earn a commission if you purchase through our link.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Overview */}
            <section className="prose prose-slate max-w-none prose-headings:font-display prose-headings:text-slate-900">
              <h2>Overview</h2>
              <p className="text-lg leading-relaxed">{tool.overview}</p>
            </section>

            <hr className="border-slate-200" />

            {/* Pros and Cons */}
            <section>
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">Pros & Cons</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-emerald-100 bg-emerald-50/50 shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="flex items-center gap-2 font-bold text-emerald-800 mb-4 text-lg">
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" /> What we like
                    </h3>
                    <ul className="space-y-3">
                      {tool.pros.map((pro, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <Card className="border-rose-100 bg-rose-50/50 shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="flex items-center gap-2 font-bold text-rose-800 mb-4 text-lg">
                      <XCircle className="w-6 h-6 text-rose-500" /> What could be better
                    </h3>
                    <ul className="space-y-3">
                      {tool.cons.map((con, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Key Features */}
            <section>
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">Key Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tool.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                      {idx + 1}
                    </div>
                    <span className="font-medium text-slate-800">{feat}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Who It's Best For */}
            <section>
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">Who Is {tool.name} Best For?</h2>
              <Card className="border-slate-200 shadow-sm">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.color} shrink-0 flex items-center justify-center`}>
                      <CheckCircle2 className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="text-slate-500 text-sm uppercase tracking-wide font-semibold mb-1">Ideal User</p>
                      <p className="text-xl font-bold text-slate-900">{tool.bestFor}</p>
                    </div>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {tool.overview}
                  </p>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {tool.pros.map((pro, idx) => (
                      <div key={idx} className="flex items-start gap-2 bg-slate-50 rounded-lg p-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span className="text-sm text-slate-700">{pro}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>

            <hr className="border-slate-200" />

            {/* Pricing */}
            <section>
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">Pricing & Plans</h2>
              <Card className="border-slate-200 shadow-sm overflow-hidden">
                <div className={`h-2 w-full bg-gradient-to-r ${tool.color}`} />
                <CardContent className="p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-8">
                    <div>
                      <p className="text-sm text-slate-500 mb-1 uppercase tracking-wide font-semibold">Starts At</p>
                      <p className="text-3xl font-display font-bold text-slate-900">{tool.pricing}</p>
                    </div>
                    <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
                      <a href="#" rel="nofollow sponsored" target="_blank">
                        View Pricing Plans <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </div>
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                    <p className="text-sm text-amber-800">
                      <strong>Pro Tip:</strong> Most tools offer a free trial or money-back guarantee. Always test before committing to an annual plan. Prices are subject to change — check the official website for current rates.
                    </p>
                  </div>
                  <p className="text-xs text-slate-400 mt-4">
                    * Affiliate disclosure: We may earn a commission if you purchase through our links at no extra cost to you.
                  </p>
                </CardContent>
              </Card>
            </section>

            <hr className="border-slate-200" />

            {/* Verdict */}
            <section>
              <Card className="border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-sm">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">Final Verdict</h2>
                  <p className="text-slate-700 text-lg leading-relaxed mb-6">
                    {tool.verdict}
                  </p>
                  <Button asChild size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">
                    <a href="#" rel="nofollow sponsored">
                      Get Started with {tool.name} <ChevronRight className="w-4 h-4 ml-1" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="w-full">
                {tool.faq.map((q, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`}>
                    <AccordionTrigger className="text-left text-lg font-medium text-slate-800">{q.question}</AccordionTrigger>
                    <AccordionContent className="text-slate-600 leading-relaxed text-base">
                      {q.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* Quick Facts */}
            <Card className="sticky top-24 shadow-md border-slate-200">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 pb-4 border-b border-slate-100">Quick Facts</h3>
                
                <div className="space-y-4 mb-8">
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Pricing</p>
                    <p className="font-semibold text-slate-900">{tool.pricing}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Best For</p>
                    <p className="font-semibold text-slate-900">{tool.bestFor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Our Rating</p>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="font-bold text-slate-900">{tool.rating} / 5</span>
                    </div>
                  </div>
                </div>

                <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 h-12 mb-3">
                  <a href="#" rel="nofollow sponsored">
                    Visit Website <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
                <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400">
                  <AlertCircle className="w-3 h-3" />
                  We may earn a commission from this link
                </div>
              </CardContent>
            </Card>

            {/* Related Tools */}
            <div className="pt-8">
              <h3 className="font-bold text-lg mb-4">Alternatives to Consider</h3>
              <div className="space-y-4">
                {relatedTools.map(rt => (
                  <Link key={rt.id} href={`/tools/${rt.slug}`} className="block group">
                    <Card className="hover:border-blue-300 transition-colors">
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${rt.color} shrink-0`}></div>
                        <div>
                          <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{rt.name}</h4>
                          <div className="flex items-center gap-1 text-amber-500 mt-1">
                            <Star className="w-3 h-3 fill-current" />
                            <span className="text-xs font-semibold text-slate-700">{rt.rating}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
