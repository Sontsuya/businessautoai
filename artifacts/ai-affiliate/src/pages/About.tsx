import { Layout } from "@/components/layout/Layout";
import { SeoMeta } from "@/components/shared/SeoMeta";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Shield, Search, BarChart3, Users, Heart } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Shield,
      title: "Honest & Unbiased",
      description: "We test every tool we recommend. Our ratings are based on real-world usage, not how much a company pays us.",
    },
    {
      icon: Search,
      title: "Deeply Researched",
      description: "Each review involves hands-on testing, pricing analysis, and comparison against alternatives in the same category.",
    },
    {
      icon: BarChart3,
      title: "Regularly Updated",
      description: "AI tools evolve fast. We revisit our reviews quarterly to ensure our recommendations are always current.",
    },
    {
      icon: Users,
      title: "Small Business Focused",
      description: "We specifically evaluate tools through the lens of a small business owner: budget-conscious, time-poor, and results-driven.",
    },
  ];

  const team = [
    {
      name: "Alex Morgan",
      role: "Founder & Lead Reviewer",
      bio: "Former digital marketing consultant who spent 8 years helping SMBs adopt technology. Now dedicated to making AI accessible for every business owner.",
      initials: "AM",
      color: "from-blue-500 to-indigo-600",
    },
    {
      name: "Sarah Chen",
      role: "CRM & Automation Editor",
      bio: "10+ years in SaaS sales. Obsessed with finding automation tools that save hours every week without requiring a CS degree to operate.",
      initials: "SC",
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Marcus Williams",
      role: "Content & SEO Tools Editor",
      bio: "Content strategist and former SEO agency owner. Tests every writing and marketing tool from a working professional's perspective.",
      initials: "MW",
      color: "from-emerald-500 to-teal-500",
    },
  ];

  const howWeTest = [
    "Sign up for the tool's free trial or the relevant paid plan",
    "Use it for a minimum of 2 weeks across common small business tasks",
    "Evaluate speed, output quality, ease of use, and learning curve",
    "Compare pricing against competitors at similar feature levels",
    "Check customer support responsiveness and documentation quality",
    "Gather feedback from small business owners in our community",
    "Assign a rating and write an honest verdict",
  ];

  return (
    <Layout>
      <SeoMeta
        title="About AISmallBiz – Our Mission & Review Process"
        description="Learn about our mission to help small businesses find the right AI tools, and how we test and review each product we recommend."
      />

      {/* Hero */}
      <section className="bg-slate-900 pt-20 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            We Help Small Businesses Find the Right AI Tools
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            AISmallBiz was built by entrepreneurs, for entrepreneurs. We cut through the hype so you can spend less time researching and more time growing your business.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                The AI software market is overwhelming. New tools launch every week, pricing is confusing, and most reviews are written by people who have never run a real business.
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                AISmallBiz was founded to be the resource we wish had existed when we were building our own businesses. We believe every entrepreneur should have access to clear, honest, and actionable information about the tools that can genuinely transform their work.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our team has collectively spent thousands of hours testing software so you don't have to.
              </p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <Heart className="w-6 h-6 text-rose-500" />
                <h3 className="text-lg font-bold text-slate-900">What We Stand For</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Transparency about affiliate relationships",
                  "Honest pros and cons, even for sponsors",
                  "Real-world testing, not spec sheets",
                  "No pay-to-rank schemes",
                  "Accessible language — no jargon",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Everything we publish is guided by these principles.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="border-slate-200 hover-elevate">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <value.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{value.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How We Test */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">How We Review Tools</h2>
            <p className="text-slate-600">Every tool we recommend goes through a rigorous evaluation process.</p>
          </div>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-slate-200 hidden md:block"></div>
            <ol className="space-y-6">
              {howWeTest.map((step, i) => (
                <li key={i} className="flex items-start gap-6 md:pl-4">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold shrink-0 relative z-10">
                    {i + 1}
                  </div>
                  <p className="text-slate-700 pt-2">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Meet the Team</h2>
            <p className="text-slate-600">Real people with real experience running businesses.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <Card key={member.name} className="text-center border-slate-200 hover-elevate overflow-hidden">
                <div className={`h-24 bg-gradient-to-br ${member.color}`}></div>
                <CardContent className="p-6 -mt-8 relative">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-xl font-bold mx-auto mb-4 border-4 border-white shadow-md`}>
                    {member.initials}
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg">{member.name}</h3>
                  <p className="text-blue-600 text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliate Note */}
      <section className="py-16 bg-amber-50 border-t border-amber-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">A Note on Affiliate Links</h2>
          <p className="text-slate-700 leading-relaxed mb-6">
            AISmallBiz is reader-supported. When you purchase through our links, we may earn a commission. This never costs you extra, and it never influences our ratings or recommendations. We turn down partnerships with tools we wouldn't recommend.
          </p>
          <Button asChild variant="outline" className="border-amber-300 text-amber-800 hover:bg-amber-100">
            <Link href="/affiliate-disclosure">Read Full Disclosure</Link>
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">Ready to Find the Right Tools?</h2>
          <p className="text-slate-300 mb-8">Browse our curated list of the best AI software for small businesses.</p>
          <Button asChild size="lg" className="rounded-full bg-blue-600 hover:bg-blue-500 text-white px-8">
            <Link href="/best-ai-tools">Explore All AI Tools</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
