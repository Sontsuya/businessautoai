import { Link } from "wouter";
import { ArrowRight, Trophy, BookOpen, Clock } from "lucide-react";
import { SEO, Breadcrumbs, Card, CardLink } from "@/components/Shared";
import { useHub } from "@/hooks/use-site-data";
import { bestListsData, reviewsData, comparisonsData, guidesData } from "@/lib/data";

export default function CategoryHub({ slug }: { slug: string }) {
  const { data: hub, isLoading, error } = useHub(slug);

  if (isLoading) return <div className="p-24 text-center">Loading...</div>;
  if (error || !hub) return <div className="p-24 text-center">Hub not found.</div>;

  const allComparisons = Object.values(comparisonsData);
  const allGuides = Object.values(guidesData);

  return (
    <div className="pb-24">
      <SEO title={hub.title} description={hub.description} />

      <div className="bg-slate-900 text-white pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs paths={[{ name: hub.title }]} />
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 mt-4">{hub.title}</h1>
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">{hub.description}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">

        {/* ═══ COMPARISONS PAGE ═══ */}
        {slug === "comparisons" && (
          <div>
            <div className="bg-white rounded-2xl border border-border shadow-sm p-8 mb-10">
              <p className="text-slate-600 text-lg leading-relaxed max-w-3xl">
                Not sure which AI tool is right for your business? Our head-to-head comparisons break down the key differences, pricing, and ideal use cases — so you can make a confident decision without wasting money on the wrong software.
              </p>
            </div>

            <h2 className="text-2xl font-bold mb-6">All Comparisons</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allComparisons.map(comp => (
                <CardLink key={comp.slug} href={`/${comp.slug}`} className="flex flex-col">
                  <div className="p-7 flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="font-bold text-slate-800 text-sm">{comp.toolA}</span>
                      <span className="text-xs font-black text-slate-400 px-1 bg-slate-100 rounded py-0.5">VS</span>
                      <span className="font-bold text-slate-800 text-sm">{comp.toolB}</span>
                    </div>

                    <p className="text-sm text-slate-600 mb-5 leading-relaxed line-clamp-3 flex-grow">
                      {comp.intro}
                    </p>

                    <div className="flex items-center gap-2 mb-5 p-3 bg-amber-50 rounded-xl border border-amber-100">
                      <Trophy className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      <div className="text-sm">
                        <span className="text-amber-700">Our Pick: </span>
                        <span className="font-bold text-amber-900">{comp.winner}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-5">
                      <div className="bg-slate-50 rounded-lg p-2.5">
                        <p className="text-xs text-slate-400 mb-0.5">Best for {comp.toolA}</p>
                        <p className="text-xs font-medium text-slate-700 line-clamp-2">{comp.bestForA.split(".")[0]}.</p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-2.5">
                        <p className="text-xs text-slate-400 mb-0.5">Best for {comp.toolB}</p>
                        <p className="text-xs font-medium text-slate-700 line-clamp-2">{comp.bestForB.split(".")[0]}.</p>
                      </div>
                    </div>

                    <span className="text-primary font-semibold text-sm flex items-center">
                      Read Full Comparison <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </CardLink>
              ))}
            </div>
          </div>
        )}

        {/* ═══ GUIDES PAGE ═══ */}
        {slug === "guides" && (
          <div>
            <div className="bg-white rounded-2xl border border-border shadow-sm p-8 mb-10">
              <p className="text-slate-600 text-lg leading-relaxed max-w-3xl">
                Step-by-step workflow guides for implementing AI tools in your real business operations — with specific tool recommendations, actionable pro tips at each step, and real-world case studies that show what's possible.
              </p>
            </div>

            <h2 className="text-2xl font-bold mb-6">All Workflow Guides</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {allGuides.map(guide => {
                const toolNames = guide.toolsUsed
                  .map(s => reviewsData[s]?.name)
                  .filter(Boolean) as string[];
                return (
                  <CardLink key={guide.slug} href={`/${guide.slug}`} className="flex flex-col">
                    <div className="p-7 flex flex-col h-full">
                      <div className="flex items-center gap-2 mb-3">
                        <BookOpen className="w-4 h-4 text-primary" />
                        <span className="text-xs font-bold text-primary uppercase tracking-wider">Workflow Guide</span>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug group-hover:text-primary transition-colors">
                        {guide.title}
                      </h3>

                      <p className="text-sm text-slate-600 mb-5 leading-relaxed line-clamp-2 flex-grow">
                        {guide.businessProblem}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 mb-5">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mr-2">
                          <Clock className="w-3.5 h-3.5" />
                          {guide.steps.length} steps
                        </div>
                        {toolNames.slice(0, 2).map(name => (
                          <span key={name} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                            {name}
                          </span>
                        ))}
                        {toolNames.length > 2 && (
                          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                            +{toolNames.length - 2} more
                          </span>
                        )}
                      </div>

                      <span className="text-primary font-semibold text-sm flex items-center">
                        Read Guide <ArrowRight className="w-4 h-4 ml-1" />
                      </span>
                    </div>
                  </CardLink>
                );
              })}
            </div>
          </div>
        )}

        {/* ═══ STANDARD HUBS (Best Lists + Reviews) ═══ */}
        {slug !== "comparisons" && slug !== "guides" && (
          <>
            {hub.featuredLists.length > 0 && (
              <div className="mb-16">
                <h2 className="text-2xl font-bold mb-8">Top Curated Lists</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {hub.featuredLists.map(listSlug => {
                    const list = bestListsData[listSlug];
                    if (!list) return null;
                    return (
                      <Link key={listSlug} href={`/${listSlug}`}>
                        <Card className="p-8 h-full group hover:border-primary/50 transition-colors cursor-pointer">
                          <h3 className="text-2xl font-bold mb-4 group-hover:text-primary">{list.title}</h3>
                          <p className="text-slate-600 mb-6">{list.intro}</p>
                          <span className="text-primary font-semibold flex items-center">
                            View List <ArrowRight className="w-4 h-4 ml-2" />
                          </span>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {hub.featuredReviews.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-8">In-Depth Reviews</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {hub.featuredReviews.map(reviewSlug => {
                    const review = reviewsData[reviewSlug];
                    if (!review) return null;
                    return (
                      <Link key={reviewSlug} href={`/${reviewSlug}`}>
                        <Card className="h-full flex flex-col group cursor-pointer">
                          <div className="p-6 flex-grow flex flex-col">
                            <div className="flex justify-between items-center mb-4">
                              <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded">Review</span>
                              <span className="text-sm font-semibold text-slate-600">⭐ {review.rating}/5</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{review.name} Review</h3>
                            <p className="text-sm text-slate-600 mb-2">{review.bestFor}</p>
                            <p className="text-xs text-slate-500 mb-4">{review.pricing}</p>
                            <div className="mt-auto text-primary font-medium text-sm flex items-center">
                              Read Review <ArrowRight className="w-4 h-4 ml-1" />
                            </div>
                          </div>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
