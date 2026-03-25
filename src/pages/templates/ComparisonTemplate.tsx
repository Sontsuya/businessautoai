import { Link } from "wouter";
import { SEO, Breadcrumbs, Card, Button } from "@/components/Shared";
import { useComparison } from "@/hooks/use-site-data";
import { affiliateUrls } from "@/lib/data";
import { ArrowRight, Trophy, CheckCircle2, DollarSign, Users, Zap } from "lucide-react";

export default function ComparisonTemplate({ slug }: { slug: string }) {
  const { data: comp, isLoading, error } = useComparison(slug);

  if (isLoading) return <div className="p-24 text-center">Loading...</div>;
  if (error || !comp) return <div className="p-24 text-center">Comparison not found.</div>;

  const toolAUrl = affiliateUrls[comp.toolASlug] ?? "#";
  const toolBUrl = affiliateUrls[comp.toolBSlug] ?? "#";
  const winnerUrl = affiliateUrls[comp.winnerSlug] ?? "#";

  return (
    <div className="pb-24 bg-white">
      <SEO title={comp.title} description={comp.verdict} />

      {/* ── HERO ── */}
      <div className="bg-slate-900 pt-16 pb-20 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Breadcrumbs paths={[{ name: "Comparisons", url: "/comparisons" }, { name: `${comp.toolA} vs ${comp.toolB}` }]} />

          <div className="flex items-center justify-center gap-6 mt-8 mb-8">
            <div className="w-24 h-24 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center font-bold text-white border border-white/20 text-center p-3 text-sm leading-tight">
              {comp.toolA}
            </div>
            <span className="text-3xl font-black italic text-slate-500">VS</span>
            <div className="w-24 h-24 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center font-bold text-white border border-white/20 text-center p-3 text-sm leading-tight">
              {comp.toolB}
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-5 leading-snug">{comp.title}</h1>
          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">{comp.intro}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-12 space-y-16">

        {/* ── QUICK STATS ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { tool: comp.toolA, pricing: comp.pricingA, bestFor: comp.bestForA, url: toolAUrl, isWinner: comp.winner === comp.toolA },
            { tool: comp.toolB, pricing: comp.pricingB, bestFor: comp.bestForB, url: toolBUrl, isWinner: comp.winner === comp.toolB },
          ].map((side) => (
            <Card key={side.tool} className={`p-7 ${side.isWinner ? "border-primary/40 bg-primary/[0.02]" : "bg-slate-50"}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">{side.tool}</h3>
                {side.isWinner && (
                  <span className="flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-full">
                    <Trophy className="w-3 h-3" /> Winner
                  </span>
                )}
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <DollarSign className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span><strong>Pricing:</strong> {side.pricing}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <Users className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span><strong>Best for:</strong> {side.bestFor}</span>
                </div>
              </div>
              <Button as="a" href={side.url} target="_blank" rel="noopener noreferrer"
                variant={side.isWinner ? "primary" : "outline"} className="w-full">
                Visit {side.tool} <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Card>
          ))}
        </div>

        {/* ── OVERALL WINNER ── */}
        <Card className="p-8 bg-gradient-to-br from-primary/5 to-white border-primary/20 text-center">
          <Trophy className="w-10 h-10 text-amber-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-3">Overall Winner: {comp.winner}</h2>
          <p className="text-slate-600 mb-6 max-w-xl mx-auto leading-relaxed">{comp.verdict}</p>
          <Button as="a" href={winnerUrl} target="_blank" rel="noopener noreferrer" variant="primary">
            Get Started with {comp.winner} <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </Card>

        {/* ── KEY DIFFERENCES ── */}
        {comp.keyDifferences && comp.keyDifferences.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Zap className="w-6 h-6 text-primary" /> Key Differences
            </h2>
            <Card className="divide-y divide-border">
              {comp.keyDifferences.map((diff, i) => (
                <div key={i} className="flex items-start gap-4 p-5">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 leading-relaxed">{diff}</p>
                </div>
              ))}
            </Card>
          </div>
        )}

        {/* ── CATEGORY BREAKDOWN ── */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Category-by-Category Breakdown</h2>
          <div className="space-y-4">
            {comp.categories.map((cat, idx) => (
              <Card key={idx} className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <h3 className="text-lg font-bold">{cat.name}</h3>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                    cat.winner === comp.toolA
                      ? "bg-primary/10 text-primary"
                      : cat.winner === comp.toolB
                      ? "bg-slate-100 text-slate-700"
                      : "bg-slate-100 text-slate-600"
                  }`}>
                    Winner: {cat.winner}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">{cat.explanation}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* ── BEST FOR EACH ── */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Who Should Choose Each Tool?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-7 bg-slate-50">
              <h3 className="font-bold text-lg mb-2">Choose {comp.toolA} if…</h3>
              <p className="text-slate-600 leading-relaxed">{comp.bestForA}</p>
              <Button as="a" href={toolAUrl} target="_blank" rel="noopener noreferrer"
                variant="primary" className="w-full mt-5">
                Visit {comp.toolA} <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
              <Button as={Link} href={`/${comp.toolAReviewSlug}`} variant="outline" className="w-full mt-3">
                Read Full Review
              </Button>
            </Card>
            <Card className="p-7 bg-slate-50">
              <h3 className="font-bold text-lg mb-2">Choose {comp.toolB} if…</h3>
              <p className="text-slate-600 leading-relaxed">{comp.bestForB}</p>
              <Button as="a" href={toolBUrl} target="_blank" rel="noopener noreferrer"
                variant="outline" className="w-full mt-5">
                Visit {comp.toolB} <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
              <Button as={Link} href={`/${comp.toolBReviewSlug}`} variant="outline" className="w-full mt-3">
                Read Full Review
              </Button>
            </Card>
          </div>
        </div>

        {/* ── FAQ ── */}
        {comp.faqs && comp.faqs.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {comp.faqs.map((faq, i) => (
                <details key={i} className="bg-slate-50 border border-slate-200 rounded-xl group overflow-hidden">
                  <summary className="font-semibold px-6 py-4 cursor-pointer hover:bg-slate-100 list-none flex justify-between items-center">
                    {faq.q}
                    <span className="text-slate-400 group-open:rotate-180 transition-transform text-xs flex-shrink-0 ml-4">▼</span>
                  </summary>
                  <div className="px-6 pb-5 pt-2 text-slate-600 border-t border-slate-200 leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}

        {/* ── FINAL CTA ── */}
        <Card className="p-10 bg-slate-900 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to get started?</h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Based on our analysis, <strong className="text-white">{comp.winner}</strong> is the better choice for most businesses. Click below to explore it further.
          </p>
          <Button as="a" href={winnerUrl} target="_blank" rel="noopener noreferrer"
            className="bg-primary hover:bg-primary/90 text-white">
            Try {comp.winner} — Official Site <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Card>

      </div>
    </div>
  );
}
