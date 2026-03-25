import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SEO, Breadcrumbs, Card, ToolScreenshotPlaceholder, Button, RatingBadge, ProsConsList } from "@/components/Shared";
import { useBestList } from "@/hooks/use-site-data";
import { reviewsData, affiliateUrls } from "@/lib/data";

export default function BestToolsTemplate({ slug }: { slug: string }) {
  const { data: bestList, isLoading, error } = useBestList(slug);

  if (isLoading) return <div className="p-24 text-center">Loading...</div>;
  if (error || !bestList) return <div className="p-24 text-center">List not found.</div>;

  const tools = bestList.tools.map(tSlug => reviewsData[tSlug]).filter(Boolean);

  return (
    <div className="pb-24">
      <SEO title={bestList.title} description={bestList.intro} />
      
      <div className="bg-slate-50 pt-16 pb-16 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Breadcrumbs paths={[{name: 'Best AI Tools', url: '/best-ai-tools'}, {name: bestList.title}]} />
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 mt-4">{bestList.title} (2026)</h1>
          <p className="text-xl text-slate-600 leading-relaxed">{bestList.intro}</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Quick Comparison Table */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Quick Comparison</h2>
          <div className="overflow-x-auto rounded-xl border border-border shadow-sm">
            <table className="w-full text-left border-collapse bg-white">
              <thead>
                <tr className="bg-slate-50 border-b border-border">
                  <th className="p-4 font-semibold text-slate-900">Tool</th>
                  <th className="p-4 font-semibold text-slate-900">Best For</th>
                  <th className="p-4 font-semibold text-slate-900">Rating</th>
                  <th className="p-4 font-semibold text-slate-900">Starting Price</th>
                  <th className="p-4 font-semibold text-slate-900">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {tools.map((tool, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold text-slate-900">{tool.name}</td>
                    <td className="p-4 text-sm text-slate-600">{tool.bestFor}</td>
                    <td className="p-4"><RatingBadge rating={tool.rating} /></td>
                    <td className="p-4 text-sm font-medium text-slate-700">{tool.pricing}</td>
                    <td className="p-4">
                      <Button as="a" href={affiliateUrls[tool.slug] ?? "#"} target="_blank" rel="noopener noreferrer" variant="outline" className="py-2 px-4 text-sm">
                        Visit Site
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Tool List */}
        <div className="space-y-16">
          {tools.map((tool, idx) => (
            <div key={idx} id={tool.slug} className="scroll-mt-24">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl">
                  #{idx + 1}
                </div>
                <h2 className="text-3xl font-bold">{tool.name}</h2>
              </div>
              
              <Card className="p-0 overflow-hidden">
                <div className="grid md:grid-cols-2">
                  <ToolScreenshotPlaceholder className="h-64 md:h-auto border-b md:border-b-0 md:border-r" />
                  <div className="p-8 flex flex-col justify-center">
                    <RatingBadge rating={tool.rating} />
                    <h3 className="text-xl font-bold mt-4 mb-2">Why it made the list</h3>
                    <p className="text-slate-600 mb-6">{tool.verdict}</p>
                    
                    <h4 className="font-semibold mb-3">Key Features:</h4>
                    <ul className="space-y-2 mb-8">
                      {tool.features.slice(0, 4).map((f, i) => (
                        <li key={i} className="flex items-start text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                      <Button as="a" href={affiliateUrls[tool.slug] ?? "#"} target="_blank" rel="noopener noreferrer" variant="primary" className="flex-grow">
                        Try {tool.name}
                      </Button>
                      <Button as={Link} href={`/${tool.slug}`} variant="secondary" className="flex-grow">
                        Read Full Review
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="p-8 bg-slate-50 border-t border-border">
                  <ProsConsList pros={tool.pros} cons={tool.cons} />
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
