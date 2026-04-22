import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { blogPosts } from "@/data/blog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Blog() {
  const categories = Array.from(new Set(blogPosts.map(p => p.category)));

  return (
    <Layout>
      <SeoMeta 
        title="AI Tools Blog – Tips, Reviews & Strategies for Small Business" 
        description="Read the latest insights on how to use AI software to automate tasks, generate content, and grow your business."
      />

      <div className="bg-slate-50 py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
            Insights & Strategies
          </h1>
          <p className="text-slate-600 max-w-2xl text-lg">
            Practical guides, comparisons, and expert reviews to help you leverage artificial intelligence effectively.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <Card key={post.id} className="h-full flex flex-col hover-elevate border-slate-200 overflow-hidden shadow-sm">
                  <div className="h-48 bg-slate-200 relative">
                    {/* Unsplash tech writing photo */}
                    <img 
                      src={`https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop`} 
                      alt={post.title} 
                      className="w-full h-full object-cover" 
                    />
                    <Badge className="absolute top-4 left-4 bg-white/90 text-slate-900 hover:bg-white backdrop-blur-sm border-none shadow-sm">
                      {post.category}
                    </Badge>
                  </div>
                  <CardContent className="p-6 flex-grow flex flex-col">
                    <div className="text-xs text-slate-500 mb-3 flex items-center gap-2">
                      <span className="font-medium text-slate-700">{post.author}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="font-display font-bold text-2xl mb-3 text-slate-900 leading-snug">
                      <Link href={`/blog/${post.slug}`} className="hover:text-blue-600 transition-colors">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto pt-4 border-t border-slate-100">
                      <Link href={`/blog/${post.slug}`} className="text-blue-600 font-medium hover:text-blue-700 inline-flex items-center text-sm">
                        Read Full Article <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <Card className="border-slate-200 shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 pb-4 border-b border-slate-100">Categories</h3>
                <ul className="space-y-3">
                  {categories.map((cat, idx) => (
                    <li key={idx}>
                      <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors font-medium text-sm flex items-center justify-between">
                        {cat}
                        <ArrowRight className="w-3 h-3 text-slate-300" />
                      </a>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-blue-100 bg-blue-50/50 shadow-sm relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-500/10 rounded-full blur-xl"></div>
              <CardContent className="p-6">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-slate-900">Never miss an update</h3>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  Get our latest reviews and strategies delivered straight to your inbox every Tuesday.
                </p>
                <form className="space-y-3" onSubmit={e => e.preventDefault()}>
                  <input 
                    type="email" 
                    placeholder="Email address" 
                    className="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    required
                  />
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">Subscribe</Button>
                </form>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </Layout>
  );
}
