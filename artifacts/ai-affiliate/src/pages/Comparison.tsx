import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { tools } from "@/data/tools";
import { Button } from "@/components/ui/button";
import { Star, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Comparison() {
  return (
    <Layout>
      <SeoMeta 
        title="AI Tools Comparison 2025: Find the Best Fit for Your Business" 
        description="Compare the top AI marketing, CRM, design, and automation tools side-by-side to find the perfect software for your small business."
      />

      <div className="bg-slate-900 pt-16 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            AI Tools Comparison Matrix
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg mb-8">
            Compare features, pricing, and our expert ratings side-by-side to make an informed decision for your business.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 mb-20 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-900 font-medium">
                  <th className="p-5 font-semibold">Product</th>
                  <th className="p-5 font-semibold">Category</th>
                  <th className="p-5 font-semibold">Best For</th>
                  <th className="p-5 font-semibold">Key Feature</th>
                  <th className="p-5 font-semibold">Pricing</th>
                  <th className="p-5 font-semibold">Rating</th>
                  <th className="p-5 font-semibold text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tools.map((tool, index) => (
                  <tr key={tool.id} className={index % 2 === 0 ? "bg-white hover:bg-slate-50 transition-colors" : "bg-slate-50/50 hover:bg-slate-50 transition-colors"}>
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${tool.color} shrink-0`}></div>
                        <div>
                          <Link href={`/tools/${tool.slug}`} className="font-bold text-slate-900 hover:text-blue-600 transition-colors block">
                            {tool.name}
                          </Link>
                        </div>
                      </div>
                    </td>
                    <td className="p-5 text-sm text-slate-600">{tool.category}</td>
                    <td className="p-5 text-sm text-slate-600">{tool.bestFor}</td>
                    <td className="p-5 text-sm text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        {tool.keyFeatures[0]}
                      </div>
                    </td>
                    <td className="p-5 text-sm font-medium text-slate-700">{tool.pricing}</td>
                    <td className="p-5">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-slate-900">{tool.rating}</span>
                      </div>
                    </td>
                    <td className="p-5 text-center">
                      <div className="flex flex-col gap-2">
                        <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700 w-full text-xs h-8">
                          <a href="#" rel="nofollow sponsored">Check Price</a>
                        </Button>
                        <Link href={`/tools/${tool.slug}`} className="text-xs text-blue-600 font-medium hover:underline">
                          Read Review
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-slate-50 p-4 border-t border-slate-200 text-center text-xs text-slate-500">
            * Pricing and features are subject to change. Clicking "Check Price" will take you to the vendor's official website. We may earn a commission on purchases.
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-12">
        <h2 className="text-3xl font-display font-bold text-center mb-8">Our Top Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
            <h3 className="font-bold text-xl text-blue-900 mb-3">Best for Marketers</h3>
            <p className="text-blue-800/80 mb-4 text-sm leading-relaxed">
              If your main goal is generating content and driving traffic, combining <strong>Semrush</strong> for research and <strong>Jasper</strong> for execution is the ultimate marketing stack.
            </p>
            <Button asChild variant="outline" className="border-blue-200 hover:bg-blue-100 text-blue-700">
              <Link href="/tools/jasper">Read Jasper Review <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </div>
          
          <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl">
            <h3 className="font-bold text-xl text-indigo-900 mb-3">Best for Operations</h3>
            <p className="text-indigo-800/80 mb-4 text-sm leading-relaxed">
              To streamline your business, use <strong>HubSpot</strong> as your central source of truth, and connect all your other apps using <strong>Zapier</strong> to eliminate manual data entry.
            </p>
            <Button asChild variant="outline" className="border-indigo-200 hover:bg-indigo-100 text-indigo-700">
              <Link href="/tools/hubspot">Read HubSpot Review <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
