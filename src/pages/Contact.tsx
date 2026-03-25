import { SEO, Breadcrumbs, Card, Button } from "@/components/Shared";

export default function Contact() {
  return (
    <div className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <SEO title="Contact Us | BusinessAutoAI" description="Get in touch with the BusinessAutoAI team." />
      <Breadcrumbs paths={[{name: 'Contact'}]} />
      
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Get in Touch</h1>
        <p className="text-xl text-slate-600">Have a question about a tool, or want us to review your software? Reach out below.</p>
      </div>

      <div className="grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2 space-y-8">
          <div>
            <h3 className="font-bold text-lg mb-2">Email Us Directly</h3>
            <a href="mailto:sainonsree@gmail.com" className="text-primary hover:underline font-medium text-lg">
              sainonsree@gmail.com
            </a>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Partnerships</h3>
            <p className="text-slate-600 text-sm">
              For affiliate partnerships and software review requests, please include "Partnership" in your subject line. Note that we maintain strict editorial independence.
            </p>
          </div>
        </div>

        <Card className="md:col-span-3 p-8">
          {/* [Contact form action placeholder] */}
          <form className="space-y-6" onSubmit={e => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">First Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" placeholder="Jane" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Last Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" placeholder="Doe" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Work Email</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" placeholder="jane@company.com" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Message</label>
              <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none" placeholder="How can we help you?"></textarea>
            </div>

            <Button type="submit" variant="primary" className="w-full">Send Message</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
