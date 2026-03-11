import { useParams, Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { getPostBySlug, blogPosts } from "@/data/blog";
import { getToolBySlug } from "@/data/tools";
import NotFound from "@/pages/not-found";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ExternalLink, Calendar, Clock, User } from "lucide-react";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug || "");

  if (!post) {
    return <NotFound />;
  }

  const featuredTool = post.featuredTool ? getToolBySlug(post.featuredTool) : null;
  
  const relatedPosts = blogPosts
    .filter(p => p.id !== post.id)
    .slice(0, 3);

  return (
    <Layout>
      <SeoMeta 
        title={`${post.title} | Blog`} 
        description={post.excerpt}
      />

      {/* Article Header */}
      <div className="bg-slate-50 pt-16 pb-12 border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <Link href="/blog" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Blog
            </Link>
          </div>
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-none mb-6">
            {post.category}
          </Badge>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600">
            <div className="flex items-center gap-1.5">
              <User className="w-4 h-4" /> {post.author}
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> {post.date}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {post.readTime}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Article Content */}
          <article className="lg:col-span-8 lg:col-start-3">
            {/* Featured Image placeholder */}
            <div className="w-full h-64 md:h-96 bg-slate-200 rounded-2xl overflow-hidden mb-10 shadow-sm">
              <img 
                src={`https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1200&h=600&fit=crop`} 
                alt="Article hero" 
                className="w-full h-full object-cover" 
              />
            </div>

            <div className="prose prose-lg prose-slate prose-headings:font-display prose-headings:font-bold prose-a:text-blue-600 max-w-none mb-12"
                 dangerouslySetInnerHTML={{ __html: post.content }} />

            {/* In-article CTA for the featured tool */}
            {featuredTool && (
              <Card className="my-12 border-blue-200 bg-blue-50/50 shadow-sm overflow-hidden">
                <div className="h-2 w-full bg-gradient-to-r from-blue-500 to-cyan-400"></div>
                <CardContent className="p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-8">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${featuredTool.color} shrink-0 shadow-md`}></div>
                  <div className="text-center sm:text-left flex-grow">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Try {featuredTool.name} Today</h3>
                    <p className="text-slate-700 mb-4">{featuredTool.overview.substring(0, 100)}...</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button asChild className="bg-blue-600 hover:bg-blue-700">
                        <a href="#" rel="nofollow sponsored" target="_blank">
                          Get Started <ExternalLink className="w-4 h-4 ml-2" />
                        </a>
                      </Button>
                      <Button asChild variant="outline" className="border-slate-300">
                        <Link href={`/tools/${featuredTool.slug}`}>Read our full review</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Author Bio */}
            <div className="flex items-center gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-100 mt-12">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl shrink-0">
                A
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Written by {post.author}</h4>
                <p className="text-slate-600 text-sm">Our editorial team consists of marketing professionals and small business owners who rigorously test software to help you make informed decisions.</p>
              </div>
            </div>
          </article>

        </div>
      </div>

      {/* Related Posts */}
      <div className="bg-slate-50 py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-display font-bold text-slate-900 mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost) => (
              <Card key={relatedPost.id} className="h-full flex flex-col hover-elevate border-slate-200 overflow-hidden shadow-sm">
                <CardContent className="p-6 flex-grow flex flex-col">
                  <Badge className="w-fit bg-slate-100 text-slate-700 hover:bg-slate-200 border-none mb-4">
                    {relatedPost.category}
                  </Badge>
                  <h3 className="font-bold text-lg mb-3 text-slate-900 leading-snug">
                    <Link href={`/blog/${relatedPost.slug}`} className="hover:text-blue-600 transition-colors">
                      {relatedPost.title}
                    </Link>
                  </h3>
                  <div className="mt-auto pt-4 flex items-center justify-between text-xs text-slate-500">
                    <span>{relatedPost.date}</span>
                    <Link href={`/blog/${relatedPost.slug}`} className="text-blue-600 font-medium hover:text-blue-700 flex items-center">
                      Read <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
