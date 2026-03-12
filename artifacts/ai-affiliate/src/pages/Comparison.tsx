import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { tools, categories } from "@/data/tools";
import { Button } from "@/components/ui/button";
import { Star, CheckCircle2, ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "wouter";

const categoryColors: Record<string, string> = {
  "AI Website Builders":  "bg-violet-50  border-violet-200  text-violet-700",
  "AI Writing & Content": "bg-pink-50    border-pink-200    text-pink-700",
  "AI Video Tools":       "bg-indigo-50  border-indigo-200  text-indigo-700",
  "Automation":           "bg-orange-50  border-orange-200  text-orange-700",
  "Design":               "bg-cyan-50    border-cyan-200    text-cyan-700",
  "Chatbots & Support":   "bg-blue-50    border-blue-200    text-blue-700",
  "Marketing & SEO":      "bg-amber-50   border-amber-200   text-amber-700",
  "Business & Platforms": "bg-emerald-50 border-emerald-200 text-emerald-700",
};

const recommendations = [
  {
    heading: "Best for Content Marketers",
    body: "Pair Jasper for fast, on-brand copy with Semrush for keyword research. Together they form the highest-ROI content stack for small businesses.",
    slug: "jasper",
    label: "Read Jasper Review",
    bg: "bg-blue-50 border-blue-100",
    text: "text-blue-900",
    muted: "text-blue-800/80",
    btn: "border-blue-200 hover:bg-blue-100 text-blue-700",
  },
  {
    heading: "Best for E-commerce",
    body: "Shopify as your store foundation + Tidio for automated customer support + Canva for product graphics covers every core need.",
    slug: "shopify",
    label: "Read Shopify Review",
    bg: "bg-emerald-50 border-emerald-100",
    text: "text-emerald-900",
    muted: "text-emerald-800/80",
    btn: "border-emerald-200 hover:bg-emerald-100 text-emerald-700",
  },
  {
    heading: "Best for Automation",
    body: "Non-technical? Start with Zapier. Technical or high-volume? n8n on your own server gives unlimited runs at zero per-task cost.",
    slug: "zapier",
    label: "Read Zapier Review",
    bg: "bg-orange-50 border-orange-100",
    text: "text-orange-900",
    muted: "text-orange-800/80",
    btn: "border-orange-200 hover:bg-orange-100 text-orange-700",
  },
  {
    heading: "Best for Creators & Coaches",
    body: "ConvertKit to build your email list, Systeme.io to host courses and funnels, and Canva for all your visual content. A complete creator stack.",
    slug: "convertkit",
    label: "Read ConvertKit Review",
    bg: "bg-pink-50 border-pink-100",
    text: "text-pink-900",
    muted: "text-pink-800/80",
    btn: "border-pink-200 hover:bg-pink-100 text-pink-700",
  },
];

export default function Comparison() {
  const grouped = categories.map(cat => ({
    category: cat,
    tools: tools.filter(t => t.category === cat),
  }));

  return (
    <Layout>
      <SeoMeta
        title="AI Tools Comparison 2025 — All 28 Tools Side by Side"
        description="Compare every AI tool for small businesses by category: website builders, writing, video, automation, design, chatbots, marketing, and platforms."
      />

      {/* Header */}
      <div className="bg-slate-900 pt-16 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            AI Tools Comparison Matrix
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg mb-4">
            All {tools.length} tools compared by category — features, pricing, and expert ratings at a glance.
          </p>
          <p className="text-slate-500 text-sm">
            Jump to a category:&nbsp;
            {categories.map((cat, i) => (
              <span key={cat}>
                <a href={`#cat-${cat.replace(/\W+/g, "-")}`} className="text-blue-400 hover:text-blue-300 underline underline-offset-2">
                  {cat}
                </a>
                {i < categories.length - 1 && " · "}
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* Per-category tables */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 mb-12 relative z-10 space-y-10">
        {grouped.map(({ category, tools: catTools }) => {
          const badgeCls = categoryColors[category] ?? "bg-slate-50 border-slate-200 text-slate-700";
          return (
            <div
              key={category}
              id={`cat-${category.replace(/\W+/g, "-")}`}
              className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden scroll-mt-24"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-200 bg-slate-50">
                <span className={`text-xs font-bold uppercase tracking-widest border rounded-full px-3 py-1 ${badgeCls}`}>
                  {category}
                </span>
                <span className="text-slate-400 text-sm">{catTools.length} tool{catTools.length !== 1 ? "s" : ""}</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="bg-white border-b border-slate-100 text-slate-500 text-xs uppercase tracking-wide font-semibold">
                      <th className="px-6 py-3">Product</th>
                      <th className="px-6 py-3">Best For</th>
                      <th className="px-6 py-3">Top Feature</th>
                      <th className="px-6 py-3">Pricing</th>
                      <th className="px-6 py-3">Rating</th>
                      <th className="px-6 py-3 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {catTools.map((tool, idx) => (
                      <tr
                        key={tool.id}
                        className={`transition-colors hover:bg-slate-50 ${idx % 2 === 0 ? "bg-white" : "bg-slate-50/40"}`}
                      >
                        {/* Product */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.color} shrink-0`} />
                            <div>
                              <Link
                                href={`/tools/${tool.slug}`}
                                className="font-bold text-slate-900 hover:text-blue-600 transition-colors text-sm block"
                              >
                                {tool.name}
                              </Link>
                              <p className="text-xs text-slate-400 mt-0.5 line-clamp-1 max-w-[180px]">{tool.description.split(" ").slice(0, 8).join(" ")}…</p>
                            </div>
                          </div>
                        </td>

                        {/* Best For */}
                        <td className="px-6 py-4">
                          <span className="text-sm text-slate-600">{tool.bestFor}</span>
                        </td>

                        {/* Top Feature */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 text-sm text-slate-600">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>{tool.keyFeatures[0]}</span>
                          </div>
                        </td>

                        {/* Pricing */}
                        <td className="px-6 py-4">
                          <span className="text-sm font-semibold text-slate-800">{tool.pricing}</span>
                        </td>

                        {/* Rating */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5">
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map(s => (
                                <Star
                                  key={s}
                                  className={`w-3.5 h-3.5 ${s <= Math.floor(tool.rating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`}
                                />
                              ))}
                            </div>
                            <span className="text-sm font-bold text-slate-700">{tool.rating}</span>
                          </div>
                        </td>

                        {/* Action */}
                        <td className="px-6 py-4">
                          <div className="flex flex-col items-center gap-2">
                            <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700 text-xs h-8 w-28">
                              <a href="#" rel="nofollow sponsored" target="_blank">
                                Check Price <ExternalLink className="w-3 h-3 ml-1" />
                              </a>
                            </Button>
                            <Link
                              href={`/tools/${tool.slug}`}
                              className="text-xs text-blue-600 font-medium hover:underline flex items-center gap-0.5"
                            >
                              Read Review <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}

        <p className="text-center text-xs text-slate-400 pb-4">
          * Pricing is subject to change. Clicking "Check Price" takes you to the vendor's official website. We may earn a commission on purchases — see our{" "}
          <Link href="/affiliate-disclosure" className="underline hover:text-blue-600">
            Affiliate Disclosure
          </Link>.
        </p>
      </div>

      {/* Recommendations */}
      <div className="bg-slate-50 border-t border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-center text-slate-900 mb-3">
            Our Top Stack Recommendations
          </h2>
          <p className="text-slate-500 text-center mb-10 max-w-xl mx-auto">
            Not sure where to start? Here are proven tool combinations for the most common small business use cases.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.map(r => (
              <div key={r.slug} className={`border p-6 rounded-2xl ${r.bg}`}>
                <h3 className={`font-bold text-xl mb-3 ${r.text}`}>{r.heading}</h3>
                <p className={`mb-5 text-sm leading-relaxed ${r.muted}`}>{r.body}</p>
                <Button asChild variant="outline" className={`${r.btn} border`}>
                  <Link href={`/tools/${r.slug}`}>
                    {r.label} <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
