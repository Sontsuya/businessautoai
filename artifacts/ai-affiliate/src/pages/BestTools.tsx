import { useState } from "react";
import { useLocation } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { ToolCard } from "@/components/shared/ToolCard";
import { tools } from "@/data/tools";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";

export default function BestTools() {
  const [location] = useLocation();
  
  // Very basic query param parsing since wouter doesn't have a built in hook
  // In a real app we'd use a robust router query hook
  const searchParams = new URLSearchParams(window.location.search);
  const initialCategory = searchParams.get('category') || 'All';
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const categories = ["All", ...Array.from(new Set(tools.map(t => t.category)))];

  const filteredTools = selectedCategory === "All" 
    ? tools 
    : tools.filter(t => t.category.includes(selectedCategory));

  return (
    <Layout>
      <SeoMeta 
        title="Best AI Tools for Small Businesses in 2025" 
        description="Browse our curated directory of the best AI software for marketing, CRM, design, and automation."
      />

      <div className="bg-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Best AI Tools for 2025
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Discover the highest-rated software solutions curated specifically for small business owners.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-2 text-slate-700 font-medium">
            <Filter className="w-5 h-5" /> Filter by Category:
          </div>
          <div className="flex flex-wrap gap-2 justify-center md:justify-end">
            {categories.map(cat => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                className={`rounded-full ${selectedCategory === cat ? "bg-blue-600 text-white" : "text-slate-600 border-slate-200 hover:bg-slate-100"}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 text-sm text-slate-500">
          Showing {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'} {selectedCategory !== "All" && `in ${selectedCategory}`}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
        
        {filteredTools.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 border-dashed">
            <p className="text-slate-500 text-lg">No tools found for this category yet.</p>
            <Button 
              variant="link" 
              onClick={() => setSelectedCategory("All")}
              className="mt-4 text-blue-600"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
