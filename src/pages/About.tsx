import { SEO, Breadcrumbs } from "@/components/Shared";

export default function About() {
  return (
    <div className="py-16 md:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO title="About Us | BusinessAutoAI" description="Learn about our mission to help businesses scale with AI." />
      <Breadcrumbs paths={[{name: 'About Us'}]} />
      
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8">About BusinessAutoAI</h1>
      
      <div className="prose prose-lg text-slate-600">
        <p>
          Welcome to BusinessAutoAI. We are an independent software review and technology education platform dedicated to helping modern businesses thrive in the age of automation.
        </p>
        <p>
          Our mission is simple: cut through the hype and provide actionable, practical recommendations for small businesses, startups, agencies, and solopreneurs looking to leverage artificial intelligence.
        </p>
        
        <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Who We Help</h2>
        <p>
          We focus our editorial efforts entirely on the business user. If you are trying to scale your revenue, automate repetitive marketing tasks, build a faster website, or provide 24/7 customer support without hiring a massive team, you are in the right place.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Our Editorial Promise</h2>
        <p>
          The software market is crowded and confusing. We spend our time testing, comparing, and reviewing the latest tools so you don't have to. Our goal is to help you discover, compare, and confidently choose the exact right AI tools for your unique operational needs.
        </p>
      </div>
    </div>
  );
}
