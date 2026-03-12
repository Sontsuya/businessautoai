import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { ToolCard } from "@/components/shared/ToolCard";
import { tools, categories } from "@/data/tools";
import { SlidersHorizontal, Search } from "lucide-react";

export default function BestTools() {
  const searchParams = new URLSearchParams(
    typeof window !== "undefined" ? window.location.search : ""
  );
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [query, setQuery] = useState("");

  const allCategories = ["All", ...categories];

  const filteredTools = tools.filter(t => {
    const matchCat = selectedCategory === "All" || t.category === selectedCategory;
    const matchQ = !query || t.name.toLowerCase().includes(query.toLowerCase()) || t.description.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <Layout>
      <SeoMeta
        title="Best AI Tools for Small Businesses 2025"
        description="Browse our curated directory of 28 AI tools for marketing, design, automation, video, chatbots, and more — reviewed for small business owners."
      />

      {/* Page header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">Tool Directory</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white mb-4">
            Best AI Tools for 2025
          </h1>
          <p className="text-slate-300 max-w-xl mx-auto text-lg">
            {tools.length} tools reviewed across {categories.length} categories — curated for small business owners.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Search + Filter bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 mb-8 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">

            {/* Search */}
            <div className="relative flex-grow max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search tools…"
                className="w-full h-10 pl-9 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>

            {/* Category pills */}
            <div className="flex items-center gap-2 flex-wrap flex-grow">
              <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
              {allCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`h-8 px-4 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 border ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-slate-400 mb-6 font-medium">
          Showing <span className="text-slate-700 font-semibold">{filteredTools.length}</span>{" "}
          {filteredTools.length === 1 ? "tool" : "tools"}
          {selectedCategory !== "All" && <> in <span className="text-slate-700 font-semibold">{selectedCategory}</span></>}
          {query && <> matching "<span className="text-slate-700 font-semibold">{query}</span>"</>}
        </p>

        {/* Grid */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTools.map((tool, idx) => (
              <ToolCard key={tool.id} tool={tool} rank={idx + 1} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
            <p className="text-slate-500 text-lg font-medium mb-2">No tools found</p>
            <p className="text-slate-400 text-sm mb-6">Try clearing your search or switching category.</p>
            <button
              onClick={() => { setSelectedCategory("All"); setQuery(""); }}
              className="h-10 px-6 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
