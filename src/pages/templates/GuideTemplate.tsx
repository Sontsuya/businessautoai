import { Link } from "wouter";
import { SEO, Breadcrumbs, Card, Button } from "@/components/Shared";
import { useGuide } from "@/hooks/use-site-data";
import { reviewsData, affiliateUrls } from "@/lib/data";
import { CheckCircle2, ArrowRight, AlertCircle, Lightbulb, BookOpen, Star } from "lucide-react";

export default function GuideTemplate({ slug }: { slug: string }) {
  const { data: guide, isLoading, error } = useGuide(slug);

  if (isLoading) return <div className="p-24 text-center">Loading...</div>;
  if (error || !guide) return <div className="p-24 text-center">Guide not found.</div>;

  const toolReviews = guide.toolsUsed
    .map(s => reviewsData[s])
    .filter(Boolean);

  return (
    <div className="pb-24 bg-white">
      <SEO title={`${guide.title} | BusinessAutoAI Guide`} description={guide.intro} />

      {/* ── HERO ── */}
      <div className="bg-slate-900 text-white pt-16 pb-20">
        <div className="max-w-3xl mx-auto px-4">
          <Breadcrumbs paths={[{ name: "Guides", url: "/guides" }, { name: guide.title }]} />
          <div className="flex items-center gap-2 mt-6 mb-4">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Workflow Guide</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-5 leading-snug">
            {guide.title}
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">{guide.intro}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4">

        {/* ── BUSINESS PROBLEM ── */}
        {guide.businessProblem && (
          <div className="mt-10 mb-10">
            <Card className="p-6 border-l-4 border-l-amber-400 rounded-l-none bg-amber-50 border-amber-200">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-900 mb-1">The Problem This Solves</p>
                  <p className="text-amber-800 leading-relaxed">{guide.businessProblem}</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* ── EXPECTED OUTCOMES ── */}
        <Card className="p-7 bg-slate-50 mb-12">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-primary" /> What You Will Achieve
          </h3>
          <ul className="space-y-3">
            {guide.outcomes.map((outcome, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* ── TOOLS USED ── */}
        {toolReviews.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-5">Tools Used in This Guide</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {toolReviews.map((tool) => (
                <Card key={tool.slug} className="p-5 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center font-bold text-primary text-xs text-center p-2 flex-shrink-0">
                    {tool.name.split(" ")[0]}
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="font-semibold text-slate-900 truncate">{tool.name}</p>
                    <p className="text-sm text-slate-500">{tool.pricing}</p>
                  </div>
                  <div className="flex flex-col gap-1 flex-shrink-0">
                    <Button as="a" href={affiliateUrls[tool.slug] ?? "#"} target="_blank" rel="noopener noreferrer"
                      variant="primary" className="py-1.5 px-3 text-xs">
                      Visit
                    </Button>
                    <Button as={Link} href={`/${tool.slug}`} variant="outline" className="py-1.5 px-3 text-xs">
                      Review
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ── STEP-BY-STEP ── */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Step-by-Step Instructions</h2>
          <div className="space-y-10">
            {guide.steps.map((step, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                  {idx + 1}
                </div>
                <div className="flex-grow pt-1">
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-5">{step.description}</p>
                  {step.proTip && (
                    <div className="bg-primary/5 border border-primary/20 p-5 rounded-xl flex items-start gap-3">
                      <Lightbulb className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-primary mb-1">Pro Tip</p>
                        <p className="text-sm text-slate-700 leading-relaxed">{step.proTip}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── REAL-WORLD USE CASE ── */}
        {guide.useCaseExample && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-5">Real-World Example</h2>
            <Card className="p-7 bg-slate-50 border-slate-200">
              <p className="text-slate-700 leading-relaxed italic">"{guide.useCaseExample}"</p>
            </Card>
          </div>
        )}

        {/* ── FINAL RECOMMENDATION ── */}
        {guide.finalRecommendation && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-5">Our Recommendation</h2>
            <Card className="p-7 border-primary/30 bg-primary/[0.02]">
              <p className="text-slate-700 leading-relaxed">{guide.finalRecommendation}</p>
            </Card>
          </div>
        )}

        {/* ── FINAL CTA ── */}
        <Card className="p-10 text-center bg-slate-900 text-white">
          <h2 className="text-2xl font-bold mb-3 text-white">Ready to implement this workflow?</h2>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">
            Check out our in-depth reviews of the tools mentioned in this guide before you get started.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            {toolReviews[0] && (
              <Button as={Link} href={`/${toolReviews[0].slug}`} className="bg-primary hover:bg-primary/90 text-white">
                Read: {toolReviews[0].name} Review <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
            <Button as={Link} href="/guides" variant="secondary" className="border-slate-600 bg-transparent text-white hover:bg-slate-800">
              View All Guides
            </Button>
          </div>
        </Card>

      </div>
    </div>
  );
}
